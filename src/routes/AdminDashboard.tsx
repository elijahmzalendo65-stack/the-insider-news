import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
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
  Image as ImageIcon,
  Video as VideoIcon,
  Type,
  ArrowUp,
  ArrowDown,
  X,
  Flame,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import {
  createArticle,
  deleteArticle,
  fetchLatest,
  fetchPageViews,
  setTrending,
  uploadMedia,
  type ContentBlock,
  type MediaKind,
} from "@/lib/news";
import { CATEGORIES, type CategorySlug } from "@/lib/categories";
import { formatRelative } from "@/lib/time";
import { cn } from "@/lib/utils";
import { MediaFrame } from "@/components/site/media-frame";

export const Route = createFileRoute("/AdminDashboard")({
  ssr: false,
  head: () => ({ meta: [{ title: "Admin Dashboard — The Insider" }] }),
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  const { session, isAdmin, loading } = useAdminAuth();

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!session || !isAdmin) return <LoginGate />;

  return <Dashboard />;
}

/* ---------------- Login ---------------- */

function LoginGate() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Provision the single admin account (idempotent).
    fetch("/api/public/setup-admin", { method: "POST" }).catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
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
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-4 text-ink-foreground">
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
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-2.5 font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {submitting && <Loader2 className="size-4 animate-spin" />}
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

/* ---------------- Dashboard shell ---------------- */

type Tab = "publish" | "manage" | "traffic";

function Dashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<Tab>("publish");

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/", replace: true });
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
        active ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-accent",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

/* ---------------- Block editor ---------------- */

type TextEditorBlock = { id: string; type: "text"; text: string };
type MediaEditorBlock = {
  id: string;
  type: "media";
  kind: MediaKind;
  url: string;
  uploading: boolean;
};
type EditorBlock = TextEditorBlock | MediaEditorBlock;
type EditorPatch = Partial<TextEditorBlock> & Partial<MediaEditorBlock>;

function uid() {
  return crypto.randomUUID();
}

function defaultBlocks(): EditorBlock[] {
  // The requested rhythm: media → story → media → story → media → story
  return [
    { id: uid(), type: "media", kind: "image", url: "", uploading: false },
    { id: uid(), type: "text", text: "" },
    { id: uid(), type: "media", kind: "image", url: "", uploading: false },
    { id: uid(), type: "text", text: "" },
    { id: uid(), type: "media", kind: "image", url: "", uploading: false },
    { id: uid(), type: "text", text: "" },
  ];
}

/* ---------------- Draft persistence ----------------
   Keeps everything the admin types saved in the browser so that switching
   tabs, leaving the dashboard, or opening another (unrelated) tab never
   loses the work in progress. The draft is only cleared on publish or when
   the admin explicitly clears it. */
const DRAFT_KEY = "insider:publish-draft";

interface DraftState {
  title: string;
  excerpt: string;
  category: CategorySlug;
  isTrending: boolean;
  isFeatured: boolean;
  blocks: EditorBlock[];
}

function loadDraft(): DraftState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DraftState;
    if (!parsed || !Array.isArray(parsed.blocks)) return null;
    // Reset any "uploading" flags that were saved mid-upload.
    parsed.blocks = parsed.blocks.map((b) =>
      b.type === "media" ? { ...b, uploading: false } : b,
    );
    return parsed;
  } catch {
    return null;
  }
}

