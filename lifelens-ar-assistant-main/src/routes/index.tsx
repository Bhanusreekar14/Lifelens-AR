import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Bot,
  Brain,
  Camera,
  ChevronRight,
  CircleDot,
  Droplet,
  Flame,
  Globe2,
  Heart,
  MapPin,
  Mic,
  Phone,
  PlayCircle,
  Quote,
  ShieldCheck,
  Siren,
  Sparkles,
  Stethoscope,
  Video,
  Waves,
  Wifi,
  WifiOff,
  Zap,
  Apple,
  Star,
} from "lucide-react";
import { Navbar, FloatingSOS } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import heroImg from "@/assets/hero-ar.jpg";
import arImg from "@/assets/ar-showcase.jpg";
import telehealthImg from "@/assets/telehealth.jpg";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "LifeLens AR — AI + AR Emergency Healthcare Assistant" },
      {
        name: "description",
        content:
          "Real-time AR emergency guidance, AI-powered first aid assistance, multilingual voice support, telehealth, and nearby hospitals — built to save lives before the ambulance arrives.",
      },
      { property: "og:title", content: "LifeLens AR — AI + AR Emergency Healthcare" },
      {
        property: "og:description",
        content:
          "Augmented reality emergency healthcare assistant with AI guidance, multilingual voice, telehealth, and live hospital connectivity.",
      },
    ],
  }),
});

