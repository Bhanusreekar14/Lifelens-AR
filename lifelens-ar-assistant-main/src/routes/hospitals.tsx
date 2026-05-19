import { createFileRoute } from "@tanstack/react-router";
import { Navigation, Phone, Sparkles, Star } from "lucide-react";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/hospitals")({
  component: Hospitals,
  head: () => ({
    meta: [
      { title: "Nearby Hospitals · LifeLens AR" },
      { name: "description", content: "Find nearby emergency hospitals with quick navigation and direct call." },
    ],
  }),
});

const hospitals = [
  { name: "Apollo Emergency Centre", dist: "1.2 km", eta: "4 min", phone: "+911234567890", rating: 4.8, tag: "24/7 Trauma" },
  { name: "City Care Multispeciality", dist: "2.4 km", eta: "7 min", phone: "+911234567891", rating: 4.6, tag: "Cardiac" },
  { name: "Government General Hospital", dist: "3.0 km", eta: "9 min", phone: "+911234567892", rating: 4.3, tag: "Free emergency" },
  { name: "MedLine Urgent Care", dist: "3.6 km", eta: "11 min", phone: "+911234567893", rating: 4.5, tag: "Burn unit" },
];

function Hospitals() {
  return (
    <AppShell>
      <div className="mb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-primary">
          <Sparkles className="h-3 w-3" /> Geo-located demo
        </div>
        <h1 className="mt-3 text-3xl font-display font-bold tracking-tight">Nearby hospitals</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">Tap to navigate or call instantly.</p>
      </div>

      {/* Map placeholder */}
      <div className="relative overflow-hidden rounded-3xl border border-border h-44 bg-card-gradient mb-5">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-emergency/10" />
        {/* Pins */}
        {[
          { top: "30%", left: "25%", c: "bg-emergency" },
          { top: "55%", left: "60%", c: "bg-primary" },
          { top: "40%", left: "75%", c: "bg-warning" },
          { top: "70%", left: "35%", c: "bg-success" },
        ].map((p, i) => (
          <div key={i} style={{ top: p.top, left: p.left }} className="absolute -translate-x-1/2 -translate-y-1/2">
            <div className={`relative ${p.c} h-3 w-3 rounded-full`}>
              <span className={`absolute inset-0 ${p.c} rounded-full animate-pulse-ring`} />
            </div>
          </div>
        ))}
        {/* You */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-4 w-4 rounded-full bg-primary border-2 border-background shadow-glow-primary" />
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-mono uppercase tracking-widest text-primary">You</div>
        </div>
      </div>

      <div className="space-y-3">
        {hospitals.map((h) => (
          <div key={h.name} className="rounded-2xl border border-border bg-card-gradient p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="font-display font-semibold">{h.name}</div>
                <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground font-mono uppercase tracking-wider">
                  <span>{h.dist}</span>
                  <span>· {h.eta} drive</span>
                  <span className="flex items-center gap-0.5"><Star className="h-3 w-3 fill-warning text-warning" />{h.rating}</span>
                </div>
                <div className="mt-2 inline-flex text-[10px] px-2 py-0.5 rounded-full bg-emergency/15 text-emergency font-semibold">
                  {h.tag}
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(h.name)}`}
                  target="_blank"
                  rel="noopener"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-gradient text-primary-foreground shadow-glow-primary"
                >
                  <Navigation className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${h.phone}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-emergency-gradient text-emergency-foreground shadow-glow-emergency"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
