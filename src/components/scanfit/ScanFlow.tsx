import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScannerCamera } from "./ScannerCamera";
import { AILoading } from "./AILoading";
import { FoodDetection } from "./FoodDetection";
import { useScanFit } from "@/lib/scanfit-store";
import { detectIngredients } from "@/lib/scanfit-api";
import type { DetectedFood } from "@/data/scanfit";

type Phase = "camera" | "loading" | "detection";

const slideVariants = {
  enter: (dir: number) => ({ x: dir * 40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir * -40, opacity: 0 }),
};

export function ScanFlow({
  open,
  onClose,
  onComplete,
}: {
  open: boolean;
  onClose: () => void;
  onComplete: () => void;
}) {
  const { foods, set, consumeScan } = useScanFit();
  const [phase, setPhase] = useState<Phase>("camera");
  const [direction, setDirection] = useState(1);

  const goTo = useCallback((next: Phase, dir = 1) => {
    setDirection(dir);
    setPhase(next);
  }, []);

  const finishLoading = useCallback(async () => {
    const detected = await detectIngredients();
    set({ foods: detected });
    goTo("detection", 1);
  }, [set, goTo]);

  useEffect(() => {
    if (!open) setPhase("camera");
  }, [open]);

  if (!open) return null;

  const close = () => {
    setPhase("camera");
    onClose();
  };

  return (
    <AnimatePresence mode="wait" custom={direction}>
      {phase === "camera" && (
        <motion.div
          key="camera"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "spring", stiffness: 400, damping: 36 }}
        >
          <ScannerCamera
            onClose={close}
            onCapture={() => {
              consumeScan();
              goTo("loading", 1);
            }}
          />
        </motion.div>
      )}
      {phase === "loading" && (
        <motion.div
          key="loading"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "spring", stiffness: 400, damping: 36 }}
        >
          <AILoading onDone={finishLoading} />
        </motion.div>
      )}
      {phase === "detection" && (
        <motion.div
          key="detection"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "spring", stiffness: 400, damping: 36 }}
        >
          <FoodDetection
            foods={foods}
            onChange={(next: DetectedFood[]) => set({ foods: next })}
            onClose={close}
            onConfirm={() => {
              setPhase("camera");
              onComplete();
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
