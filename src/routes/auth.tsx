import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, ArrowRight, HeartPulse, Loader2, Mail, ShieldCheck, Stethoscope } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>) => ({
    redirect: typeof s.redirect === "string" ? s.redirect : "/sessions",
  }),
  component: AuthPage,
  head: () => ({
    meta: [{ title: "Sign in — LifeLens AR" }],
  }),
});

type Lang = "en" | "hi" | "te";

const T: Record<
  Lang,
  {
    label: string;
    eyebrowIn: string;
    eyebrowUp: string;
    titleIn: string;
    titleUp: string;
    subtitle: string;
    name: string;
    namePh: string;
    email: string;
    emailPh: string;
    password: string;
    passwordPh: string;
    signIn: string;
    signUp: string;
    switchToUp: string;
    switchToIn: string;
    haveAccount: string;
    newHere: string;
    secure: string;
    hipaa: string;
    triage: string;
    success: string;
    failure: string;
  }
> = {
  en: {
    label: "EN",
    eyebrowIn: "Welcome back",
    eyebrowUp: "Get started",
    titleIn: "Sign in to LifeLens",
    titleUp: "Create your account",
    subtitle: "Save emergency sessions, your medical profile, and AI guidance history.",
    name: "Full name",
    namePh: "Jane Doe",
    email: "Email",
    emailPh: "you@example.com",
    password: "Password",
    passwordPh: "••••••••",
    signIn: "Sign in",
    signUp: "Create account",
    switchToUp: "Create one",
    switchToIn: "Sign in",
    haveAccount: "Already have an account?",
    newHere: "New to LifeLens?",
    secure: "End-to-end encrypted",
    hipaa: "HIPAA-aligned storage",
    triage: "AI emergency triage",
    success: "Account created. You're in.",
    failure: "Authentication failed",
  },
  hi: {
    label: "हिं",
    eyebrowIn: "वापसी पर स्वागत है",
    eyebrowUp: "शुरू करें",
    titleIn: "LifeLens में साइन इन करें",
    titleUp: "अपना खाता बनाएँ",
    subtitle: "आपातकालीन सत्र, मेडिकल प्रोफ़ाइल और AI मार्गदर्शन इतिहास सुरक्षित रखें।",
    name: "पूरा नाम",
    namePh: "जैसे: रवि कुमार",
    email: "ईमेल",
    emailPh: "you@example.com",
    password: "पासवर्ड",
    passwordPh: "••••••••",
    signIn: "साइन इन करें",
    signUp: "खाता बनाएँ",
    switchToUp: "नया खाता बनाएँ",
    switchToIn: "साइन इन करें",
    haveAccount: "पहले से खाता है?",
    newHere: "LifeLens पर नए हैं?",
    secure: "एंड-टू-एंड एन्क्रिप्टेड",
    hipaa: "HIPAA-अनुरूप भंडारण",
    triage: "AI आपातकालीन ट्राइएज",
    success: "खाता बन गया। आप अंदर हैं।",
    failure: "प्रमाणीकरण विफल रहा",
  },
  te: {
    label: "తె",
    eyebrowIn: "తిరిగి స్వాగతం",
    eyebrowUp: "ప్రారంభించండి",
    titleIn: "LifeLens లోకి సైన్ ఇన్ అవ్వండి",
    titleUp: "మీ ఖాతాను సృష్టించండి",
    subtitle: "అత్యవసర సెషన్లు, మీ వైద్య ప్రొఫైల్ మరియు AI మార్గదర్శక చరిత్రను భద్రపరచండి.",
    name: "పూర్తి పేరు",
    namePh: "ఉదా: రవి కుమార్",
    email: "ఇమెయిల్",
    emailPh: "you@example.com",
    password: "పాస్‌వర్డ్",
    passwordPh: "••••••••",
    signIn: "సైన్ ఇన్",
    signUp: "ఖాతా సృష్టించండి",
    switchToUp: "కొత్తది సృష్టించండి",
    switchToIn: "సైన్ ఇన్",
    haveAccount: "ఇప్పటికే ఖాతా ఉందా?",
    newHere: "LifeLens కు కొత్తవారా?",
    secure: "ఎండ్-టు-ఎండ్ ఎన్‌క్రిప్టెడ్",
    hipaa: "HIPAA-అనుగుణ నిల్వ",
    triage: "AI అత్యవసర ట్రయేజ్",
    success: "ఖాతా సృష్టించబడింది. మీరు లోపల ఉన్నారు.",
    failure: "ప్రామాణీకరణ విఫలమైంది",
  },
};

function AuthPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { redirect } = useSearch({ from: "/auth" });
  const [lang, setLang] = useState<Lang>("en");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const t = T[lang];

  if (!loading && user) {
    navigate({ to: redirect });
    return null;
  }

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/sessions`,
            data: { full_name: name },
          },
        });
        if (error) throw error;
        toast.success(t.success);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      navigate({ to: redirect });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.failure);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-background bg-hero grid lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden lg:flex flex-col justify-between p-10 xl:p-14 bg-primary-gradient text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-grid pointer-events-none" />
        <Link to="/" className="relative flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/15 backdrop-blur">
            <Activity className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div className="font-display font-bold text-xl tracking-tight">LifeLens AR</div>
        </Link>

        <div className="relative space-y-6 max-w-md">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] opacity-80">
            Emergency Care · AI · AR
          </div>
          <h2 className="font-display text-4xl xl:text-5xl leading-[1.05] tracking-tight">
            Intelligent emergency healthcare, in the palm of your hand.
          </h2>
          <p className="text-sm xl:text-base opacity-90 leading-relaxed">
            Real-time AR first-aid guidance, AI triage in your language, and a secure record of every
            critical moment.
          </p>

          <ul className="space-y-3 pt-2">
            <Feature icon={<HeartPulse className="h-4 w-4" />} text={t.triage} />
            <Feature icon={<ShieldCheck className="h-4 w-4" />} text={t.secure} />
            <Feature icon={<Stethoscope className="h-4 w-4" />} text={t.hipaa} />
          </ul>
        </div>

        <div className="relative text-xs opacity-70 font-mono">
          © {new Date().getFullYear()} LifeLens AR · Built for life-saving moments.
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center px-5 py-10 lg:px-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-6 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-gradient">
                <Activity className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
              </div>
              <div className="font-display font-bold text-lg">
                LifeLens<span className="text-primary"> AR</span>
              </div>
            </Link>
            <LangSwitch lang={lang} onChange={setLang} />
          </div>

          <div className="rounded-3xl border border-border bg-card shadow-elevated p-7 lg:p-8">
            <div className="hidden lg:flex items-center justify-between mb-5">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">
                {mode === "signin" ? t.eyebrowIn : t.eyebrowUp}
              </div>
              <LangSwitch lang={lang} onChange={setLang} />
            </div>
            <div className="lg:hidden text-[11px] font-mono uppercase tracking-[0.18em] text-primary">
              {mode === "signin" ? t.eyebrowIn : t.eyebrowUp}
            </div>

            <h1 className="mt-1 font-display font-bold text-[26px] leading-tight tracking-tight">
              {mode === "signin" ? t.titleIn : t.titleUp}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.subtitle}</p>

            <form onSubmit={handle} className="mt-6 space-y-3.5">
              {mode === "signup" && (
                <Field label={t.name}>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input"
                    placeholder={t.namePh}
                  />
                </Field>
              )}
              <Field label={t.email}>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder={t.emailPh}
                />
              </Field>
              <Field label={t.password}>
                <input
                  required
                  type="password"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  placeholder={t.passwordPh}
                />
              </Field>

              <button
                type="submit"
                disabled={busy}
                className="w-full mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-gradient px-4 py-3 text-sm font-semibold text-primary-foreground shadow-glow-primary disabled:opacity-60 hover:opacity-95 transition"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                {mode === "signin" ? t.signIn : t.signUp}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-5 text-center text-sm text-muted-foreground">
              {mode === "signin" ? t.newHere : t.haveAccount}{" "}
              <button
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="text-primary font-semibold hover:underline"
              >
                {mode === "signin" ? t.switchToUp : t.switchToIn}
              </button>
            </div>

            <div className="mt-6 pt-5 border-t border-border/60 flex items-center justify-center gap-4 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                {t.secure}
              </span>
              <span className="opacity-40">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Stethoscope className="h-3.5 w-3.5 text-primary" />
                {t.hipaa}
              </span>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          background: var(--input);
          border: 1px solid var(--border);
          padding: 0.7rem 0.9rem;
          font-size: 0.9rem;
          color: var(--foreground);
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .input:focus { border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in oklab, var(--primary) 18%, transparent); }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-1.5">
        {label}
      </span>
      {children}
    </label>
  );
}

function Feature({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <li className="flex items-center gap-3 text-sm">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-foreground/15 backdrop-blur">
        {icon}
      </span>
      {text}
    </li>
  );
}

function LangSwitch({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  const opts: Lang[] = ["en", "hi", "te"];
  return (
    <div className="inline-flex items-center rounded-full border border-border bg-card p-0.5 text-[11px] font-semibold">
      {opts.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className={`px-2.5 py-1 rounded-full transition ${
            lang === o ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {T[o].label}
        </button>
      ))}
    </div>
  );
}
