import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { ArrowLeft, Flame } from "lucide-react";
import {
  fetchArticle,
  fetchByCategory,
  recordView,
  recordPageView,
  articleBlocks,
  type Article,
} from "@/lib/news";
import { CATEGORY_MAP, categoryPath } from "@/lib/categories";
import { SiteLayout } from "@/components/site/site-layout";
import { RelativeTime } from "@/components/site/relative-time";
import { ArticleCard } from "@/components/site/article-card";
import { MediaFrame } from "@/components/site/media-frame";
import placeholder from "@/assets/article-placeholder.jpg";

export const Route = createFileRoute("/article/$id")({
  component: ArticlePage,
  notFoundComponent: () => (
    <SiteLayout>
      <Missing />
    </SiteLayout>
  ),
});

function ArticlePage() {
  const { id } = useParams({ from: "/article/$id" });
  const { data: article, isLoading } = useQuery({
    queryKey: ["article", id],
    queryFn: () => fetchArticle(id),
  });

  const recorded = useRef<string | null>(null);
  useEffect(() => {
    if (article && recorded.current !== article.id) {
      recorded.current = article.id;
      recordView({ id: article.id, category: article.category });
      recordPageView(article.category);
    }
  }, [article]);

  const { data: related = [] } = useQuery({
    queryKey: ["articles", "category", article?.category],
    queryFn: () => fetchByCategory(article!.category),
    enabled: !!article,
  });

  if (isLoading) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <div className="h-8 w-3/4 animate-pulse rounded bg-muted" />
          <div className="mt-6 aspect-[16/9] animate-pulse rounded-lg bg-muted" />
          <div className="mt-6 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-4 w-full animate-pulse rounded bg-muted" />
            ))}
          </div>
        </div>
      </SiteLayout>
    );
  }

  if (!article) {
    return (
      <SiteLayout>
        <Missing />
      </SiteLayout>
    );
  }

  const cat = CATEGORY_MAP[article.category];
  const more = related.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-8">
        <Link
          to={categoryPath(article.category)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" /> Back to {cat.label}
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest">
          <span className="rounded bg-primary px-2 py-0.5 text-primary-foreground">
            {cat.label}
          </span>
          {article.is_trending && (
            <span className="flex items-center gap-1 rounded bg-gold px-2 py-0.5 text-gold-foreground">
              <Flame className="size-3" /> Trending
            </span>
          )}
        </div>

        {/* Headline — always bold */}
        <h1 className="mt-3 font-display text-3xl font-black leading-tight sm:text-4xl">
          {article.title}
        </h1>

        <div className="mt-3 flex items-center gap-2 border-b border-border pb-5">
          <span className="text-sm text-muted-foreground">Published</span>
          <RelativeTime
            date={article.published_at}
            className="text-sm font-bold text-foreground"
          />
        </div>

        {article.excerpt && (
          <p className="mt-6 font-display text-xl font-medium italic text-foreground/80">
            {article.excerpt}
          </p>
        )}

        <ArticleBody article={article} />
      </article>

      {more.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="flex items-center gap-3 font-display text-2xl font-black">
            <span className="h-6 w-1.5 rounded bg-primary" />
            More in {cat.label}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </SiteLayout>
  );
}

function ArticleBody({ article }: { article: Article }) {
  const blocks = articleBlocks(article);

  // New multi-block stories.
  if (blocks.length > 0) {
    return (
      <div className="mt-6 space-y-6">
        {blocks.map((b, i) =>
          b.type === "media" ? (
            <MediaFrame
              key={i}
              src={b.url}
              kind={b.kind}
              alt={article.title}
              className="w-full rounded-lg"
              mediaClassName="rounded-lg"
            />
          ) : (
            <div key={i} className="prose-insider space-y-4 text-lg leading-relaxed text-foreground/90">
              {b.text.split(/\n{2,}/).map((para, j) => (
                <p key={j} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
          ),
        )}
      </div>
    );
  }

  // Legacy single-image + text stories.
  return (
    <>
      <MediaFrame
        src={article.image_url || placeholder}
        kind="image"
        alt={article.title}
        className="mt-6 aspect-[16/9] w-full rounded-lg"
      />
      <div className="prose-insider mt-6 space-y-4 text-lg leading-relaxed text-foreground/90">
        {article.content.split(/\n{2,}/).map((para, i) => (
          <p key={i} className="whitespace-pre-line">
            {para}
          </p>
        ))}
      </div>
    </>
  );
}

function Missing() {
  return (
    <div className="flex flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-black">Story not found</h1>
      <p className="max-w-md text-muted-foreground">
        Sorry, the mentioned news update is not available at the moment.
      </p>
      <Link
        to="/"
        className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
      >
        Back to Home
      </Link>
    </div>
  );
}
