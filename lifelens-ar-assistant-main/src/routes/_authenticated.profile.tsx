import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/profile")({
  component: ProfilePage,
  head: () => ({ meta: [{ title: "Medical profile — LifeLens AR" }] }),
});

type Profile = {
  full_name: string | null;
  blood_group: string | null;
  allergies: string | null;
  medical_conditions: string | null;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
};

function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<Profile>({
    full_name: "",
    blood_group: "",
    allergies: "",
    medical_conditions: "",
    emergency_contact_name: "",
    emergency_contact_phone: "",
  });
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user!.id)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  useEffect(() => {
    if (data) {
      setForm({
        full_name: data.full_name ?? "",
        blood_group: data.blood_group ?? "",
        allergies: data.allergies ?? "",
        medical_conditions: data.medical_conditions ?? "",
        emergency_contact_name: data.emergency_contact_name ?? "",
        emergency_contact_phone: data.emergency_contact_phone ?? "",
      });
    }
  }, [data]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").update(form).eq("id", user.id);
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success("Medical profile saved");
  };

  return (
    <div className="min-h-screen bg-background bg-hero">
      <header className="sticky top-0 z-30 glass border-b border-border">
        <div className="mx-auto max-w-3xl px-5 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate({ to: "/sessions" })}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Sessions
          </button>
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10">
        <div className="text-[11px] font-mono uppercase tracking-widest text-primary">Your medical card</div>
        <h1 className="mt-1 font-display font-bold text-3xl">Medical profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          This information is shown first when emergency responders open your session.
        </p>

        {isLoading ? (
          <div className="mt-10 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : (
          <form onSubmit={save} className="mt-8 grid sm:grid-cols-2 gap-4">
            <Field label="Full name" full>
              <input className="input" value={form.full_name ?? ""} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            </Field>
            <Field label="Blood group">
              <select className="input" value={form.blood_group ?? ""} onChange={(e) => setForm({ ...form, blood_group: e.target.value })}>
                <option value="">Unknown</option>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </Field>
            <Field label="Allergies">
              <input className="input" placeholder="Penicillin, peanuts…" value={form.allergies ?? ""} onChange={(e) => setForm({ ...form, allergies: e.target.value })} />
            </Field>
            <Field label="Medical conditions" full>
              <input className="input" placeholder="Asthma, diabetes…" value={form.medical_conditions ?? ""} onChange={(e) => setForm({ ...form, medical_conditions: e.target.value })} />
            </Field>
            <Field label="Emergency contact name">
              <input className="input" value={form.emergency_contact_name ?? ""} onChange={(e) => setForm({ ...form, emergency_contact_name: e.target.value })} />
            </Field>
            <Field label="Emergency contact phone">
              <input className="input" type="tel" value={form.emergency_contact_phone ?? ""} onChange={(e) => setForm({ ...form, emergency_contact_phone: e.target.value })} />
            </Field>

            <div className="sm:col-span-2 mt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-primary-gradient px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save profile
              </button>
            </div>
          </form>
        )}
      </main>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          background: var(--card);
          border: 1px solid var(--border);
          padding: 0.65rem 0.85rem;
          font-size: 0.875rem;
          color: var(--foreground);
          outline: none;
        }
        .input:focus { border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in oklab, var(--primary) 18%, transparent); }
      `}</style>
    </div>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1.5">{label}</span>
      {children}
    </label>
  );
}
