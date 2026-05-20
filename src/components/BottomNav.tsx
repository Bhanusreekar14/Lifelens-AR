import { Link, useLocation } from "@tanstack/react-router";
import { Activity, Home, Camera, Bot, MapPin } from "lucide-react";

const items = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/emergency", icon: Activity, label: "Modules" },
  { to: "/ar", icon: Camera, label: "AR" },
  { to: "/assistant", icon: Bot, label: "AI" },
  { to: "/hospitals", icon: MapPin, label: "Hospitals" },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-border/60">
      <div className="mx-auto max-w-2xl grid grid-cols-5">
        {items.map(({ to, icon: Icon, label }) => {
          const active = pathname === to || (to !== "/" && pathname.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              className="flex flex-col items-center gap-1 py-3 text-[11px] font-medium transition-colors"
            >
              <div
                className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition-all ${
                  active
                    ? "bg-primary-gradient text-primary-foreground shadow-glow-primary"
                    : "text-muted-foreground"
                }`}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={2.2} />
              </div>
              <span className={active ? "text-foreground" : "text-muted-foreground"}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
