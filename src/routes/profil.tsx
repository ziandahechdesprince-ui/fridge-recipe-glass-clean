import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Crown, ChevronRight, Bell, Utensils, ShieldCheck, HelpCircle, Lock } from "lucide-react";
import { AppShell } from "@/components/scanfit/AppShell";
import { AppHeader } from "@/components/scanfit/AppHeader";
import { GlassCard } from "@/components/scanfit/GlassCard";
import { ImpactScore } from "@/components/scanfit/ImpactScore";
import { PremiumPaywall } from "@/components/scanfit/PremiumPaywall";
import { PREMIUM_FILTERS } from "@/data/scanfit";
import { useScanFit, FREE_SCANS } from "@/lib/scanfit-store";

export const Route = createFileRoute("/profil")({
  head: () => ({
    meta: [
      { title: "Profil & impact — ScanFit" },
      {
        name: "description",
        content:
          "Votre profil ScanFit : score d'impact anti-gaspi, préférences alimentaires et abonnement Premium.",
      },
      { property: "og:title", content: "Profil & impact — ScanFit" },
      {
        property: "og:description",
        content: "Suivez votre impact anti-gaspillage et personnalisez vos préférences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfilePage,
});

const SETTINGS = [
  { icon: Utensils, label: "Préférences alimentaires" },
  { icon: Bell, label: "Notifications" },
  { icon: ShieldCheck, label: "Confidentialité" },
  { icon: HelpCircle, label: "Aide & support" },
];

function ProfilePage() {
  const { premium, scansUsed, favorites } = useScanFit();
  const [paywall, setPaywall] = useState(false);

  return (
    <AppShell>
      <AppHeader onPremium={() => setPaywall(true)} />

      <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
        <div className="gradient-primary grid size-16 shrink-0 place-items-center rounded-3xl text-[24px] font-bold text-primary-foreground shadow-float">
          A
        </div>
        <div className="min-w-0">
          <h1 className="truncate title-ios text-[24px] text-foreground">
            Alex
          </h1>
          <p className="text-[13px] text-muted-foreground">
            {premium ? "Membre Premium ✨" : `${scansUsed}/${FREE_SCANS} scans utilisés`}
          </p>
        </div>
      </header>

      <div className="mt-5">
        <ImpactScore score={78} />
      </div>

      {!premium && (
        <button
          type="button"
          onClick={() => setPaywall(true)}
          className="gradient-primary mt-5 flex w-full items-center justify-between gap-3 rounded-3xl px-5 py-4 text-left text-primary-foreground shadow-float transition-transform active:scale-[0.98]"
        >
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 text-[16px] font-semibold tracking-tight">
              <Crown className="size-4" /> Passer à ScanFit Premium
            </span>
            <span className="block text-[12px] opacity-85">
              Scans illimités, plans de repas et statistiques
            </span>
          </span>
          <ChevronRight className="size-5 shrink-0" />
        </button>
      )}

      <GlassCard className="mt-5 p-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <h2 className="min-w-0 text-[17px] font-semibold tracking-tight text-foreground">
            Régimes & objectifs
          </h2>
          {!premium && (
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
              <Lock className="size-3" /> Premium
            </span>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {PREMIUM_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => !premium && setPaywall(true)}
              className={
                "rounded-full px-3.5 py-2 text-[13px] font-semibold tracking-tight transition-transform active:scale-95 " +
                (premium ? "bg-secondary text-foreground" : "bg-secondary/60 text-muted-foreground")
              }
            >
              {f}
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mt-5 overflow-hidden p-1.5">
        {SETTINGS.map(({ icon: Icon, label }) => (
          <button
            key={label}
            type="button"
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-colors active:bg-secondary"
          >
            <Icon className="size-4.5 shrink-0 text-muted-foreground" />
            <span className="min-w-0 flex-1 truncate text-[15px] font-medium text-foreground">
              {label}
            </span>
            <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
          </button>
        ))}
      </GlassCard>

      <p className="mt-5 text-center text-[12px] text-muted-foreground">
        {favorites.length} recette{favorites.length > 1 ? "s" : ""} en favori · ScanFit v1.0
      </p>

      <PremiumPaywall open={paywall} onClose={() => setPaywall(false)} />
    </AppShell>
  );
}
