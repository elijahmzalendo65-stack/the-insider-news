import { createFileRoute } from "@tanstack/react-router";
import { CategoryView } from "@/components/site/category-view";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News — The Insider" },
      {
        name: "description",
        content: "Top breaking news and the latest headlines from The Insider — news beyond the headlines.",
      },
      { property: "og:title", content: "News — The Insider" },
      {
        property: "og:description",
        content: "Top breaking news and the latest headlines from The Insider.",
      },
    ],
  }),
  component: () => <CategoryView category="news" />,
});
