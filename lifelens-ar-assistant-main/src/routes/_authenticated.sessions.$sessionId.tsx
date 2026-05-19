import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowLeft, Bot, Loader2, Send, Siren, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/sessions/$sessionId")({
  component: SessionChat,
  head: () => ({ meta: [{ title: "Emergency session — LifeLens AR" }] }),
});

type DBMessage = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
};

function dbToUI(rows: DBMessage[]): UIMessage[] {
  return rows
    .filter((r) => r.role === "user" || r.role === "assistant")
    .map((r) => ({
      id: r.id,
      role: r.role as "user" | "assistant",
      parts: [{ type: "text", text: r.content }],
    }));
}

function extractText(m: UIMessage) {
  return m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
}

function SessionChat() {
  const { sessionId } = Route.useParams();
  const { user } = useAuth();
  const [initial, setInitial] = useState<UIMessage[] | null>(null);
  const [sessionTitle, setSessionTitle] = useState("Emergency session");
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const persistedIds = useRef(new Set<string>());

  // Load history
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [{ data: sess }, { data: msgs }] = await Promise.all([
        supabase.from("emergency_sessions").select("title").eq("id", sessionId).single(),
        supabase.from("session_messages").select("id, role, content").eq("session_id", sessionId).order("created_at"),
      ]);
      if (cancelled) return;
      if (sess?.title) setSessionTitle(sess.title);
      const ui = dbToUI((msgs ?? []) as DBMessage[]);
      ui.forEach((m) => persistedIds.current.add(m.id));
      setInitial(ui);
    })();
    return () => { cancelled = true; };
  }, [sessionId]);

  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []);

  const { messages, sendMessage, status } = useChat({
    id: sessionId,
    messages: initial ?? [],
    transport,
    onError: (err) => toast.error(err.message || "AI error"),
  });

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  // Persist new messages once streaming completes
  useEffect(() => {
    if (status !== "ready" || !user) return;
    const toSave = messages.filter((m) => !persistedIds.current.has(m.id));
    if (!toSave.length) return;
    (async () => {
      for (const m of toSave) {
        const text = extractText(m).trim();
        if (!text) continue;
        const { error } = await supabase.from("session_messages").insert({
          session_id: sessionId,
          user_id: user.id,
          role: m.role,
          content: text,
        });
        if (!error) persistedIds.current.add(m.id);
      }
      // Update session title from first user message
      const firstUser = messages.find((m) => m.role === "user");
      if (firstUser && sessionTitle === "New emergency session") {
        const title = extractText(firstUser).slice(0, 60);
        await supabase.from("emergency_sessions").update({ title }).eq("id", sessionId);
        setSessionTitle(title);
      } else {
        await supabase.from("emergency_sessions").update({ updated_at: new Date().toISOString() }).eq("id", sessionId);
      }
    })();
  }, [status, messages, user, sessionId, sessionTitle]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || status === "submitted" || status === "streaming") return;
    setInput("");
    sendMessage({ text });
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const busy = status === "submitted" || status === "streaming";

  if (initial === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background bg-hero flex flex-col">
      <header className="sticky top-0 z-30 glass border-b border-border">
        <div className="mx-auto max-w-3xl px-5 py-4 flex items-center justify-between">
          <Link
            to="/sessions"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Sessions
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="font-display font-semibold text-sm truncate max-w-[180px] sm:max-w-xs">
              {sessionTitle}
            </div>
            <a
              href="tel:108"
              className="inline-flex items-center gap-1.5 rounded-full bg-emergency-gradient px-3 py-1.5 text-xs font-bold text-emergency-foreground shadow-glow-emergency"
            >
              <Siren className="h-3.5 w-3.5" /> 108
            </a>
          </div>
        </div>
      </header>

      <main ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-5 py-8">
          {messages.length === 0 && (
            <div className="rounded-3xl border border-dashed border-border p-8 text-center">
              <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-2xl bg-primary-gradient">
                <Bot className="h-6 w-6 text-primary-foreground" />
              </div>
              <h2 className="mt-4 font-display font-bold text-xl">Describe the emergency</h2>
              <p className="text-sm text-muted-foreground mt-1.5 max-w-md mx-auto">
                Tell LifeLens AI what's happening. I'll guide you through the next steps in plain language.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 justify-center">
                {[
                  "Someone collapsed and isn't breathing",
                  "Patient is choking on food",
                  "Severe bleeding from arm wound",
                  "Possible broken leg after a fall",
                ].map((p) => (
                  <button
                    key={p}
                    onClick={() => sendMessage({ text: p })}
                    className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium hover:border-primary/50"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            {messages.map((m) => {
              const text = extractText(m);
              const isUser = m.role === "user";
              return (
                <div key={m.id} className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
                  {!isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-gradient">
                      <Bot className="h-4 w-4 text-primary-foreground" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-card border border-border rounded-bl-sm"
                    }`}
                  >
                    {text || (m.role === "assistant" ? "…" : "")}
                  </div>
                  {isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent">
                      <User className="h-4 w-4 text-accent-foreground" />
                    </div>
                  )}
                </div>
              );
            })}

            {status === "submitted" && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-gradient">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
                <div className="rounded-2xl bg-card border border-border px-4 py-3">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0.15s" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0.3s" }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="sticky bottom-0 glass border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-end gap-2"
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              rows={1}
              placeholder="Describe the emergency…"
              autoFocus
              className="flex-1 resize-none rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
              style={{ maxHeight: 160 }}
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-gradient text-primary-foreground disabled:opacity-50 shrink-0"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </button>
          </form>
        </div>
      </footer>
    </div>
  );
}
