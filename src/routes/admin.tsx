import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  LogOut,
  Loader2,
  PenSquare,
  BarChart3,
  ListChecks,
  Trash2,
  Upload,
  Eye,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import {
  createArticle,
  deleteArticle,
  fetchLatest,
  fetchViews,
  uploadArticleImage,
  type ArticleInput,
} from "@/lib/news";
import { CATEGORIES, type CategorySlug, type Region } from "@/lib/categories";
import { formatRelative } from "@/lib/time";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({ meta: [{ title: "Admin Dashboard — The Insider" }] }),
  component: AdminPage,
});

type Tab = "publish" | "manage" | "traffic";

function AdminPage() {
  const { session, isAdmin, loading } = useAdminAuth();
  const navigate = useNavigate();
  const queryClient = useNavigateGuard(loading, session, isAdmin);
  const [tab, setTab] = useState<Tab>("publish");

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }
  if (!session || !isAdmin) return null;

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <span className="font-display text-lg font-black">The Insider</span>
              <span className="ml-2 text-xs uppercase tracking-widest text-ink-foreground/60">
                Newsroom
              </span>
            </div>
          </div>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-2 rounded-md border border-white/15 px-3 py-1.5 text-sm font-semibold hover:bg-white/10"
          >
            <LogOut className="size-4" /> Sign Out
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-6 flex gap-2 overflow-x-auto">
          <TabButton active={tab === "publish"} onClick={() => setTab("publish")} icon={<PenSquare className="size-4" />}>
            Publish News
          </TabButton>
          <TabButton active={tab === "manage"} onClick={() => setTab("manage")} icon={<ListChecks className="size-4" />}>
            Manage Stories
          </TabButton>
          <TabButton active={tab === "traffic"} onClick={() => setTab("traffic")} icon={<BarChart3 className="size-4" />}>
            Traffic
          </TabButton>
        </div>

        {tab === "publish" && <PublishForm queryClient={queryClient} />}
        {tab === "manage" && <ManageStories queryClient={queryClient} />}
        {tab === "traffic" && <Traffic />}
      </div>
    </div>
  );
}

// Redirect non-admins; returns the query client for convenience.
function useNavigateGuard(loading: boolean, session: unknown, isAdmin: boolean) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!loading && (!session || !isAdmin)) {
      navigate({ to: "/auth", replace: true });
    }
  }, [loading, session, isAdmin, navigate]);
  return queryClient;
}

function TabButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-card text-foreground hover:bg-accent",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

/* ---------------- Publish ---------------- */

const EMPTY: ArticleInput = {
  title: "",
  excerpt: "",
  content: "",
  image_url: null,
  category: "politics",
  region: "world",
  is_trending: false,
  is_featured: false,
};

function PublishForm({ queryClient }: { queryClient: ReturnType<typeof useQueryClient> }) {
  const [form, setForm] = useState<ArticleInput>(EMPTY);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: async () => {
      let imageUrl = form.image_url;
      if (file) imageUrl = await uploadArticleImage(file);
      return createArticle({ ...form, image_url: imageUrl });
    },
    onSuccess: () => {
      toast.success("Story published — the clock starts now.");
      setForm(EMPTY);
      setFile(null);
      setPreview(null);
      queryClient.invalidateQueries({ queryKey: ["articles"] });
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed to publish"),
  });

  function onFile(f: File | null) {
    setFile(f);
    setPreview(f ? URL.createObjectURL(f) : null);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!form.title.trim() || !form.content.trim()) {
          toast.error("Title and full story are required.");
          return;
        }
        mutation.mutate();
      }}
      className="grid gap-6 lg:grid-cols-[1fr_320px]"
    >
      <div className="space-y-4 rounded-xl border border-border bg-card p-5">
        <Field label="Headline">
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Breaking: …"
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 font-display text-lg font-bold focus:border-primary focus:outline-none"
          />
        </Field>

        <Field label="Summary (excerpt)">
          <textarea
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            rows={2}
            placeholder="A one or two sentence summary shown in listings."
            className="w-full resize-y rounded-md border border-input bg-background px-3 py-2.5 focus:border-primary focus:outline-none"
          />
        </Field>

        <Field label="Full story">
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            rows={12}
            placeholder="Write the full explanation of the news here. Leave a blank line between paragraphs."
            className="w-full resize-y rounded-md border border-input bg-background px-3 py-2.5 leading-relaxed focus:border-primary focus:outline-none"
          />
        </Field>
      </div>

      <div className="space-y-4">
        <div className="space-y-4 rounded-xl border border-border bg-card p-5">
          <Field label="Topic image">
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input py-6 text-center hover:border-primary">
              {preview ? (
                <img src={preview} alt="preview" className="h-32 w-full rounded object-cover" />
              ) : (
                <>
                  <Upload className="size-6 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Click to upload image</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </Field>

          <Field label="Category">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as CategorySlug })}
              className="w-full rounded-md border border-input bg-background px-3 py-2.5 focus:border-primary focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Region">
            <select
              value={form.region}
              onChange={(e) => setForm({ ...form, region: e.target.value as Region })}
              className="w-full rounded-md border border-input bg-background px-3 py-2.5 focus:border-primary focus:outline-none"
            >
              <option value="africa">Africa</option>
              <option value="world">World</option>
            </select>
          </Field>

          <label className="flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={form.is_trending}
              onChange={(e) => setForm({ ...form, is_trending: e.target.checked })}
              className="size-4 accent-[var(--color-primary)]"
            />
            Mark as Trending
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
              className="size-4 accent-[var(--color-primary)]"
            />
            Feature on Home hero
          </label>
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
        >
          {mutation.isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <PenSquare className="size-4" />
          )}
          Publish Story
        </button>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

