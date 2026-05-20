import type { ReactNode } from "react";
import { TopBar } from "./TopBar";
import { BottomNav } from "./BottomNav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none fixed inset-0 bg-hero opacity-60" />
      <div className="relative">
        <TopBar />
        <main className="mx-auto max-w-2xl px-5 pb-28 pt-4">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
