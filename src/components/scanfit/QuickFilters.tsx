import { QUICK_FILTERS } from "@/data/scanfit";
import { useScanFit } from "@/lib/scanfit-store";

export function QuickFilters() {
  const { filters, toggleFilter } = useScanFit();

  return (
    <div className="no-scrollbar -mx-5 mt-5 flex gap-2.5 overflow-x-auto px-5 pb-1">
      {QUICK_FILTERS.map((f) => {
        const active = filters.includes(f.id);
        return (
          <button
            key={f.id}
            type="button"
            aria-pressed={active}
            onClick={() => toggleFilter(f.id)}
            className={
              "flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-[14px] font-semibold tracking-tight transition-transform active:scale-95 " +
              (active
                ? "gradient-basil text-accent-foreground shadow-float"
                : "glass text-foreground backdrop-blur-xl")
            }
          >
            <span aria-hidden>{f.emoji}</span>
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
