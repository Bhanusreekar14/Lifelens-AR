import { Link } from "@tanstack/react-router";
import { Activity, Phone } from "lucide-react";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 glass">
      <div className="mx-auto max-w-2xl flex items-center justify-between px-5 py-3.5">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="relative">
            <div className="absolute inset-0 bg-primary rounded-lg blur-md opacity-50" />
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-primary-gradient">
              <Activity className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
            </div>
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-base tracking-tight">LifeLens<span className="text-primary"> AR</span></div>
            <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Emergency · v1.0</div>
          </div>
        </Link>
        <a
          href="tel:108"
          className="flex items-center gap-1.5 rounded-full bg-emergency-gradient px-3.5 py-2 text-xs font-semibold text-emergency-foreground shadow-glow-emergency"
        >
          <Phone className="h-3.5 w-3.5" strokeWidth={2.5} />
          108
        </a>
      </div>
    </header>
  );
}
