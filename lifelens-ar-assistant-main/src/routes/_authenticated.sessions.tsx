import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Activity, ArrowLeft, LogOut, MessageSquarePlus, Plus, Stethoscope, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/sessions")({
  component: SessionsPage,
  head: () => ({ meta: [{ title: "Emergency sessions — LifeLens AR" }] }),
});

function SessionsPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);

  const { data: sessions, refetch } = useQuery({
    queryKey: ["sessions", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("emergency_sessions")
        .select("id, title, emergency_type, updated_at")
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const createSession = async () => {
    if (!user) return;
    setCreating(true);
    const { data, error } = await supabase
      .from("emergency_sessions")
      .insert({ user_id: user.id, title: "New emergency session" })
      .select("id")
      .single();
    setCreating(false);
    if (error || !data) {
      toast.error(error?.message ?? "Failed to create session");
      return;
    }
    refetch();
    navigate({ to: "/sessions/$sessionId", params: { sessionId: data.id } });
  };

  return (
    <div className="min-h-screen bg-background bg-hero">
      <header className="sticky top-0 z-30 glass border-b border-border">
        <div className="mx-auto max-w-3xl px-5 py-4 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/profile"
              className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-semibold"
            >
              <User className="h-3.5 w-3.5" /> Profile
            </Link>
            <button
              onClick={async () => {
                await signOut();
                navigate({ to: "/" });
              }}
              className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-semibold"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-primary">Your history</div>
            <h1 className="mt-1 font-display font-bold text-3xl">Emergency sessions</h1>
            <p className="mt-1 text-sm text-muted-foreground">Each conversation with LifeLens AI is saved here.</p>
          </div>
          <button
            onClick={createSession}
            disabled={creating}
            className="inline-flex items-center gap-2 rounded-xl bg-primary-gradient px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
          >
            <Plus className="h-4 w-4" /> New session
          </button>
        </div>

        <div className="mt-8 grid gap-3">
          {sessions?.length === 0 && (
            <div className="rounded-3xl border border-dashed border-border p-10 text-center">
              <Stethoscope className="h-8 w-8 text-primary mx-auto" />
              <div className="mt-3 font-display font-semibold text-lg">No sessions yet</div>
              <p className="text-sm text-muted-foreground mt-1">Start your first emergency conversation.</p>
              <button
                onClick={createSession}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary-gradient px-4 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                <MessageSquarePlus className="h-4 w-4" /> Start session
              </button>
            </div>
          )}
          {sessions?.map((s) => (
            <Link
              key={s.id}
              to="/sessions/$sessionId"
              params={{ sessionId: s.id }}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary shrink-0">
                  <Activity className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold truncate">{s.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {s.emergency_type ?? "General"} · {new Date(s.updated_at).toLocaleString()}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
