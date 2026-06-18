import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search, SearchX } from "lucide-react";
import { searchArticles } from "@/lib/news";
import { SiteLayout } from "@/components/site/site-layout";
import { ArticleCard } from "@/components/site/article-card";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/search")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Search — The Insider" },
      { name: "description", content: "Search news stories on The Insider." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const [input, setInput] = useState(q);

  const { data: results = [], isLoading } = useQuery({
    queryKey: ["search", q],
    queryFn: () => searchArticles(q),
    enabled: q.trim().length > 0,
  });

  return (
    <SiteLayout>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-3xl font-black">Search News</h1>
        <form
          className="mt-5 flex max-w-2xl items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/search", search: { q: input } });
          }}
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search the kind of news you want…"
              className="w-full rounded-full border border-input bg-card py-3 pl-12 pr-4 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90"
          >
            Search
          </button>
        </form>

        <div className="mt-8">
          {q.trim().length === 0 ? (
            <p className="text-muted-foreground">Type a topic above to find news stories.</p>
          ) : isLoading ? (
            <p className="text-muted-foreground">Searching…</p>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
              <SearchX className="size-10 text-muted-foreground" />
              <p className="max-w-md font-display text-lg font-semibold">
                Sorry, the mentioned news update is not available at the moment.
              </p>
            </div>
          ) : (
            <>
              <p className="mb-5 text-sm font-semibold text-muted-foreground">
                {results.length} result{results.length === 1 ? "" : "s"} for "{q}"
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </SiteLayout>
  );
}
