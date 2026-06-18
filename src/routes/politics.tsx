import { createFileRoute } from "@tanstack/react-router";
import { CategoryView } from "@/components/site/category-view";

export const Route = createFileRoute("/politics")({
  head: () => ({
    meta: [
      { title: "Politics — The Insider" },
      {
        name: "description",
        content: "Latest political news and trending stories from Africa and the world.",
      },
      { property: "og:title", content: "Politics — The Insider" },
      {
        property: "og:description",
        content: "Latest political news and trending stories from Africa and the world.",
      },
    ],
  }),
  component: () => <CategoryView category="politics" />,
});