function PublishForm({ queryClient }: { queryClient: ReturnType<typeof useQueryClient> }) {
  const saved = typeof window !== "undefined" ? loadDraft() : null;
  const [title, setTitle] = useState(saved?.title ?? "");
  const [excerpt, setExcerpt] = useState(saved?.excerpt ?? "");
  const [category, setCategory] = useState<CategorySlug>(saved?.category ?? "politics");
  const [isTrending, setIsTrending] = useState(saved?.isTrending ?? false);
  const [isFeatured, setIsFeatured] = useState(saved?.isFeatured ?? false);
  const [blocks, setBlocks] = useState<EditorBlock[]>(saved?.blocks ?? defaultBlocks());

  // Persist the draft on every change.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const draft: DraftState = { title, excerpt, category, isTrending, isFeatured, blocks };
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      /* ignore quota / serialization errors */
    }
  }, [title, excerpt, category, isTrending, isFeatured, blocks]);

  function clearDraft() {
    if (typeof window !== "undefined") window.localStorage.removeItem(DRAFT_KEY);
    setTitle("");
    setExcerpt("");
    setCategory("politics");
    setIsTrending(false);
    setIsFeatured(false);
    setBlocks(defaultBlocks());
  }


  const mutation = useMutation({
    mutationFn: async () => {
      const clean: ContentBlock[] = blocks
        .map((b): ContentBlock | null => {
          if (b.type === "text") return b.text.trim() ? { type: "text", text: b.text.trim() } : null;
          return b.url ? { type: "media", kind: b.kind, url: b.url } : null;
        })
        .filter((b): b is ContentBlock => b !== null);

      return createArticle({
        title: title.trim(),
        excerpt: excerpt.trim(),
        category,
        is_trending: isTrending,
        is_featured: isFeatured,
        blocks: clean,
      });
    },
    onSuccess: () => {
      toast.success("Story published — the clock starts now.");
      clearDraft();
      queryClient.invalidateQueries({ queryKey: ["articles"] });
    },

    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed to publish"),
  });

  function updateBlock(id: string, patch: EditorPatch) {
    setBlocks((prev) => prev.map((b) => (b.id === id ? ({ ...b, ...patch } as EditorBlock) : b)));
  }
  function removeBlock(id: string) {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  }
  function move(id: string, dir: -1 | 1) {
    setBlocks((prev) => {
      const i = prev.findIndex((b) => b.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }
  function addMedia() {
    setBlocks((prev) => [...prev, { id: uid(), type: "media", kind: "image", url: "", uploading: false }]);
  }
  function addText() {
    setBlocks((prev) => [...prev, { id: uid(), type: "text", text: "" }]);
  }

  async function onFile(id: string, file: File | null) {
    if (!file) return;
    updateBlock(id, { uploading: true });
    try {
      const media = await uploadMedia(file);
      updateBlock(id, { kind: media.kind, url: media.url, uploading: false });
    } catch (err) {
      updateBlock(id, { uploading: false });
      toast.error(err instanceof Error ? err.message : "Upload failed");
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!title.trim()) {
          toast.error("A headline is required.");
          return;
        }
        if (blocks.some((b) => b.type === "media" && b.uploading)) {
          toast.error("Please wait for uploads to finish.");
          return;
        }
        mutation.mutate();
      }}
      className="grid gap-6 lg:grid-cols-[1fr_300px]"
    >
      <div className="space-y-5">
        {/* Headline (always bold) */}
        <div className="rounded-xl border border-border bg-card p-5">
          <Field label="Headline (shown bold)">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Breaking: …"
              className="w-full rounded-md border border-input bg-background px-3 py-2.5 font-display text-xl font-black focus:border-primary focus:outline-none"
            />
          </Field>
          <Field label="Summary (excerpt shown in listings)">
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={2}
              placeholder="A one or two sentence summary."
              className="w-full resize-y rounded-md border border-input bg-background px-3 py-2.5 focus:border-primary focus:outline-none"
            />
          </Field>
        </div>

        {/* Story builder */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-black">Story builder</h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={addMedia}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm font-semibold hover:bg-accent"
              >
                <ImageIcon className="size-4" /> Add image / video
              </button>
              <button
                type="button"
                onClick={addText}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm font-semibold hover:bg-accent"
              >
                <Type className="size-4" /> Add text
              </button>
            </div>
          </div>

          {blocks.map((b, idx) => (
            <div key={b.id} className="rounded-xl border border-border bg-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  {b.type === "media" ? (
                    <>
                      <VideoIcon className="size-3.5" /> Image / Video block
                    </>
                  ) : (
                    <>
                      <Type className="size-3.5" /> Story text block
                    </>
                  )}
                </span>
                <div className="flex items-center gap-1">
                  <IconBtn onClick={() => move(b.id, -1)} disabled={idx === 0} title="Move up">
                    <ArrowUp className="size-4" />
                  </IconBtn>
                  <IconBtn onClick={() => move(b.id, 1)} disabled={idx === blocks.length - 1} title="Move down">
                    <ArrowDown className="size-4" />
                  </IconBtn>
                  <IconBtn onClick={() => removeBlock(b.id)} title="Remove" danger>
                    <X className="size-4" />
                  </IconBtn>
                </div>
              </div>

              {b.type === "media" ? (
                <div>
                  {b.uploading ? (
                    <div className="flex h-40 items-center justify-center rounded-lg border-2 border-dashed border-input">
                      <Loader2 className="size-6 animate-spin text-primary" />
                    </div>
                  ) : b.url ? (
                    <div className="space-y-2">
                      <MediaFrame
                        src={b.url}
                        kind={b.kind}
                        className="h-48 w-full rounded-lg"
                        badge="sm"
                        controls
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                        <Upload className="size-3.5" /> Replace
                        <input
                          type="file"
                          accept="image/*,video/*"
                          className="hidden"
                          onChange={(e) => onFile(b.id, e.target.files?.[0] ?? null)}
                        />
                      </label>
                    </div>
                  ) : (
                    <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input py-8 text-center hover:border-primary">
                      <Upload className="size-6 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        Click to upload an image or video
                      </span>
                      <input
                        type="file"
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={(e) => onFile(b.id, e.target.files?.[0] ?? null)}
                      />
                    </label>
                  )}
                </div>
              ) : (
                <textarea
                  value={b.text}
                  onChange={(e) => updateBlock(b.id, { text: e.target.value })}
                  rows={6}
                  placeholder="Write the full news illustration / explanation here…"
                  className="w-full resize-y rounded-md border border-input bg-background px-3 py-2.5 leading-relaxed focus:border-primary focus:outline-none"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-4">
        <div className="space-y-4 rounded-xl border border-border bg-card p-5">
          <Field label="Category">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as CategorySlug)}
              className="w-full rounded-md border border-input bg-background px-3 py-2.5 focus:border-primary focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>

          <label className="flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={isTrending}
              onChange={(e) => setIsTrending(e.target.checked)}
              className="size-4 accent-[var(--color-gold)]"
            />
            <Flame className="size-4 text-gold" /> Mark as Trending
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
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
          {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <PenSquare className="size-4" />}
          Publish Story
        </button>

        <p className="text-center text-xs text-muted-foreground">
          Your draft is saved automatically — it stays here even if you leave or
          open another tab.
        </p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Delete everything you've written in this draft?")) {
              clearDraft();
              toast.success("Draft cleared.");
            }
          }}
          className="flex w-full items-center justify-center gap-2 rounded-md border border-border py-2.5 text-sm font-semibold text-muted-foreground hover:bg-accent"
        >
          <Trash2 className="size-4" /> Clear draft
        </button>

      </div>
    </form>
  );
}

