import { Activity, Globe, Mail, MessageCircle, Send } from "lucide-react";

const cols = [
  {
    title: "Product",
    items: ["Features", "AR Guidance", "AI Assistant", "Emergency Modules"],
  },
  {
    title: "Support",
    items: ["Help Center", "Emergency Contacts", "Telehealth Support", "Status"],
  },
  {
    title: "Company",
    items: ["About", "Privacy Policy", "Terms & Conditions", "Press"],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-gradient">
              <Activity className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <div className="font-display font-bold text-lg">
              LifeLens<span className="text-primary"> AR</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
            Bringing intelligent emergency healthcare assistance into the real world — powered by AR, AI, and a multilingual voice guide.
          </p>
          <div className="mt-5 flex gap-2.5">
            {[Globe, Send, MessageCircle, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card hover:border-primary/50 hover:text-primary transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-muted-foreground">
              {c.title}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {c.items.map((i) => (
                <li key={i}>
                  <a href="#" className="text-sm hover:text-primary transition-colors">
                    {i}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© 2026 LifeLens AR. All rights reserved.</span>
          <span className="font-mono">v1.0 · Emergency Healthcare Platform</span>
        </div>
      </div>
    </footer>
  );
}
