import { GlassCard } from "./GlassCard";
import { RESCUE_FOODS } from "@/data/scanfit";
import { ChevronRight } from "lucide-react";

export function FoodRescueCard({ onCreate }: { onCreate: () => void }) {
  return (
    <GlassCard className="mt-5 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[17px] font-semibold tracking-tight text-foreground">
          À sauver rapidement ♻️
        </h2>
        <span className="shrink-0 rounded-full bg-basil-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-basil">
          3 aliments
        </span>
      </div>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
        Ces aliments doivent être cuisinés très vite avant de finir à la poubelle.
      </p>

      <div className="mt-4 flex gap-2.5">
        {RESCUE_FOODS.map((f) => (
          <div
            key={f.name}
            className="flex flex-1 flex-col items-center gap-1 rounded-2xl bg-basil-soft/60 px-2 py-3 text-center"
          >
            <span className="text-2xl" aria-hidden>
              {f.emoji}
            </span>
            <span className="text-[12px] font-semibold tracking-tight text-foreground">
              {f.name}
            </span>
            <span className="text-[11px] font-medium text-basil">
              {f.days === 1 ? "1 jour" : `${f.days} jours`}
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onCreate}
        className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-accent px-4 py-3 text-[15px] font-semibold tracking-tight text-accent-foreground transition-transform active:scale-95"
      >
        Créer une recette
        <ChevronRight className="size-4" />
      </button>
    </GlassCard>
  );
}
