import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const STEPS = [
  "Analyse de votre frigo…",
  "Identification des ingrédients…",
  "Création des recettes…",
];

const DURATION_MS = 3000;

export function AILoading({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1000),
      setTimeout(() => setStep(2), 2000),
      setTimeout(onDone, DURATION_MS),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mesh-bg fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 px-8"
    >
      <div className="relative flex size-44 items-center justify-center">
        <span className="scan-glow absolute inset-0 rounded-full bg-primary/20 blur-2xl" />
        <span className="absolute inset-4 rounded-full border border-primary/25" />
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
        <span className="gradient-primary flex size-20 items-center justify-center rounded-full text-primary-foreground shadow-float">
          <Sparkles className="size-9" strokeWidth={1.8} />
        </span>
      </div>

      <div className="w-full max-w-xs space-y-6">
        <div className="h-14 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="title-ios text-[20px] text-foreground"
            >
              {STEPS[step]}
            </motion.p>
          </AnimatePresence>
          <p className="mt-2 text-[13px] text-muted-foreground">
            L'IA ScanFit travaille pour éviter le gaspillage.
          </p>
        </div>

        <div className="glass overflow-hidden rounded-full p-1 backdrop-blur-xl">
          <div className="relative h-1.5 overflow-hidden rounded-full bg-muted/50">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-paprika/80 via-primary to-paprika"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        <div className="flex justify-center gap-2">
          {STEPS.map((s, i) => (
            <motion.span
              key={s}
              animate={{
                width: i <= step ? 32 : 16,
                opacity: i <= step ? 1 : 0.35,
              }}
              className={"h-1.5 rounded-full " + (i <= step ? "bg-primary" : "bg-muted-foreground/30")}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
