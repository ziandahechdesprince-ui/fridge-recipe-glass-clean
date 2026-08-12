import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, History, Lock } from "lucide-react";
import { AppShell } from "@/components/scanfit/AppShell";
import { AppHeader } from "@/components/scanfit/AppHeader";
import { RecipeCard } from "@/components/scanfit/RecipeCard";
import { ImpactScore } from "@/components/scanfit/ImpactScore";
import { PremiumPaywall } from "@/components/scanfit/PremiumPaywall";
import { RECIPES, getRecipe } from "@/data/scanfit";
import { useScanFit, FREE_HISTORY_LIMIT } from "@/lib/scanfit-store";

export const Route = createFileRoute("/historique")({
  head: () => ({
    meta: [
      { title: "Historique & favoris — ScanFit" },
      {
        name: "description",
        content:
          "Retrouvez vos recettes favorites, vos recettes récentes et votre impact anti-gaspi de la semaine.",
      },
      { property: "og:title", content: "Historique & favoris — ScanFit" },
      {
        property: "og:description",
        content: "Vos recettes sauvegardées et votre impact anti-gaspillage hebdomadaire.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  const { favorites, history, premium, historyTab, setHistoryTab } = useScanFit();
  const [paywall, setPaywall] = useState(false);

  const favRecipes = favorites.map(getRecipe).filter(Boolean);
  const recentRecipes =
    history.length > 0
      ? history.map((h) => getRecipe(h.id)).filter(Boolean)
      : RECIPES.slice(0, 3);
  const list = historyTab === "favoris" ? favRecipes : recentRecipes;

  return (
    <AppShell>
      <AppHeader onPremium={() => setPaywall(true)} />

      <h1 className="title-ios text-[26px] text-foreground">
        Mes recettes
      </h1>
      <p className="mt-1 text-[13px] text-muted-foreground">
        Vos coups de cœur et vos dernières créations.
      </p>

      <div className="mt-5">
        <ImpactScore />
      </div>

      <div className="glass mt-5 grid grid-cols-2 gap-1 rounded-full p-1">
        {(
          [
            { id: "favoris", label: "Favoris", icon: Heart },
            { id: "recentes", label: "Récentes", icon: History },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setHistoryTab(id)}
            aria-pressed={historyTab === id}
            className={
              "flex items-center justify-center gap-1.5 rounded-full py-2.5 text-[14px] font-bold tracking-tight transition-transform active:scale-95 " +
              (historyTab === id
                ? "gradient-basil text-accent-foreground"
                : "text-muted-foreground")
            }
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="glass mt-5 rounded-3xl px-5 py-12 text-center">
          <p className="text-[15px] font-semibold tracking-tight text-foreground">
            Aucun favori pour l'instant
          </p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Touchez le cœur sur une recette pour la retrouver ici.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-5">
          {list.map((recipe, i) => (
            <RecipeCard key={recipe!.id} recipe={recipe!} index={i} />
          ))}
        </div>
      )}

      {!premium && (
        <button
          type="button"
          onClick={() => setPaywall(true)}
          className="glass mt-5 flex w-full items-center gap-3 rounded-3xl px-5 py-4 text-left transition-transform active:scale-[0.98]"
        >
          <Lock className="size-4 shrink-0 text-gold" />
          <span className="min-w-0">
            <span className="block text-[14px] font-semibold tracking-tight text-foreground">
              Historique limité à {FREE_HISTORY_LIMIT} recettes
            </span>
            <span className="block text-[12px] text-muted-foreground">
              Passez Premium pour un historique illimité.
            </span>
          </span>
        </button>
      )}

      <PremiumPaywall open={paywall} onClose={() => setPaywall(false)} />
    </AppShell>
  );
}
