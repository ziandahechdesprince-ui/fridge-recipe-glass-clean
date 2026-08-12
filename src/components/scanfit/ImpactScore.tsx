import { GlassCard } from "./GlassCard";
import { Leaf, UtensilsCrossed, PiggyBank } from "lucide-react";

const ITEMS = [
  { icon: Leaf, value: "8", label: "aliments sauvés" },
  { icon: UtensilsCrossed, value: "5", label: "recettes" },
  { icon: PiggyBank, value: "12 €", label: "économisés" },
];

export function ImpactScore({ score }: { score?: number }) {
  return (
    <GlassCard className="p-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0">
          <h2 className="text-[17px] font-semibold tracking-tight text-foreground">
            Votre impact cette semaine
          </h2>
          <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
            Vous avez sauvé 8 aliments cette semaine. Continuez sur votre lancée&nbsp;!
          </p>
        </div>
        {score !== undefined && (
          <div className="gradient-basil flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl text-accent-foreground">
            <span className="text-[19px] font-bold leading-none">{score}</span>
            <span className="text-[10px] opacity-80">/100</span>
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {ITEMS.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1 rounded-2xl bg-secondary px-2 py-3 text-center"
          >
            <Icon className="size-4 text-accent" strokeWidth={2.2} />
            <span className="text-[17px] font-bold leading-none text-foreground">{value}</span>
            <span className="text-[11px] leading-tight text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
