import { useQuery } from "@tanstack/react-query";
import { Flame, Globe2, MapPin, Newspaper } from "lucide-react";
import { fetchByCategory, type Article } from "@/lib/news";
import { CATEGORY_MAP, type CategorySlug } from "@/lib/categories";
import { SiteLayout } from "./site-layout";
import { ArticleCard } from "./article-card";

export function CategoryView({ category }: { category: CategorySlug }) {
  const meta = CATEGORY_MAP[category];
  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["articles", "category", category],
    queryFn: () => fetchByCategory(category),
  });

  const trending = articles.filter((a) => a.is_trending);
  const africa = articles.filter((a) => a.region === "africa");
  const world = articles.filter((a) => a.region === "world");

  return (
    <SiteLayout>
      <header className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            {meta.tagline}
          </p>
          <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">{meta.label}</h1>
          <p className="mt-3 max-w-2xl text-ink-foreground/70">{meta.blurb}</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8">
        {isLoading ? (
          <Loading />
        ) : articles.length === 0 ? (
          <Empty label={meta.label} />
        ) : (
          <div className="space-y-12">
            {trending.length > 0 && (
              <Section icon={<Flame className="size-5" />} title={`Trending in ${meta.label}`}>
                <Grid articles={trending.slice(0, 6)} />
              </Section>
            )}

            <Section icon={<MapPin className="size-5" />} title={`${meta.label} in Africa`}>
              {africa.length > 0 ? (
                <Grid articles={africa} />
              ) : (
                <p className="text-sm text-muted-foreground">No African stories yet.</p>
              )}
            </Section>

            <Section icon={<Globe2 className="size-5" />} title={`${meta.label} in the World`}>
              {world.length > 0 ? (
                <Grid articles={world} />
              ) : (
                <p className="text-sm text-muted-foreground">No world stories yet.</p>
              )}
            </Section>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="flex items-center gap-2 font-display text-2xl font-black">
        <span className="text-primary">{icon}</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Grid({ articles }: { articles: Article[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </div>
  );
}

function Loading() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-64 animate-pulse rounded-lg border border-border bg-muted" />
      ))}
    </div>
  );
}

function Empty({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-20 text-center">
      <Newspaper className="size-10 text-muted-foreground" />
      <h2 className="font-display text-xl font-bold">No {label} stories yet</h2>
      <p className="max-w-md text-muted-foreground">
        Our newsroom hasn't published in this section yet. Please check back soon.
      </p>
    </div>
  );
}
