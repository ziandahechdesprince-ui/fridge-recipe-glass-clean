import { motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

const ROUTE_ORDER: Record<string, number> = {
  "/": 0,
  "/historique": 1,
  "/profil": 2,
};

/** Persists across route remounts so slide direction stays correct between tabs. */
let lastPath = "/";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const order = ROUTE_ORDER[pathname] ?? 0;
  const prevOrder = ROUTE_ORDER[lastPath] ?? 0;
  const direction = order >= prevOrder ? 1 : -1;
  lastPath = pathname;

  return (
    <motion.div
      key={pathname}
      initial={{ x: direction * 28, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 38, mass: 0.85 }}
    >
      {children}
    </motion.div>
  );
}
