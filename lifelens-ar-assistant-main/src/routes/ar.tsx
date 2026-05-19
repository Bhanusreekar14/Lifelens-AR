import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Mic, Pause, Play, Volume2, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { modules, type Module } from "@/lib/modules";

type Search = { module?: Module["id"] };

export const Route = createFileRoute("/ar")({
  component: ARView,
  validateSearch: (s: Record<string, unknown>): Search => ({
    module: typeof s.module === "string" ? (s.module as Module["id"]) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "AR Camera Guidance · LifeLens AR" },
      { name: "description", content: "Live AR overlays guiding CPR compressions, hand placement and emergency response." },
    ],
  }),
});

const langs = [
  { code: "en", label: "EN" },
  { code: "hi", label: "HI" },
  { code: "te", label: "TE" },
] as const;
type Lang = (typeof langs)[number]["code"];

const voicePhrases: Record<Lang, Record<string, string>> = {
  en: { start: "Place your hands here and begin compressions.", next: "Next step." },
  hi: { start: "अपने हाथ यहाँ रखें और संपीड़न शुरू करें।", next: "अगला चरण।" },
  te: { start: "మీ చేతులను ఇక్కడ ఉంచి కంప్రెషన్‌లను ప్రారంభించండి.", next: "తదుపరి దశ." },
};

function ARView() {
  const { module: moduleId } = Route.useSearch();
  const initial = modules.find((m) => m.id === moduleId) ?? modules[0];
  const [active, setActive] = useState<Module>(initial);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [lang, setLang] = useState<Lang>("en");
  const [bpm] = useState(110);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [camErr, setCamErr] = useState<string | null>(null);

  // Camera
  useEffect(() => {
    let stream: MediaStream | null = null;
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch (e) {
        setCamErr(e instanceof Error ? e.message : "Camera unavailable");
      }
    })();
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, []);

  // Voice
  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "hi" ? "hi-IN" : lang === "te" ? "te-IN" : "en-US";
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  };

  useEffect(() => {
    const s = active.steps[step];
    if (s) speak(`${s.title}. ${s.detail}`);
    return () => window.speechSynthesis?.cancel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, active.id, lang]);

  const next = () => setStep((s) => Math.min(active.steps.length - 1, s + 1));
  const prev = () => setStep((s) => Math.max(0, s - 1));

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      {/* Camera feed */}
      <video
        ref={videoRef}
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />

      {camErr && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-center px-6">
          <div className="text-emergency text-sm font-mono uppercase tracking-widest mb-2">Camera blocked</div>
          <p className="text-foreground/80 text-sm max-w-xs">{camErr}. AR demo will run without live feed.</p>
          <div className="absolute inset-0 -z-10 bg-grid opacity-30" />
        </div>
      )}

      {/* Scanline */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-x-0 h-px bg-primary/60 shadow-[0_0_20px_4px_oklch(0.78_0.16_200/60%)] animate-scanline" />
      </div>

      {/* Corner brackets HUD */}
      <CornerBrackets />

      {/* CPR hand placement overlay (only for CPR) */}
      {active.id === "cpr" && step >= 2 && <CprOverlay bpm={bpm} />}
      {active.id === "choking" && step >= 1 && <ChokingOverlay />}
      {active.id !== "cpr" && active.id !== "choking" && <GenericTargetOverlay color={active.color} />}

      {/* Top bar */}
      <div className="absolute top-0 inset-x-0 z-20 p-4 pt-[max(env(safe-area-inset-top),1rem)]">
        <div className="glass rounded-2xl flex items-center justify-between px-3 py-2.5">
          <Link to="/emergency" className="flex h-8 w-8 items-center justify-center rounded-lg bg-background/40">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="text-center leading-tight">
            <div className="text-[10px] font-mono uppercase tracking-widest text-primary">AR · LIVE</div>
            <div className="text-sm font-display font-semibold">{active.name}</div>
          </div>
          <div className="flex gap-1">
            {langs.map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  setLang(l.code);
                  speak(voicePhrases[l.code].start);
                }}
                className={`h-8 w-8 rounded-lg text-[10px] font-mono font-bold ${
                  lang === l.code ? "bg-primary text-primary-foreground" : "bg-background/40 text-foreground/80"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Module switcher */}
        <div className="mt-2 flex gap-1.5 overflow-x-auto no-scrollbar">
          {modules.map((m) => (
            <button
              key={m.id}
              onClick={() => { setActive(m); setStep(0); }}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap border ${
                active.id === m.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background/40 text-foreground/85 border-border backdrop-blur"
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom guidance card */}
      <div className="absolute bottom-0 inset-x-0 z-20 p-4 pb-[max(env(safe-area-inset-bottom),1rem)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${active.id}-${step}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass rounded-2xl p-4 border border-primary/30 shadow-glow-primary"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/20 text-primary font-display font-bold text-xs">
                {step + 1}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                Step {step + 1} of {active.steps.length}
              </div>
              <button
                onClick={() => speak(`${active.steps[step].title}. ${active.steps[step].detail}`)}
                className="ml-auto flex h-7 w-7 items-center justify-center rounded-md bg-background/40"
              >
                <Volume2 className="h-3.5 w-3.5 text-primary" />
              </button>
            </div>
            <div className="font-display font-bold text-base">{active.steps[step].title}</div>
            <p className="text-sm text-foreground/85 mt-1 leading-relaxed">{active.steps[step].detail}</p>

            {/* Progress */}
            <div className="mt-3 flex gap-1">
              {active.steps.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    i <= step ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={prev}
                disabled={step === 0}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/40 disabled:opacity-30"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setPlaying(!playing)}
                className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-primary-gradient text-primary-foreground font-semibold text-sm shadow-glow-primary"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {playing ? "Pause" : "Resume"} guidance
              </button>
              <button
                onClick={next}
                disabled={step >= active.steps.length - 1}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/40 disabled:opacity-30"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <Link
        to="/"
        className="absolute top-[max(env(safe-area-inset-top),1rem)] right-4 z-30 hidden"
      >
        <X className="h-5 w-5" />
      </Link>

      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{scrollbar-width:none}`}</style>
    </div>
  );
}

