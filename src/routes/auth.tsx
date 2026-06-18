import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShieldCheck, Loader2, ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  ssr: false,
  head: () => ({
    meta: [{ title: "Admin Login — The Insider" }],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Provision the single admin account (idempotent) and redirect if already signed in.
  useEffect(() => {
    fetch("/api/public/setup-admin", { method: "POST" }).catch(() => {});
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session) {
        const { data: role } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", data.session.user.id)
          .eq("role", "admin")
          .maybeSingle();
        if (role) navigate({ to: "/admin" });
      }
    });
  }, [navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const { data: role } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", data.user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (!role) {
        await supabase.auth.signOut();
        throw new Error("This account is not an administrator.");
      }
      toast.success("Welcome back, editor.");
      navigate({ to: "/admin" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-4 text-ink-foreground">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-ink-foreground/70 hover:text-ink-foreground"
      >
        <ArrowLeft className="size-4" /> Back to The Insider
      </Link>

      <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-8">
        <div className="flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground">
            <ShieldCheck className="size-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-black leading-none">Newsroom Login</h1>
            <p className="text-sm text-ink-foreground/60">Administrator access only</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-ink-foreground/70">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-md border border-white/15 bg-ink/40 px-3 py-2.5 text-ink-foreground placeholder:text-ink-foreground/40 focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-ink-foreground/70">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-md border border-white/15 bg-ink/40 px-3 py-2.5 text-ink-foreground placeholder:text-ink-foreground/40 focus:border-primary focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-2.5 font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {loading && <Loader2 className="size-4 animate-spin" />}
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-ink-foreground/50">
          Readers don't need an account — just{" "}
          <Link to="/" className="text-primary hover:underline">
            browse the news
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
