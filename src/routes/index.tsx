import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Newspaper, Flame } from "lucide-react";
import { fetchLatest, recordPageView, articleThumb, type Article } from "@/lib/news";
import { CATEGORY_MAP } from "@/lib/categories";
import { SiteLayout } from "@/components/site/site-layout";
import { ArticleCard } from "@/components/site/article-card";
import { RelativeTime } from "@/components/site/relative-time";
import { MediaFrame } from "@/components/site/media-frame";
import placeholder from "@/assets/article-placeholder.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Insider — News Beyond the Headlines" },
      {
        name: "description",
        content:
          "The Insider delivers breaking news in politics, business, technology and sports — news beyond the headlines.",
      },
      { property: "og:title", content: "The Insider — News Beyond the Headlines" },
      {
        property: "og:description",
        content: "Breaking news, trusted reporting and bold storytelling.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["articles", "latest"],
    queryFn: () => fetchLatest(30),
  });

  useEffect(() => {
    recordPageView("home");
  }, []);

  const featured = articles.find((a) => a.is_featured) ?? articles[0];
  const rest = articles.filter((a) => a.id !== featured?.id);
  const trending = articles.filter((a) => a.is_trending);
  // Top Headlines shows every recently published story.
  const headlines = articles;
  // Latest News showcases trending stories; falls back to most recent.
  const latest = (trending.length > 0 ? trending : rest).slice(0, 9);

  return (
    <SiteLayout>
      <TrendingHero trending={trending} loading={isLoading} />

      <div className="mx-auto max-w-6xl px-4">
        {isLoading ? (
          <LoadingState />
        ) : articles.length === 0 ? (
          <EmptyNewsroom />
        ) : (
          <>
            {/* Featured + headlines */}
            <section className="grid gap-6 py-8 lg:grid-cols-[1.6fr_1fr]">
              {featured && <FeaturedArticle article={featured} />}
              <div className="rounded-lg border border-border bg-card p-5">
                <SectionTitle small>Top Headlines</SectionTitle>
                <div className="mt-4 max-h-[34rem] space-y-4 overflow-y-auto pr-1">
                  {headlines.map((a) => (
                    <ArticleCard key={a.id} article={a} variant="compact" />
                  ))}
                </div>
              </div>
            </section>

            {/* Newspaper feature strip */}
            <NewspaperStrip articles={rest.slice(0, 4)} />

            {/* Latest / Trending grid */}
            <section className="py-10">
              <SectionTitle>
                {trending.length > 0 ? (
                  <span className="flex items-center gap-2">
                    Latest News <Flame className="size-5 text-gold" />
                  </span>
                ) : (
                  "Latest News"
                )}
              </SectionTitle>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {latest.map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </SiteLayout>
  );
}

function TrendingHero({ trending, loading }: { trending: Article[]; loading: boolean }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (trending.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % trending.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [trending.length]);

  useEffect(() => {
    if (index >= trending.length) setIndex(0);
  }, [trending.length, index]);

  if (loading) {
    return (
      <section className="bg-ink">
        <div className="mx-auto aspect-[16/9] max-w-6xl animate-pulse bg-white/5 sm:aspect-[21/9]" />
      </section>
    );
  }

  if (trending.length === 0) {
    return (
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-16 text-center">
          <Flame className="size-8 text-gold" />
          <h2 className="font-display text-2xl font-black">No trending stories yet</h2>
          <p className="text-ink-foreground/70">
            Trending news will appear here as a rolling showcase.
          </p>
        </div>
      </section>
    );
  }

  const current = trending[Math.min(index, trending.length - 1)];
  const thumb = articleThumb(current);

  return (
    <section className="bg-ink">
      <div className="relative mx-auto max-w-6xl">
        <Link
          to="/article/$id"
          params={{ id: current.id }}
          className="group block"
          key={current.id}
        >
          <MediaFrame
            src={thumb || placeholder}
            kind="image"
            alt={current.title}
            className="aspect-[16/10] w-full animate-in fade-in duration-700 sm:aspect-[21/9]"
            badge="lg"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
            <div className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest">
              <span className="flex items-center gap-1 rounded bg-gold px-2 py-0.5 text-gold-foreground">
                <Flame className="size-3" /> Trending
              </span>
              <span className="rounded bg-primary px-2 py-0.5">
                {CATEGORY_MAP[current.category].label}
              </span>
            </div>
            <h2 className="mt-3 max-w-3xl font-display text-2xl font-black leading-tight sm:text-4xl">
              {current.title}
            </h2>
            {current.excerpt && (
              <p className="mt-2 line-clamp-2 max-w-2xl text-sm text-white/80 sm:text-base">
                {current.excerpt}
              </p>
            )}
            <RelativeTime
              date={current.published_at}
              className="mt-3 inline-block text-xs font-bold uppercase tracking-wide text-white/90"
            />
          </div>
        </Link>

        {/* Slideshow indicators */}
        {trending.length > 1 && (
          <div className="absolute right-4 top-4 z-10 flex gap-1.5">
            {trending.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setIndex(i)}
                aria-label={`Show trending story ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-gold" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function HeroSearch() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <img
          src={insiderHero}
          alt="The Insider — News Beyond the Headlines"
          width={1024}
          height={569}
          className="mx-auto w-full max-w-2xl rounded-xl"
        />
        <p className="mt-6 text-ink-foreground/70">
          Search breaking news across politics, business, technology and sports.
        </p>
        <form
          className="mx-auto mt-6 flex max-w-xl items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/search", search: { q } });
          }}
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-foreground/50" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search the kind of news you want…"
              className="w-full rounded-full border border-white/15 bg-white/5 py-3 pl-12 pr-4 text-ink-foreground placeholder:text-ink-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}

function FeaturedArticle({ article }: { article: Article }) {
  const thumb = articleThumb(article);
  return (
    <article className="group relative overflow-hidden rounded-xl">
      <Link to="/article/$id" params={{ id: article.id }} className="block">
        <MediaFrame
          src={thumb || placeholder}
          kind="image"
          alt={article.title}
          className="aspect-[16/9]"
          mediaClassName="transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 text-white">
          <div className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest">
            <span className="rounded bg-primary px-2 py-0.5">
              {CATEGORY_MAP[article.category].label}
            </span>
            {article.is_trending && (
              <span className="flex items-center gap-1 rounded bg-gold px-2 py-0.5 text-gold-foreground">
                <Flame className="size-3" /> Trending
              </span>
            )}
          </div>
          <h2 className="mt-3 font-display text-2xl font-black leading-tight sm:text-3xl">
            {article.title}
          </h2>
          {article.excerpt && (
            <p className="mt-2 line-clamp-2 max-w-2xl text-sm text-white/80">{article.excerpt}</p>
          )}
          <RelativeTime
            date={article.published_at}
            className="mt-3 inline-block text-xs font-bold uppercase tracking-wide text-white/90"
          />
        </div>
      </Link>
    </article>
  );
}

function NewspaperStrip({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  return (
    <section className="overflow-hidden rounded-xl bg-ink text-ink-foreground">
      <div className="grid gap-6 md:grid-cols-[45%_1fr]">
        <div className="relative min-h-48">
          <img
            src={articleThumb(articles[0]) || placeholder}
            alt={articles[0].title}
            loading="lazy"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink md:to-ink" />
        </div>
        <div className="flex flex-col justify-center gap-4 p-6">
          <div className="flex items-center gap-2 text-primary">
            <Newspaper className="size-5" />
            <span className="text-xs font-bold uppercase tracking-[0.3em]">From the Press</span>
          </div>
          <ul className="divide-y divide-white/10">
            {articles.map((a, i) => (
              <li key={a.id} className="py-3">
                <Link
                  to="/article/$id"
                  params={{ id: a.id }}
                  className="group flex items-start gap-3"
                >
                  <span className="font-display text-2xl font-black text-primary/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug group-hover:text-primary">
                      {a.title}
                    </h3>
                    <RelativeTime
                      date={a.published_at}
                      className="text-xs text-ink-foreground/60"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({
  children,
  small,
}: {
  children: React.ReactNode;
  small?: boolean;
}) {
  return (
    <h2
      className={`flex items-center gap-3 font-display font-black ${small ? "text-lg" : "text-2xl"}`}
    >
      <span className="h-6 w-1.5 rounded bg-primary" />
      {children}
    </h2>
  );
}

function LoadingState() {
  return (
    <div className="grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="animate-pulse rounded-lg border border-border bg-card">
          <div className="aspect-[16/10] rounded-t-lg bg-muted" />
          <div className="space-y-2 p-4">
            <div className="h-3 w-20 rounded bg-muted" />
            <div className="h-5 w-full rounded bg-muted" />
            <div className="h-5 w-2/3 rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyNewsroom() {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <Newspaper className="size-12 text-muted-foreground" />
      <h2 className="font-display text-2xl font-bold">No stories published yet</h2>
      <p className="max-w-md text-muted-foreground">
        The Insider newsroom is just getting started. Check back soon for breaking news.
      </p>
    </div>
  );
}
