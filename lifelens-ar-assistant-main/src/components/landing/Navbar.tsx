import { Link } from "@tanstack/react-router";
import { Activity, LogOut, Menu, Siren, User, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";

function AuthButton() {
  const { user, loading, signOut } = useAuth();
  if (loading) return null;
  if (user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          to="/sessions"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
        >
          <User className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{user.email?.split("@")[0]}</span>
        </Link>
        <button
          onClick={() => signOut()}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:text-foreground"
          aria-label="Sign out"
        >
          <LogOut className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }
  return (
    <Link
      to="/auth"
      className="inline-flex items-center gap-1.5 rounded-full bg-primary-gradient px-4 py-2 text-xs font-bold text-primary-foreground shadow-glow-primary hover:opacity-95"
    >
      <User className="h-3.5 w-3.5" />
      Login
    </Link>
  );
}

const links = [
  { label: "Home", to: "/" as const, hash: "" },
  { label: "Emergency", to: "/" as const, hash: "emergency" },
  { label: "AR Guidance", to: "/" as const, hash: "ar" },
  { label: "AI Assistant", to: "/" as const, hash: "ai" },
  { label: "Telehealth", to: "/" as const, hash: "telehealth" },
  { label: "Hospitals", to: "/" as const, hash: "hospitals" },
  { label: "About", to: "/" as const, hash: "impact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 glass border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="relative">
            <span className="absolute inset-0 rounded-lg bg-primary/40 blur-md" />
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-primary-gradient">
              <Activity className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
            </div>
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-base tracking-tight">
              LifeLens<span className="text-primary"> AR</span>
            </div>
            <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
              Emergency Care · AI
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.hash ? `#${l.hash}` : "#top"}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <AuthButton />
          <Link
            to="/ar"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-emergency-gradient px-4 py-2 text-xs font-bold text-emergency-foreground shadow-glow-emergency hover:opacity-95"
          >
            <Siren className="h-3.5 w-3.5 animate-pulse" />
            SOS
          </Link>
          <button
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur">
          <nav className="px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.hash ? `#${l.hash}` : "#top"}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function FloatingSOS() {
  return (
    <Link
      to="/ar"
      className="lg:hidden fixed bottom-6 right-5 z-50 group"
      aria-label="Emergency SOS"
    >
      <span className="absolute inset-0 rounded-full bg-emergency animate-pulse-ring" />
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emergency-gradient shadow-glow-emergency text-emergency-foreground font-bold">
        <Siren className="h-7 w-7" strokeWidth={2.5} />
      </span>
    </Link>
  );
}
