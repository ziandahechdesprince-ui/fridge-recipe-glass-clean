import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Infinity as InfinityIcon,
  BrainCircuit,
  Recycle,
  CalendarDays,
  ShoppingCart,
  BarChart3,
  Check,
  Crown,
  Sparkles,
} from "lucide-react";
import { useScanFit } from "@/lib/scanfit-store";

const BENEFITS = [
  { icon: InfinityIcon, label: "Scans illimités" },
  { icon: BrainCircuit, label: "Analyse IA avancée" },
  { icon: Recycle, label: "Détection des aliments à consommer vite" },
  { icon: CalendarDays, label: "Plans de repas hebdomadaires" },
  { icon: ShoppingCart, label: "Liste de courses intelligente" },
  { icon: BarChart3, label: "Statistiques avancées" },
];

export function PremiumPaywall({
  open,
  onClose,
  reason,
}: {
  open: boolean;
  onClose: () => void;
  reason?: string | undefined;
}) {
  const { premium, activatePremium } = useScanFit();
  const [plan, setPlan] = useState<"monthly" | "yearly">("yearly");
  const [success, setSuccess] = useState(false);

  const subscribe = () => {
    // MOCK — brancher StoreKit / paiement ici plus tard.
    activatePremium();
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1600);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <motion.button
            type="button"
            aria-label="Fermer"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-[2rem] bg-foreground px-6 pb-[max(env(safe-area-inset-bottom),1.5rem)] pt-3 text-background"
          >
            <div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-background/25" />

            {success ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center gap-3 py-16 text-center"
              >
                <span className="gradient-primary flex size-16 items-center justify-center rounded-full">
                  <Sparkles className="size-8" />
                </span>
                <p className="text-[22px] font-bold tracking-tight">Premium activé ✨</p>
                <p className="text-[14px] text-background/70">
                  Scans illimités et analyse IA avancée débloqués.
                </p>
              </motion.div>
            ) : (
              <>
                <div className="text-center">
                  <span className="gradient-primary mx-auto flex size-14 items-center justify-center rounded-3xl">
                    <Crown className="size-7" strokeWidth={1.9} />
                  </span>
                  <h2 className="mt-4 text-[26px] font-bold leading-tight tracking-tight">
                    Passez à ScanFit Premium
                  </h2>
                  <p className="mx-auto mt-2 max-w-xs text-[14px] leading-relaxed text-background/70">
                    {reason ??
                      "Cuisinez sans limite et arrêtez définitivement de jeter de la nourriture."}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {BENEFITS.map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className="flex items-center gap-3 rounded-2xl bg-background/10 px-4 py-3"
                    >
                      <Icon className="size-4.5 shrink-0 text-primary" strokeWidth={2} />
                      <span className="text-[14px] font-medium">{label}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-3">
                  <PlanOption
                    selected={plan === "yearly"}
                    onSelect={() => setPlan("yearly")}
                    title="39,99 € / an"
                    subtitle="Soit 3,33 € par mois"
                    badge="MEILLEURE OFFRE"
                    note="Économisez 33 %"
                  />
                  <PlanOption
                    selected={plan === "monthly"}
                    onSelect={() => setPlan("monthly")}
                    title="4,99 € / mois"
                    subtitle="Sans engagement"
                  />
                </div>

                <button
                  type="button"
                  onClick={subscribe}
                  className="gradient-primary mt-5 w-full rounded-3xl py-4 text-[17px] font-semibold tracking-tight text-primary-foreground transition-transform active:scale-95"
                >
                  {premium ? "Vous êtes Premium ✨" : "Débloquer ScanFit Premium"}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 w-full py-2 text-[14px] font-medium text-background/60"
                >
                  Plus tard
                </button>
                <p className="mt-1 text-center text-[11px] leading-relaxed text-background/45">
                  Prototype — aucun paiement réel n'est effectué.
                </p>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function PlanOption({
  selected,
  onSelect,
  title,
  subtitle,
  badge,
  note,
}: {
  selected: boolean;
  onSelect: () => void;
  title: string;
  subtitle: string;
  badge?: string;
  note?: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={
        "relative flex w-full items-center justify-between rounded-3xl px-5 py-4 text-left transition-transform active:scale-[0.98] " +
        (selected ? "bg-background/20 ring-2 ring-primary" : "bg-background/10")
      }
    >
      {badge && (
        <span className="gradient-primary absolute -top-2.5 left-5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-primary-foreground">
          {badge}
        </span>
      )}
      <span>
        <span className="block text-[17px] font-semibold tracking-tight">{title}</span>
        <span className="block text-[12px] text-background/60">{subtitle}</span>
        {note && <span className="mt-1 block text-[12px] font-semibold text-primary">{note}</span>}
      </span>
      <span
        className={
          "flex size-6 items-center justify-center rounded-full border " +
          (selected ? "border-primary bg-primary" : "border-background/30")
        }
      >
        {selected && <Check className="size-3.5 text-primary-foreground" strokeWidth={3} />}
      </span>
    </button>
  );
}
