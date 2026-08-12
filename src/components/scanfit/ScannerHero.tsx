import heroFridge from "@/assets/hero-fridge.jpg";
import { Camera } from "lucide-react";
import { GlassCard } from "./GlassCard";

export function ScannerHero({ onScan }: { onScan: () => void }) {
  return (
    <section className="overflow-hidden rounded-[2rem] shadow-float">
      <div className="relative h-56">
        <img
          src={heroFridge}
          alt="Réfrigérateur rempli de légumes frais, d'herbes et d'œufs"
          width={1200}
          height={900}
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h1 className="title-ios text-[28px] text-background">
            Qu'est-ce qu'on cuisine aujourd'hui&nbsp;?
          </h1>
          <p className="mt-1.5 text-[13px] leading-relaxed text-background/80">
            Transformez ce que vous avez déjà dans votre frigo en délicieux repas.
          </p>
        </div>
      </div>

      <GlassCard strong className="rounded-none rounded-b-[2rem] border-x-0 border-b-0 p-4 backdrop-blur-xl">
        <button
          type="button"
          onClick={onScan}
          className="gradient-primary flex w-full items-center justify-center gap-2.5 rounded-3xl py-4 text-[17px] font-bold tracking-tight text-primary-foreground shadow-float transition-transform active:scale-95"
        >
          <Camera className="size-5" strokeWidth={2.1} />
          Scanner mon frigo
        </button>
      </GlassCard>
    </section>
  );
}