function CornerBrackets() {
  const C = ({ className }: { className: string }) => (
    <div className={`absolute h-8 w-8 border-primary ${className}`} />
  );
  return (
    <div className="absolute inset-6 pointer-events-none">
      <C className="top-0 left-0 border-t-2 border-l-2 rounded-tl-lg" />
      <C className="top-0 right-0 border-t-2 border-r-2 rounded-tr-lg" />
      <C className="bottom-0 left-0 border-b-2 border-l-2 rounded-bl-lg" />
      <C className="bottom-0 right-0 border-b-2 border-r-2 rounded-br-lg" />
      <div className="absolute top-2 right-2 flex items-center gap-1.5 text-[10px] font-mono text-primary uppercase tracking-widest">
        <span className="h-1.5 w-1.5 rounded-full bg-emergency animate-pulse" />
        REC · TRACKING
      </div>
    </div>
  );
}

function CprOverlay({ bpm }: { bpm: number }) {
  const period = 60 / bpm;
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="relative">
        {/* Pulse rings */}
        <div className="absolute inset-0 rounded-full border-2 border-emergency animate-pulse-ring" />
        <div
          className="absolute inset-0 rounded-full border-2 border-emergency animate-pulse-ring"
          style={{ animationDelay: "0.5s" }}
        />
        {/* Hand placement target */}
        <motion.div
          animate={{ scale: [1, 0.92, 1] }}
          transition={{ duration: period, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-44 w-44 rounded-full border-[3px] border-emergency bg-emergency/10 backdrop-blur-sm flex items-center justify-center"
        >
          <div className="text-center">
            <div className="text-[10px] font-mono uppercase tracking-widest text-emergency">Hand placement</div>
            <div className="font-display font-bold text-3xl text-emergency-foreground text-glow-emergency mt-1">{bpm}</div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-emergency-foreground/80">BPM · PUSH</div>
          </div>
        </motion.div>
        {/* Crosshair */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-1 w-32 bg-emergency/40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-32 bg-emergency/40" />
      </div>
    </div>
  );
}

function ChokingOverlay() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="relative h-48 w-32 rounded-[60%] border-2 border-warning bg-warning/10 backdrop-blur-sm">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-warning text-warning-foreground text-[10px] font-mono uppercase tracking-wider font-bold">
          Torso target
        </div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-12 w-12 rounded-full border-2 border-warning animate-pulse-ring" />
      </div>
    </div>
  );
}

function GenericTargetOverlay({ color }: { color: Module["color"] }) {
  const ring = color === "emergency" ? "border-emergency" :
               color === "warning" ? "border-warning" :
               color === "success" ? "border-success" : "border-primary";
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className={`h-40 w-40 rounded-full border-2 ${ring} animate-pulse-ring opacity-70`} />
    </div>
  );
}
