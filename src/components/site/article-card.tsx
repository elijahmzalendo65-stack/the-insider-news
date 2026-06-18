import { Link } from "@tanstack/react-router";
import { Flame } from "lucide-react";
import type { Article } from "@/lib/news";
import { CATEGORY_MAP, REGION_LABEL } from "@/lib/categories";
import { RelativeTime } from "./relative-time";
import placeholder from "@/assets/article-placeholder.jpg";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  variant?: "default" | "horizontal" | "compact";
}

export function ArticleCard({ article, variant = "default" }: ArticleCardProps) {
  const cat = CATEGORY_MAP[article.category];
  const img = article.image_url || placeholder;

  if (variant === "compact") {
    return (
      <article className="group flex gap-3 border-b border-border pb-4 last:border-0">
        <Link
          to="/article/$id"
          params={{ id: article.id }}
          className="relative size-20 shrink-0 overflow-hidden rounded-md"
        >
          <img
            src={img}
            alt={article.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <div className="min-w-0">
          <CategoryTag article={article} />
          <Link to="/article/$id" params={{ id: article.id }}>
            <h3 className="mt-1 line-clamp-2 font-display text-base font-bold leading-snug group-hover:text-primary">
              {article.title}
            </h3>
          </Link>
          <RelativeTime
            date={article.published_at}
            className="mt-1 block text-xs font-semibold text-muted-foreground"
          />
        </div>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group grid gap-4 overflow-hidden rounded-lg border border-border bg-card sm:grid-cols-[40%_1fr]">
        <Link
          to="/article/$id"
          params={{ id: article.id }}
          className="relative aspect-[16/10] overflow-hidden sm:aspect-auto"
        >
          <img
            src={img}
            alt={article.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {article.is_trending && <TrendingBadge />}
        </Link>
        <div className="flex flex-col justify-center gap-2 p-4 sm:pr-6">
          <CategoryTag article={article} />
          <Link to="/article/$id" params={{ id: article.id }}>
            <h3 className="font-display text-xl font-bold leading-tight group-hover:text-primary">
              {article.title}
            </h3>
          </Link>
          {article.excerpt && (
            <p className="line-clamp-2 text-sm text-muted-foreground">{article.excerpt}</p>
          )}
          <RelativeTime
            date={article.published_at}
            className="text-xs font-bold uppercase tracking-wide text-foreground/70"
          />
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg">
      <Link
        to="/article/$id"
        params={{ id: article.id }}
        className="relative aspect-[16/10] overflow-hidden"
      >
        <img
          src={img}
          alt={article.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {article.is_trending && <TrendingBadge />}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <CategoryTag article={article} />
        <Link to="/article/$id" params={{ id: article.id }} className="flex-1">
          <h3 className="font-display text-lg font-bold leading-snug group-hover:text-primary">
            {article.title}
          </h3>
        </Link>
        {article.excerpt && (
          <p className="line-clamp-2 text-sm text-muted-foreground">{article.excerpt}</p>
        )}
        <RelativeTime
          date={article.published_at}
          className="text-xs font-bold uppercase tracking-wide text-foreground/70"
        />
      </div>
    </article>
  );
}

function CategoryTag({ article }: { article: Article }) {
  return (
    <div className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest">
      <span className="text-primary">{CATEGORY_MAP[article.category].label}</span>
      <span className="text-muted-foreground">·</span>
      <span className="text-muted-foreground">{REGION_LABEL[article.region]}</span>
    </div>
  );
}

function TrendingBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "absolute left-3 top-3 flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[0.65rem] font-black uppercase tracking-wide text-gold-foreground shadow",
        className,
      )}
    >
      <Flame className="size-3" /> Trending
    </span>
  );
}
