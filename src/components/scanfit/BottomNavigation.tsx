import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, Clock3, User } from "lucide-react";

const TABS = [
  { to: "/", label: "Générateur", icon: Sparkles },
  { to: "/historique", label: "Historique", icon: Clock3 },
  { to: "/profil", label: "Profil", icon: User },
] as const;

export function BottomNavigation() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(env(safe-area-inset-bottom),0.75rem)]">
      <div className="glass-strong flex w-full max-w-md items-center justify-around rounded-[1.75rem] px-2 py-2 backdrop-blur-xl">
        {TABS.map(({ to, label, icon: Icon }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);

          return (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="group relative flex min-w-[5rem] flex-col items-center gap-1 rounded-3xl px-3 py-2 text-muted-foreground transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-3xl bg-primary/12"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <motion.span
                className="relative flex size-8 items-center justify-center"
                whileTap={{ scale: 0.82 }}
                animate={{
                  y: active ? -2 : 0,
                  scale: active ? 1.08 : 1,
                }}
                transition={{ type: "spring", stiffness: 500, damping: 28 }}
              >
                <Icon
                  className={"size-5 transition-colors " + (active ? "text-primary" : "")}
                  strokeWidth={active ? 2.4 : 2}
                />
              </motion.span>
              <span
                className={
                  "relative text-[11px] font-bold tracking-tight transition-colors " +
                  (active ? "text-primary" : "")
                }
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
