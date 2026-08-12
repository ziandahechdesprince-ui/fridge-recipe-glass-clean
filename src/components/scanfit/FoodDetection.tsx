import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus, Trash2, X } from "lucide-react";
import type { DetectedFood } from "@/data/scanfit";

export function FoodDetection({
  foods,
  onChange,
  onConfirm,
  onClose,
}: {
  foods: DetectedFood[];
  onChange: (foods: DetectedFood[]) => void;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const [newName, setNewName] = useState("");

  const update = (id: string, patch: Partial<DetectedFood>) =>
    onChange(foods.map((f) => (f.id === id ? { ...f, ...patch } : f)));

  const add = () => {
    const name = newName.trim();
    if (!name) return;
    onChange([...foods, { id: crypto.randomUUID(), emoji: "🥄", name, qty: "" }]);
    setNewName("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 0 + 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      className="mesh-bg fixed inset-0 z-50 overflow-y-auto"
    >
      <div className="mx-auto w-full max-w-md px-5 pb-32 pt-[max(env(safe-area-inset-top),1.5rem)]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="title-ios text-[26px] text-foreground">
              Aliments détectés
            </h1>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Corrigez la liste si l'IA s'est trompée.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="glass flex size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-transform active:scale-95"
          >
            <X className="size-5" />
          </button>
        </div>

        <ul className="mt-5 space-y-2.5">
          <AnimatePresence initial={false}>
            {foods.map((f) => (
              <motion.li
                key={f.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass flex items-center gap-3 rounded-3xl px-4 py-3"
              >
                <span className="text-2xl" aria-hidden>
                  {f.emoji}
                </span>
                <input
                  value={f.name}
                  onChange={(e) => update(f.id, { name: e.target.value })}
                  aria-label="Nom de l'aliment"
                  className="min-w-0 flex-1 bg-transparent text-[15px] font-semibold tracking-tight text-foreground outline-none"
                />
                <input
                  value={f.qty}
                  onChange={(e) => update(f.id, { qty: e.target.value })}
                  aria-label="Quantité"
                  placeholder="Qté"
                  className="w-16 shrink-0 rounded-full bg-muted px-2.5 py-1 text-center text-[12px] font-medium text-muted-foreground outline-none"
                />
                <button
                  type="button"
                  onClick={() => onChange(foods.filter((x) => x.id !== f.id))}
                  aria-label={`Supprimer ${f.name}`}
                  className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-transform active:scale-90"
                >
                  <Trash2 className="size-4" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <div className="glass mt-3 flex items-center gap-2 rounded-3xl px-4 py-2.5">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="Ajouter un aliment"
            className="min-w-0 flex-1 bg-transparent py-1.5 text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={add}
            aria-label="Ajouter l'aliment"
            className="gradient-primary flex size-9 shrink-0 items-center justify-center rounded-full text-primary-foreground transition-transform active:scale-90"
          >
            <Plus className="size-4.5" />
          </button>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 flex justify-center px-5 pb-[max(env(safe-area-inset-bottom),1rem)]">
        <div className="w-full max-w-md">
          <button
            type="button"
            onClick={onConfirm}
            disabled={foods.length === 0}
            className="gradient-basil flex w-full items-center justify-center gap-2 rounded-3xl py-4 text-[17px] font-bold tracking-tight text-accent-foreground shadow-float transition-transform active:scale-95 disabled:opacity-50"
          >
            <Check className="size-5" strokeWidth={2.3} />
            Mes aliments sont corrects
          </button>
        </div>
      </div>
    </motion.div>
  );
}
