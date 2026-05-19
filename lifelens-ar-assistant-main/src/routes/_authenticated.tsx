import { createFileRoute, Link, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async () => {
    // We can't read auth in server context here; gate in component instead.
  },
  component: AuthGate,
});

function AuthGate() {
  // Re-export from a client-only component since we use the browser session.
  return <ClientGate />;
}

import { useAuth } from "@/lib/auth-context";
import { Loader2 } from "lucide-react";

function ClientGate() {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background bg-hero px-5">
        <div className="rounded-2xl border border-border bg-card p-8 max-w-md text-center shadow-elevated">
          <h2 className="font-display font-bold text-2xl">Sign in required</h2>
          <p className="text-sm text-muted-foreground mt-2">
            Create an account to save emergency sessions, your medical profile, and AI guidance history.
          </p>
          <Link
            to="/auth"
            className="mt-5 inline-flex rounded-xl bg-primary-gradient px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Sign in or create account
          </Link>
        </div>
      </div>
    );
  }
  return <Outlet />;
}
