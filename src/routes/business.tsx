import { createFileRoute } from "@tanstack/react-router";
import { CategoryView } from "@/components/site/category-view";

export const Route = createFileRoute("/business")({
  head: () => ({
    meta: [
      { title: "Business — The Insider" },
      {
        name: "description",
        content: "Business and economy news from Africa and the global market.",
      },
      { property: "og:title", content: "Business — The Insider" },
      {
        property: "og:description",
        content: "Business and economy news from Africa and the global market.",
      },
    ],
  }),
  component: () => <CategoryView category="business" />,
});
