import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Camera, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { modules } from "@/lib/modules";

export const Route = createFileRoute("/emergency/$id")({
  component: ModuleDetail,
  loader: ({ params }) => {
    const m = modules.find((x) => x.id === params.id);
    if (!m) throw notFound();
    return { module: m };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.module.name} Steps · LifeLens AR` },
      { name: "description", content: `Step-by-step ${loaderData?.module.name} first-aid guidance with AR overlay.` },
    ],
  }),
  notFoundComponent: () => (
    <AppShell>
      <p>Module not found.</p>
      <Link to="/emergency" className="text-primary text-sm">Back to modules</Link>
    </AppShell>
  ),
  errorComponent: ({ error }) => <AppShell><p className="text-destructive">{error.message}</p></AppShell>,
});

function ModuleDetail() {
  const { module: m } = Route.useLoaderData();
  const tone =
    m.color === "emergency" ? "from-emergency to-emergency/70" :
    m.color === "warning" ? "from-warning to-warning/70" :
    m.color === "success" ? "from-success to-success/70" :
    "from-primary to-primary/70";

  return (
    <AppShell>
      <Link to="/emergency" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
        <ArrowLeft className="h-4 w-4" /> All modules
      </Link>

      <div className={`relative overflow-hidden rounded-3xl border border-border p-6 bg-gradient-to-br ${tone}`}>
        <div className="absolute inset-0 bg-background/40 backdrop-blur-sm" />
        <div className="relative">
          <div className="text-[11px] font-mono uppercase tracking-widest text-foreground/80">{m.tagline}</div>
          <h1 className="text-3xl font-display font-bold tracking-tight mt-1">{m.name}</h1>
          <p className="text-sm text-foreground/85 mt-1.5">{m.steps.length}-step guided protocol</p>
        </div>
      </div>

      <Link
        to="/ar"
        search={{ module: m.id }}
        className="mt-4 flex items-center justify-between rounded-2xl bg-primary-gradient px-5 py-4 shadow-glow-primary"
      >
        <div className="flex items-center gap-3">
          <Camera className="h-5 w-5 text-primary-foreground" />
          <div className="text-primary-foreground font-bold">Start AR guidance</div>
        </div>
        <span className="text-primary-foreground text-xs font-mono uppercase tracking-widest">Live →</span>
      </Link>

      <div className="mt-6 space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground font-mono px-1">Protocol</h2>
        {m.steps.map((s: { title: string; detail: string }, i: number) => (
          <div key={i} className="flex gap-4 rounded-2xl bg-card-gradient border border-border p-4">
            <div className="flex flex-col items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary font-display font-bold text-sm">
                {i + 1}
              </div>
              {i < m.steps.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
            </div>
            <div className="flex-1 pb-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                {s.title}
                <CheckCircle2 className="h-3.5 w-3.5 text-success/70" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mt-1">{s.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
