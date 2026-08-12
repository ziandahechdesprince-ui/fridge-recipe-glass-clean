import { Crown, Zap } from "lucide-react";
import { useScanFit, FREE_SCANS } from "@/lib/scanfit-store";

export function AppHeader({ onPremium }: { onPremium: () => void }) {
  const { premium, scansLeft } = useScanFit();

  return (
    <header className="sticky top-2 z-30 mb-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
      <div className="glass flex min-w-0 items-center gap-2 rounded-full px-3.5 py-2 backdrop-blur-xl">
        <Zap className="size-4 shrink-0 text-primary" strokeWidth={2.4} />
        <span className="truncate text-[13px] font-semibold tracking-tight text-foreground">
          {premium ? "Scans illimités" : `${scansLeft}/${FREE_SCANS} scans gratuits`}
        </span>
      </div>
      <button
        type="button"
        onClick={onPremium}
        className={
          "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold tracking-tight transition-transform active:scale-95 " +
          (premium
            ? "gradient-basil text-accent-foreground"
            : "glass text-foreground")
        }
      >
        <Crown className="size-4 text-gold" strokeWidth={2.2} />
        {premium ? "Premium" : "Passer Premium"}
      </button>
    </header>
  );
}
