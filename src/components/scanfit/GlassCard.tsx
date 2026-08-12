import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  strong?: boolean;
};

/** Base "Liquid Glass" surface — semi-transparent, blurred, radius 24. */
export function GlassCard({ strong, className, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl backdrop-blur-xl",
        strong ? "glass-strong" : "glass",
        className,
      )}
      {...props}
    />
  );
}
