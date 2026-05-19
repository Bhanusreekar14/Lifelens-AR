import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Heart, Activity, Sparkles, ShieldCheck, Flame, Bone } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { modules, type Module } from "@/lib/modules";

export const Route = createFileRoute("/emergency/")({
  component: EmergencyList,
  head: () => ({
    meta: [
      { title: "Emergency Modules · LifeLens AR" },
      { name: "description", content: "Choose CPR, choking, burns, fracture or general response. Step-by-step first aid." },
    ],
  }),
});

const iconMap: Record<Module["id"], typeof Heart> = {
  cpr: Heart,
  choking: Activity,
  burns: Flame,
  fracture: Bone,
  response: ShieldCheck,
};

function EmergencyList() {
  return (
    <AppShell>
      <div className="mb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-primary">
          <Sparkles className="h-3 w-3" /> 5 Modules
        </div>
        <h1 className="mt-3 text-3xl font-display font-bold tracking-tight">Emergency Modules</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">Tap any scenario for step-by-step AR-guided care.</p>
      </div>

      <div className="space-y-3">
        {modules.map((m) => {
          const Icon = iconMap[m.id];
          const tone =
            m.color === "emergency" ? "bg-emergency/15 text-emergency border-emergency/30" :
            m.color === "warning" ? "bg-warning/15 text-warning border-warning/30" :
            m.color === "success" ? "bg-success/15 text-success border-success/30" :
            "bg-primary/15 text-primary border-primary/30";
          return (
            <Link
              key={m.id}
              to="/emergency/$id"
              params={{ id: m.id }}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card-gradient p-4 hover:border-primary/40 transition-all"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${tone}`}>
                <Icon className="h-5.5 w-5.5" strokeWidth={2.2} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display font-semibold text-base">{m.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{m.tagline}</div>
                <div className="mt-1.5 text-[10px] font-mono uppercase tracking-widest text-muted-foreground/70">
                  {m.steps.length} steps
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </Link>
          );
        })}
      </div>
    </AppShell>
  );
}