/* ---------------- Manage ---------------- */

function ManageStories({ queryClient }: { queryClient: ReturnType<typeof useQueryClient> }) {
  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["articles", "latest"],
    queryFn: () => fetchLatest(100),
  });

  const del = useMutation({
    mutationFn: (id: string) => deleteArticle(id),
    onSuccess: () => {
      toast.success("Story deleted.");
      queryClient.invalidateQueries({ queryKey: ["articles"] });
    },
    onError: () => toast.error("Could not delete story."),
  });

  if (isLoading) return <p className="text-muted-foreground">Loading stories…</p>;
  if (articles.length === 0)
    return <p className="text-muted-foreground">No stories published yet.</p>;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full text-sm">
        <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-4 py-3">Headline</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Published</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {articles.map((a) => (
            <tr key={a.id} className="border-t border-border">
              <td className="px-4 py-3 font-semibold">{a.title}</td>
              <td className="px-4 py-3 capitalize text-muted-foreground">
                {a.category} · {a.region}
              </td>
              <td className="px-4 py-3 text-muted-foreground">{formatRelative(a.published_at)}</td>
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => {
                    if (confirm("Delete this story?")) del.mutate(a.id);
                  }}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="size-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- Traffic ---------------- */

const CHART_COLORS: Record<CategorySlug, string> = {
  politics: "var(--color-chart-1)",
  business: "var(--color-chart-2)",
  technology: "var(--color-chart-3)",
  sports: "var(--color-chart-4)",
};

function Traffic() {
  const { data: views = [], isLoading } = useQuery({
    queryKey: ["views", 7],
    queryFn: () => fetchViews(7),
  });
  const { data: articles = [] } = useQuery({
    queryKey: ["articles", "latest"],
    queryFn: () => fetchLatest(100),
  });

  const startOfToday = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }, []);

  const todayViews = views.filter((v) => new Date(v.viewed_at).getTime() >= startOfToday);

  const totalsByCategory = useMemo(() => {
    const map: Record<CategorySlug, number> = {
      politics: 0,
      business: 0,
      technology: 0,
      sports: 0,
    };
    for (const v of todayViews) map[v.category]++;
    return map;
  }, [todayViews]);

  const chartData = useMemo(() => {
    const days: { label: string; key: string }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      days.push({
        label: d.toLocaleDateString(undefined, { weekday: "short" }),
        key: d.toDateString(),
      });
    }
    return days.map((day) => {
      const row: Record<string, number | string> = { day: day.label };
      for (const c of CATEGORIES) row[c.slug] = 0;
      for (const v of views) {
        const k = new Date(v.viewed_at);
        k.setHours(0, 0, 0, 0);
        if (k.toDateString() === day.key) {
          row[v.category] = ((row[v.category] as number) || 0) + 1;
        }
      }
      return row;
    });
  }, [views]);

  const perArticleToday = useMemo(() => {
    const counts = new Map<string, number>();
    for (const v of todayViews) counts.set(v.article_id, (counts.get(v.article_id) ?? 0) + 1);
    return articles
      .map((a) => ({ ...a, views: counts.get(a.id) ?? 0 }))
      .sort((x, y) => y.views - x.views)
      .slice(0, 10);
  }, [todayViews, articles]);

  if (isLoading) return <p className="text-muted-foreground">Loading traffic…</p>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total views today" value={todayViews.length} highlight />
        {CATEGORIES.map((c) => (
          <StatCard key={c.slug} label={`${c.label} today`} value={totalsByCategory[c.slug]} />
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="mb-4 font-display text-lg font-black">Views by category (last 7 days)</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: 8,
                  color: "var(--color-foreground)",
                }}
              />
              <Legend />
              {CATEGORIES.map((c) => (
                <Bar key={c.slug} dataKey={c.slug} name={c.label} fill={CHART_COLORS[c.slug]} radius={[3, 3, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <h3 className="border-b border-border px-5 py-4 font-display text-lg font-black">
          Most-read stories today
        </h3>
        {perArticleToday.length === 0 ? (
          <p className="px-5 py-6 text-muted-foreground">No views recorded today yet.</p>
        ) : (
          <table className="w-full text-sm">
            <tbody>
              {perArticleToday.map((a) => (
                <tr key={a.id} className="border-t border-border first:border-t-0">
                  <td className="px-5 py-3 font-semibold">{a.title}</td>
                  <td className="px-5 py-3 capitalize text-muted-foreground">{a.category}</td>
                  <td className="px-5 py-3 text-right">
                    <span className="inline-flex items-center gap-1 font-bold text-primary">
                      <Eye className="size-4" /> {a.views}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border p-5",
        highlight ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card",
      )}
    >
      <p className={cn("text-xs font-bold uppercase tracking-wide", highlight ? "text-primary-foreground/80" : "text-muted-foreground")}>
        {label}
      </p>
      <p className="mt-1 font-display text-3xl font-black">{value}</p>
    </div>
  );
}