function IconBtn({
  children,
  onClick,
  disabled,
  title,
  danger,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  title?: string;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={cn(
        "grid size-7 place-items-center rounded-md hover:bg-accent disabled:opacity-30",
        danger && "text-destructive hover:bg-destructive/10",
      )}
    >
      {children}
    </button>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3 last:mb-0">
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

  const trend = useMutation({
    mutationFn: ({ id, value }: { id: string; value: boolean }) => setTrending(id, value),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
    },
    onError: () => toast.error("Could not update trending."),
  });

  if (isLoading) return <p className="text-muted-foreground">Loading stories…</p>;
  if (articles.length === 0) return <p className="text-muted-foreground">No stories published yet.</p>;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full text-sm">
        <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-4 py-3">Headline</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Published</th>
            <th className="px-4 py-3">Trending</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {articles.map((a) => (
            <tr key={a.id} className="border-t border-border">
              <td className="px-4 py-3 font-semibold">{a.title}</td>
              <td className="px-4 py-3 capitalize text-muted-foreground">{a.category}</td>
              <td className="px-4 py-3 text-muted-foreground">{formatRelative(a.published_at)}</td>
              <td className="px-4 py-3">
                <button
                  onClick={() => trend.mutate({ id: a.id, value: !a.is_trending })}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition-colors",
                    a.is_trending
                      ? "bg-gold text-gold-foreground"
                      : "bg-muted text-muted-foreground hover:bg-accent",
                  )}
                >
                  <Flame className="size-3" /> {a.is_trending ? "Trending" : "Set trending"}
                </button>
              </td>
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

interface TrafficPage {
  key: string;
  label: string;
  color: string;
}

const TRAFFIC_PAGES: TrafficPage[] = [
  { key: "home", label: "Home", color: "var(--color-chart-5)" },
  { key: "politics", label: "Politics", color: "var(--color-chart-1)" },
  { key: "business", label: "Business", color: "var(--color-chart-2)" },
  { key: "technology", label: "Technology", color: "var(--color-chart-3)" },
  { key: "sports", label: "Sports", color: "var(--color-chart-4)" },
];

function Traffic() {
  const { data: views = [], isLoading } = useQuery({
    queryKey: ["page-views", 7],
    queryFn: () => fetchPageViews(7),
  });

  const startOfToday = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }, []);

  const todayViews = views.filter((v) => new Date(v.viewed_at).getTime() >= startOfToday);

  const totalsToday = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of TRAFFIC_PAGES) map[p.key] = 0;
    for (const v of todayViews) if (v.page in map) map[v.page]++;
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
      for (const p of TRAFFIC_PAGES) row[p.key] = 0;
      for (const v of views) {
        const k = new Date(v.viewed_at);
        k.setHours(0, 0, 0, 0);
        if (k.toDateString() === day.key && v.page in row)
          row[v.page] = (row[v.page] as number) + 1;
      }
      return row;
    });
  }, [views]);

  if (isLoading) return <p className="text-muted-foreground">Loading traffic…</p>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {TRAFFIC_PAGES.map((p) => (
          <StatCard key={p.key} label={`${p.label} today`} value={totalsToday[p.key]} accent={p.color} />
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="mb-1 font-display text-lg font-black">Daily viewers by section</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          Number of people viewing each section, and the trend over the last 7 days.
        </p>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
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
              {TRAFFIC_PAGES.map((p) => (
                <Line
                  key={p.key}
                  type="monotone"
                  dataKey={p.key}
                  name={p.label}
                  stroke={p.color}
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="font-display text-lg font-black">Total views today</h3>
        <p className="mt-1 inline-flex items-center gap-2 font-display text-4xl font-black text-primary">
          <Eye className="size-7" /> {todayViews.length}
        </p>
      </div>
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-2">
        <span className="size-2.5 rounded-full" style={{ background: accent }} />
        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</p>
      </div>
      <p className="mt-1 font-display text-3xl font-black">{value}</p>
    </div>
  );
}
