import type { ReactNode } from "react";
import { BottomNavigation } from "./BottomNavigation";
import { PageTransition } from "./PageTransition";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="mesh-bg min-h-screen">
      <div className="mx-auto w-full max-w-md px-5 pb-32 safe-top">
        <PageTransition>{children}</PageTransition>
      </div>
      <BottomNavigation />
    </div>
  );
}
