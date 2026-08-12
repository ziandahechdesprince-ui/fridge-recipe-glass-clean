import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/scanfit/AppShell";
import { AppHeader } from "@/components/scanfit/AppHeader";
import { ScannerHero } from "@/components/scanfit/ScannerHero";
import { FoodRescueCard } from "@/components/scanfit/FoodRescueCard";
import { QuickFilters } from "@/components/scanfit/QuickFilters";
import { RecipeCard } from "@/components/scanfit/RecipeCard";
import { ScanFlow } from "@/components/scanfit/ScanFlow";
import { PremiumPaywall } from "@/components/scanfit/PremiumPaywall";
import { RECIPES, SCAN_RESULT_IDS } from "@/data/scanfit";
import { useScanFit } from "@/lib/scanfit-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ScanFit — Scannez votre frigo, cuisinez sans gaspiller" },
      {
        name: "description",
        content:
          "ScanFit analyse une photo de votre frigo grâce à l'IA et génère des recettes saines anti-gaspi en quelques secondes.",
      },
      { property: "og:title", content: "ScanFit — Scannez votre frigo, cuisinez sans gaspiller" },
      {
        property: "og:description",
        content:
          "L'IA identifie vos ingrédients et vous propose des recettes saines pour ne plus rien jeter.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { filters, scansLeft, premium, hasScanned } = useScanFit();
  const [scanOpen, setScanOpen] = useState(false);
  const [paywall, setPaywall] = useState<{ open: boolean; reason?: string }>({ open: false });

  const suggestions = useMemo(() => {
    const base = RECIPES.filter((r) => SCAN_RESULT_IDS.includes(r.id));
    if (filters.length === 0) return base;
    const filtered = RECIPES.filter((r) => filters.every((f) => r.tags.includes(f)));
    return filtered.length > 0 ? filtered.slice(0, 4) : base;
  }, [filters]);

  const startScan = () => {
    if (!premium && scansLeft <= 0) {
      setPaywall({
        open: true,
        reason: "Vous avez utilisé vos 5 scans gratuits. Passez en illimité.",
      });
      return;
    }
    setScanOpen(true);
  };

  return (
    <AppShell>
      <AppHeader onPremium={() => setPaywall({ open: true })} />

      <ScannerHero onScan={startScan} />
      <FoodRescueCard onCreate={startScan} />
      <QuickFilters />

      <section className="mt-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <h2 className="title-ios min-w-0 truncate text-[20px] text-foreground">
            {hasScanned ? "Vos recettes" : "Idées du moment"}
          </h2>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-basil-soft px-2.5 py-1 text-[11px] font-bold text-basil">
            <Sparkles className="size-3" /> IA
          </span>
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Générées à partir de ce que contient votre frigo.
        </p>

        <div className="mt-4 space-y-5">
          {suggestions.map((recipe, i) => (
            <RecipeCard key={recipe.id} recipe={recipe} index={i} />
          ))}
        </div>
      </section>

      <ScanFlow
        open={scanOpen}
        onClose={() => setScanOpen(false)}
        onComplete={() => setScanOpen(false)}
      />
      <PremiumPaywall
        open={paywall.open}
        reason={paywall.reason}
        onClose={() => setPaywall({ open: false })}
      />
    </AppShell>
  );
}