function Landing() {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-30" />
      <div className="pointer-events-none fixed inset-0 bg-hero opacity-60" />
      <Navbar />
      <FloatingSOS />

      <main className="relative pt-16">
        <Hero />
        <QuickAccess />
        <ARShowcase />
        <VoiceAssistant />
        <AIAssistant />
        <Telehealth />
        <Hospitals />
        <HowItWorks />
        <Impact />
        <MobileShowcase />
        <AnalyticsDashboard />
        <Testimonials />
        <DownloadCTA />
      </main>

      <Footer />
    </div>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 pt-14 pb-20 lg:pt-24 lg:pb-32 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-primary">
            <Sparkles className="h-3 w-3" /> AR · AI · Telehealth · Multilingual
          </div>
          <h1 className="mt-5 font-display font-bold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            Real-Time <span className="text-primary text-glow-primary">AR Emergency</span> Healthcare Assistance
          </h1>
          <p className="mt-5 text-base lg:text-lg text-muted-foreground max-w-xl leading-relaxed">
            AI-powered augmented reality guidance that helps anyone save lives during emergencies — before medical professionals arrive.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/ar"
              className="group inline-flex items-center gap-2 rounded-full bg-emergency-gradient px-6 py-3.5 text-sm font-bold text-emergency-foreground shadow-glow-emergency"
            >
              <Siren className="h-4 w-4" />
              Start Emergency Assistance
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#ar"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-semibold hover:border-primary/50"
            >
              <PlayCircle className="h-4 w-4 text-primary" />
              Watch Live Demo
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[
              { v: "12K+", l: "Sessions" },
              { v: "3", l: "Languages" },
              { v: "500+", l: "Villages" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl glass p-3 text-center">
                <div className="font-display font-bold text-xl text-primary">{s.v}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-6 bg-primary/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-10 -right-6 h-40 w-40 bg-emergency/20 blur-3xl rounded-full" />
          <div className="relative rounded-3xl overflow-hidden border border-border shadow-elevated">
            <img
              src={heroImg}
              alt="AR CPR guidance on a smartphone with floating medical AI cards"
              width={1280}
              height={1024}
              className="w-full h-auto"
            />
          </div>

          {/* Floating cards */}
          <motion.div
            className="absolute -left-4 top-12 hidden sm:flex items-center gap-2 rounded-2xl glass px-3.5 py-2.5 shadow-elevated"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Heart className="h-4 w-4 text-emergency animate-heartbeat" fill="currentColor" />
            <div className="leading-tight">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">BPM</div>
              <div className="font-display font-bold text-sm">110 · CPR</div>
            </div>
          </motion.div>

          <motion.div
            className="absolute -right-3 bottom-16 hidden sm:flex items-center gap-2 rounded-2xl glass px-3.5 py-2.5 shadow-elevated"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <Brain className="h-4 w-4 text-primary" />
            <div className="leading-tight">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">AI Guide</div>
              <div className="font-display font-bold text-sm">Compress now</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- QUICK ACCESS ---------------- */
const emergencies = [
  { id: "cpr", label: "CPR", desc: "Cardiac arrest", icon: Heart, color: "emergency" },
  { id: "choking", label: "Choking", desc: "Airway obstruction", icon: Activity, color: "warning" },
  { id: "burns", label: "Burns", desc: "Thermal · Chemical", icon: Flame, color: "warning" },
  { id: "fracture", label: "Fracture", desc: "Bone support", icon: ShieldCheck, color: "primary" },
  { id: "bleeding", label: "Bleeding", desc: "Severe wound", icon: Droplet, color: "emergency" },
  { id: "response", label: "SOS", desc: "General response", icon: Siren, color: "emergency" },
] as const;

function QuickAccess() {
  return (
    <section id="emergency" className="relative py-20">
      <SectionHeader
        kicker="Emergency Quick Access"
        title="One tap. Life-saving guidance."
        subtitle="Pick an emergency and we instantly launch the AR camera with step-by-step instructions and voice guidance."
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8 mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {emergencies.map((e, i) => {
          const Icon = e.icon;
          const toneBg =
            e.color === "emergency"
              ? "bg-emergency/15 text-emergency"
              : e.color === "warning"
                ? "bg-warning/15 text-warning"
                : "bg-primary/15 text-primary";
          return (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to="/ar"
                className="group relative block rounded-3xl border border-border bg-card-gradient p-5 hover:border-primary/40 transition-all overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 h-28 w-28 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`relative inline-flex h-12 w-12 items-center justify-center rounded-2xl ${toneBg} mb-4`}>
                  <Icon className="h-6 w-6" strokeWidth={2.2} />
                </div>
                <div className="font-display font-semibold text-base">{e.label}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{e.desc}</div>
                <ChevronRight className="absolute bottom-4 right-4 h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- AR SHOWCASE ---------------- */
function ARShowcase() {
  const features = [
    { icon: Camera, title: "Real-time AR overlay", desc: "Camera-aware guidance pinned to the body in real space." },
    { icon: Activity, title: "CPR rhythm tracking", desc: "Pulsing target at 100–120 BPM with motion correction." },
    { icon: Waves, title: "Body & hand tracking", desc: "Identifies chest, mouth, and limbs for precise placement." },
    { icon: Zap, title: "Adaptive instructions", desc: "Visuals update as the scene and victim posture change." },
  ];
  return (
    <section id="ar" className="relative py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="relative rounded-3xl overflow-hidden border border-border shadow-elevated">
            <img
              src={arImg}
              alt="AR body tracking with CPR hand placement"
              loading="lazy"
              width={1280}
              height={960}
              className="w-full h-auto"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-emergency/90 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-emergency-foreground">
              <CircleDot className="h-3 w-3 animate-pulse" /> Live AR
            </div>
          </div>
        </motion.div>

        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-primary">Augmented Reality</div>
          <h2 className="mt-2 font-display font-bold text-3xl lg:text-5xl tracking-tight leading-[1.05]">
            AR that <span className="text-primary text-glow-primary">guides you</span> step-by-step.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg">
            We turn your phone camera into a clinical co-pilot — overlaying the exact hand position, rhythm, and reassurance that a paramedic would.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl glass p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary mb-2.5">
                  <f.icon className="h-4.5 w-4.5" />
                </div>
                <div className="font-semibold text-sm">{f.title}</div>
                <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- VOICE ---------------- */
function VoiceAssistant() {
  const phrases = [
    { lang: "EN", text: "Place your hands on the center of the chest." },
    { lang: "हि", text: "छाती के बीचों-बीच अपने हाथ रखें।" },
    { lang: "తె", text: "ఛాతీ మధ్యలో మీ చేతులను ఉంచండి." },
  ];
  return (
    <section id="voice" className="relative py-20">
      <SectionHeader
        kicker="Multilingual Voice"
        title="Hands-free voice guidance in your language."
        subtitle="Spoken, paced instructions in English, Hindi and Telugu — so anyone, anywhere can act."
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8 mt-12 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
        <div className="relative rounded-3xl glass p-6 lg:p-8 overflow-hidden">
          <div className="absolute -top-10 -left-10 h-40 w-40 bg-primary/20 blur-3xl rounded-full" />
          <div className="relative flex items-center gap-4">
            <div className="relative">
              <span className="absolute inset-0 rounded-full bg-primary/40 animate-pulse-ring" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary-gradient">
                <Mic className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Voice Engine</div>
              <div className="font-display font-bold text-lg">LifeLens Voice · Live</div>
            </div>
          </div>

          <div className="relative mt-6 flex items-end gap-1 h-20">
            {Array.from({ length: 40 }).map((_, i) => (
              <motion.span
                key={i}
                className="flex-1 rounded-full bg-primary/60"
                animate={{ height: [`${20 + (i % 7) * 8}%`, `${60 + (i % 5) * 7}%`, `${20 + (i % 7) * 8}%`] }}
                transition={{ duration: 1.2 + (i % 5) * 0.1, repeat: Infinity, delay: i * 0.04 }}
              />
            ))}
          </div>

          <div className="relative mt-6 space-y-2.5">
            {phrases.map((p) => (
              <div key={p.lang} className="flex items-center gap-3 rounded-xl bg-card/60 border border-border/60 px-3 py-2.5">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-primary/15 text-primary">{p.lang}</span>
                <span className="text-sm">{p.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          {[
            { icon: Globe2, t: "English · हिन्दी · తెలుగు", d: "Native-quality voice playback for diverse users." },
            { icon: Mic, t: "Voice-first commands", d: "Tell LifeLens what's happening — no typing." },
            { icon: WifiOff, t: "Works offline", d: "Critical CPR and choking guidance without data." },
          ].map((f) => (
            <div key={f.t} className="flex items-start gap-4 rounded-2xl glass p-5 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary shrink-0">
                <f.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">{f.t}</div>
                <div className="text-sm text-muted-foreground mt-1">{f.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- AI CHAT ---------------- */
function AIAssistant() {
  return (
    <section id="ai" className="relative py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-primary">AI Healthcare Assistant</div>
          <h2 className="mt-2 font-display font-bold text-3xl lg:text-5xl tracking-tight leading-[1.05]">
            An <span className="text-primary text-glow-primary">AI co-pilot</span> for every emergency.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg">
            Describe the situation, snap a photo, or just panic — our AI calmly walks you through the next safest step.
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            {[
              { t: "Triage guidance", d: "Suggests CPR, recovery position, or wait-for-help paths." },
              { t: "Vitals reasoning", d: "Interprets pulse, breathing, and consciousness inputs." },
              { t: "Safety first", d: "Flags risks like spinal injury or chemical burns." },
              { t: "Multilingual chat", d: "Reply in any language — get an instant answer." },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl glass p-4">
                <div className="font-semibold text-sm">{c.t}</div>
                <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{c.d}</div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl glass p-5 lg:p-6 shadow-elevated"
        >
          <div className="absolute -top-10 -right-10 h-40 w-40 bg-primary/30 blur-3xl rounded-full" />
          <div className="relative flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-gradient">
                <Bot className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <div className="font-display font-semibold text-sm">LifeLens AI</div>
                <div className="text-[10px] text-success font-mono uppercase tracking-widest flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" /> Online
                </div>
              </div>
            </div>
            <Sparkles className="h-4 w-4 text-primary" />
          </div>

          <div className="relative space-y-3 max-h-[360px] overflow-hidden">
            <ChatBubble role="user">My uncle is unconscious and not breathing.</ChatBubble>
            <ChatBubble role="ai">
              Stay calm. Check the airway — tilt the head back, lift the chin. I'm calling emergency services now and opening AR CPR guidance.
            </ChatBubble>
            <ChatBubble role="user">He's still not breathing.</ChatBubble>
            <ChatBubble role="ai">
              Begin chest compressions immediately. Place the heel of your palm at the center of the chest. Push hard and fast — I'll guide the rhythm at 110 BPM.
            </ChatBubble>
            <div className="flex items-center gap-1 px-2">
              <motion.span className="h-1.5 w-1.5 rounded-full bg-primary" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity }} />
              <motion.span className="h-1.5 w-1.5 rounded-full bg-primary" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} />
              <motion.span className="h-1.5 w-1.5 rounded-full bg-primary" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} />
              <span className="text-[10px] text-muted-foreground ml-1.5">AI is typing…</span>
            </div>
          </div>

          <Link
            to="/assistant"
            className="relative mt-4 flex items-center justify-between gap-2 rounded-2xl bg-primary-gradient px-4 py-3 text-sm font-semibold text-primary-foreground"
          >
            Open AI Assistant
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ChatBubble({ role, children }: { role: "user" | "ai"; children: React.ReactNode }) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "bg-primary text-primary-foreground rounded-br-sm"
            : "bg-card/80 border border-border/60 rounded-bl-sm"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* ---------------- TELEHEALTH ---------------- */
function Telehealth() {
  return (
    <section id="telehealth" className="relative py-20">
      <SectionHeader
        kicker="Telehealth"
        title="Connect with emergency doctors instantly."
        subtitle="One-tap video & audio consultations bring expert care to wherever the emergency happens."
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8 mt-12 grid lg:grid-cols-2 gap-10 items-center">
        <div className="relative rounded-3xl overflow-hidden border border-border shadow-elevated">
          <img
            src={telehealthImg}
            alt="Doctor on video consultation with vitals overlay"
            loading="lazy"
            width={1024}
            height={1024}
            className="w-full h-auto"
          />
          <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-emergency/90 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-emergency-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-emergency-foreground animate-pulse" /> Live · Dr. Mehta
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-3">
            <button className="h-11 w-11 rounded-full bg-card/80 backdrop-blur flex items-center justify-center border border-border">
              <Mic className="h-4 w-4" />
            </button>
            <button className="h-11 w-11 rounded-full bg-card/80 backdrop-blur flex items-center justify-center border border-border">
              <Video className="h-4 w-4" />
            </button>
            <button className="h-11 px-5 rounded-full bg-emergency-gradient text-emergency-foreground text-xs font-bold flex items-center gap-2">
              <Phone className="h-4 w-4" /> End call
            </button>
          </div>
        </div>

        <div className="grid gap-3">
          {[
            { i: Video, t: "Live video consultations", d: "Sub-30s connect time with on-call emergency doctors." },
            { i: Phone, t: "Audio-only emergency calls", d: "Works on weak signal — voice-first triage." },
            { i: Stethoscope, t: "AI-assisted vitals review", d: "AI summarizes pulse, breathing & history live for the doctor." },
            { i: Globe2, t: "Rural & remote support", d: "Bringing tertiary expertise to villages and accident scenes." },
          ].map((f) => (
            <div key={f.t} className="flex items-start gap-4 rounded-2xl glass p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary shrink-0">
                <f.i className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">{f.t}</div>
                <div className="text-sm text-muted-foreground mt-1">{f.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- HOSPITALS ---------------- */
function Hospitals() {
  const hospitals = [
    { n: "Apollo Trauma Centre", d: "1.2 km", s: "ICU 4 beds", c: "emergency" },
    { n: "KIMS Emergency", d: "2.8 km", s: "ICU 7 beds", c: "success" },
    { n: "Yashoda Hospital", d: "4.6 km", s: "ICU 2 beds", c: "warning" },
  ];
  return (
    <section id="hospitals" className="relative py-20">
      <SectionHeader
        kicker="Nearby Hospitals"
        title="Live map of trauma centers & ICU beds."
        subtitle="Real-time emergency status, ambulance ETA, and turn-by-turn navigation."
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8 mt-12 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-stretch">
        <div className="relative rounded-3xl overflow-hidden border border-border bg-card-gradient min-h-[420px]">
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 30%, oklch(0.78 0.16 200 / 25%) 0, transparent 40%), radial-gradient(circle at 70% 60%, oklch(0.66 0.25 25 / 25%) 0, transparent 35%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.78 0.16 200 / 30%) 1px, transparent 1px), linear-gradient(90deg, oklch(0.78 0.16 200 / 30%) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          {/* Roads */}
          <svg viewBox="0 0 600 420" className="absolute inset-0 w-full h-full">
            <path d="M0,210 Q150,180 300,220 T600,200" stroke="oklch(0.78 0.16 200 / 40%)" strokeWidth="2" fill="none" />
            <path d="M120,0 Q140,200 200,420" stroke="oklch(0.78 0.16 200 / 30%)" strokeWidth="2" fill="none" />
            <path d="M450,0 Q420,200 480,420" stroke="oklch(0.78 0.16 200 / 30%)" strokeWidth="2" fill="none" />
          </svg>
          {/* Pins */}
          {[
            { x: 25, y: 35, c: "emergency" },
            { x: 60, y: 55, c: "success" },
            { x: 78, y: 30, c: "warning" },
          ].map((p, i) => (
            <div
              key={i}
              className="absolute"
              style={{ left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%,-50%)" }}
            >
              <span
                className={`absolute inset-0 rounded-full animate-pulse-ring ${
                  p.c === "emergency" ? "bg-emergency" : p.c === "success" ? "bg-success" : "bg-warning"
                }`}
              />
              <div
                className={`relative h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  p.c === "emergency"
                    ? "bg-emergency text-emergency-foreground"
                    : p.c === "success"
                      ? "bg-success text-success-foreground"
                      : "bg-warning text-warning-foreground"
                }`}
              >
                <MapPin className="h-4 w-4" />
              </div>
            </div>
          ))}
          {/* You */}
          <div className="absolute" style={{ left: "45%", top: "50%", transform: "translate(-50%,-50%)" }}>
            <span className="absolute inset-0 rounded-full bg-primary animate-pulse-ring" />
            <div className="relative h-5 w-5 rounded-full bg-primary border-2 border-background" />
          </div>
          <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card/80 backdrop-blur border border-border px-3 py-1.5 text-[11px] font-mono uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" /> Live location
          </div>
        </div>

        <div className="grid gap-3">
          {hospitals.map((h) => (
            <div key={h.n} className="rounded-2xl glass p-5 flex items-center justify-between gap-3">
              <div>
                <div className="font-display font-semibold">{h.n}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{h.d} away · {h.s}</div>
                <div
                  className={`mt-2 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest ${
                    h.c === "emergency" ? "text-emergency" : h.c === "success" ? "text-success" : "text-warning"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full animate-pulse ${
                      h.c === "emergency" ? "bg-emergency" : h.c === "success" ? "bg-success" : "bg-warning"
                    }`}
                  />
                  {h.c === "emergency" ? "Critical load" : h.c === "success" ? "Available" : "Limited"}
                </div>
              </div>
              <Link
                to="/hospitals"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-gradient text-primary-foreground"
                aria-label="Navigate"
              >
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- HOW IT WORKS ---------------- */
function HowItWorks() {
  const steps = [
    { t: "Select emergency type", i: Siren },
    { t: "AR camera opens", i: Camera },
    { t: "Medical guidance appears", i: Activity },
    { t: "Voice assistant guides you", i: Mic },
    { t: "AI provides instructions", i: Bot },
    { t: "Nearby hospitals appear", i: MapPin },
    { t: "Doctor telehealth begins", i: Stethoscope },
  ];
  return (
    <section id="how" className="relative py-20">
      <SectionHeader
        kicker="How It Works"
        title="From panic to plan in seconds."
        subtitle="A seamless emergency workflow from the first tap until paramedics arrive."
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8 mt-12 relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden lg:block" />
        <div className="space-y-6">
          {steps.map((s, i) => {
            const Icon = s.i;
            const right = i % 2 === 1;
            return (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative lg:grid lg:grid-cols-2 gap-8 items-center ${right ? "" : ""}`}
              >
                <div className={`${right ? "lg:order-2 lg:pl-12" : "lg:pr-12 lg:text-right"}`}>
                  <div className="inline-flex items-center gap-3 rounded-2xl glass p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-gradient text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Step {i + 1}</div>
                      <div className="font-display font-semibold">{s.t}</div>
                    </div>
                  </div>
                </div>
                <div className="hidden lg:flex justify-center">
                  <div className="relative">
                    <span className="absolute inset-0 rounded-full bg-primary/40 animate-pulse-ring" />
                    <div className="relative h-4 w-4 rounded-full bg-primary border-2 border-background" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- IMPACT ---------------- */
function Impact() {
  return (
    <section id="impact" className="relative py-20">
      <SectionHeader
        kicker="Healthcare Impact"
        title="Emergency healthcare support for everyone."
        subtitle="Reaching beyond city hospitals into the homes and villages where seconds decide outcomes."
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8 mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { t: "Rural reach", d: "500+ underserved villages onboarded across India.", i: Globe2 },
          { t: "Non-medical users", d: "Designed for bystanders — no training required.", i: ShieldCheck },
          { t: "Multilingual access", d: "EN / HI / TE today. 8 more launching soon.", i: Mic },
          { t: "Faster response", d: "Cuts decision time by an average of 47%.", i: Zap },
        ].map((c, i) => (
          <motion.div
            key={c.t}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-3xl glass p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary mb-4">
              <c.i className="h-5 w-5" />
            </div>
            <div className="font-display font-bold text-lg">{c.t}</div>
            <div className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{c.d}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- MOBILE SHOWCASE ---------------- */
function MobileShowcase() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-primary">Mobile App</div>
          <h2 className="mt-2 font-display font-bold text-3xl lg:text-5xl tracking-tight leading-[1.05]">
            Emergency care in your <span className="text-primary text-glow-primary">pocket</span>.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg">
            Built mobile-first with offline emergency mode — because the worst emergencies happen when signal is weakest.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              { i: Camera, t: "Mobile AR emergency support" },
              { i: Bot, t: "AI healthcare assistant" },
              { i: ShieldCheck, t: "Family alerts & SOS sharing" },
              { i: WifiOff, t: "Offline emergency mode" },
            ].map((f) => (
              <li key={f.t} className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <f.i className="h-4.5 w-4.5" />
                </div>
                <span className="text-sm font-medium">{f.t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#" className="inline-flex items-center gap-2.5 rounded-2xl bg-foreground text-background px-5 py-3">
              <Apple className="h-5 w-5" />
              <div className="text-left leading-tight">
                <div className="text-[10px] uppercase tracking-widest opacity-70">Download on</div>
                <div className="font-semibold text-sm">App Store</div>
              </div>
            </a>
            <a href="#" className="inline-flex items-center gap-2.5 rounded-2xl bg-foreground text-background px-5 py-3">
              <PlayCircle className="h-5 w-5" />
              <div className="text-left leading-tight">
                <div className="text-[10px] uppercase tracking-widest opacity-70">Get it on</div>
                <div className="font-semibold text-sm">Google Play</div>
              </div>
            </a>
            <div className="h-16 w-16 rounded-xl bg-foreground p-2 grid grid-cols-6 gap-px">
              {Array.from({ length: 36 }).map((_, i) => (
                <span
                  key={i}
                  className={`rounded-[1px] ${Math.random() > 0.5 ? "bg-background" : ""}`}
                  style={{ backgroundColor: ((i * 7) % 5) > 2 ? "var(--background)" : "transparent" }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-10 bg-primary/15 blur-3xl rounded-full" />
          <div className="relative mx-auto w-[280px] aspect-[9/19] rounded-[3rem] border-[10px] border-foreground/90 bg-card overflow-hidden shadow-elevated">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-foreground/90 rounded-b-2xl z-10" />
            <img src={heroImg} alt="LifeLens AR app" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-x-3 bottom-3 rounded-2xl glass p-3">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-emergency animate-heartbeat" fill="currentColor" />
                <span className="text-xs font-semibold">CPR · 110 BPM</span>
                <span className="ml-auto text-[10px] font-mono text-muted-foreground">LIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- ANALYTICS ---------------- */
function AnalyticsDashboard() {
  const stats = [
    { v: "12,000+", l: "Emergency sessions" },
    { v: "3", l: "Supported languages" },
    { v: "10+", l: "Emergency modules" },
    { v: "500+", l: "Villages reached" },
  ];
  return (
    <section className="relative py-20">
      <SectionHeader
        kicker="Analytics"
        title="Real impact, measured live."
        subtitle="Every life-saving interaction adds to our open emergency dataset."
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8 mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-3xl bg-card-gradient border border-border p-6 relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 h-32 w-32 bg-primary/15 blur-3xl rounded-full" />
            <div className="relative font-display font-bold text-3xl lg:text-4xl text-primary text-glow-primary">{s.v}</div>
            <div className="relative text-xs uppercase tracking-widest text-muted-foreground mt-2 font-mono">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
function Testimonials() {
  const items = [
    { q: "LifeLens AR helped me perform CPR on my father while waiting for the ambulance. It saved his life.", n: "Priya · Hyderabad" },
    { q: "The multilingual voice guidance made it possible for my grandmother to help during a choking incident.", n: "Rahul · Pune" },
    { q: "Seeing the hand placement directly on the body through AR removed all my hesitation.", n: "Dr. Anita · Bengaluru" },
  ];
  return (
    <section className="relative py-20">
      <SectionHeader
        kicker="Testimonials"
        title="Stories from people who acted in time."
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8 mt-12 grid md:grid-cols-3 gap-5">
        {items.map((t, i) => (
          <motion.div
            key={t.n}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="rounded-3xl glass p-6 flex flex-col"
          >
            <Quote className="h-5 w-5 text-primary mb-3" />
            <p className="text-sm leading-relaxed">"{t.q}"</p>
            <div className="mt-5 flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-primary-gradient" />
              <div>
                <div className="text-sm font-semibold">{t.n}</div>
                <div className="flex gap-0.5 mt-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-3 w-3 fill-warning text-warning" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- DOWNLOAD CTA ---------------- */
function DownloadCTA() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card-gradient p-10 lg:p-16 text-center">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-64 w-64 bg-primary/30 blur-3xl rounded-full" />
          <div className="absolute -bottom-20 right-10 h-48 w-48 bg-emergency/20 blur-3xl rounded-full" />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-primary">
              <Sparkles className="h-3 w-3" /> Available everywhere
            </div>
            <h2 className="mt-5 font-display font-bold text-3xl lg:text-5xl tracking-tight max-w-3xl mx-auto leading-[1.05]">
              Carry emergency healthcare assistance in your{" "}
              <span className="text-primary text-glow-primary">pocket</span>.
            </h2>
            <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
              Download LifeLens AR today and turn every smartphone into a life-saving device.
            </p>
            <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
              <a href="#" className="inline-flex items-center gap-2.5 rounded-2xl bg-foreground text-background px-6 py-3.5">
                <Apple className="h-5 w-5" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-widest opacity-70">Download on</div>
                  <div className="font-semibold text-sm">App Store</div>
                </div>
              </a>
              <a href="#" className="inline-flex items-center gap-2.5 rounded-2xl bg-foreground text-background px-6 py-3.5">
                <PlayCircle className="h-5 w-5" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-widest opacity-70">Get it on</div>
                  <div className="font-semibold text-sm">Google Play</div>
                </div>
              </a>
              <Link
                to="/ar"
                className="inline-flex items-center gap-2 rounded-2xl bg-emergency-gradient px-6 py-3.5 text-sm font-bold text-emergency-foreground shadow-glow-emergency"
              >
                <Siren className="h-4 w-4" /> Try it now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- helpers ---------------- */
function SectionHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-7xl px-5 lg:px-8 text-center">
      <div className="text-[11px] font-mono uppercase tracking-widest text-primary">{kicker}</div>
      <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl tracking-tight max-w-3xl mx-auto leading-[1.05]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
