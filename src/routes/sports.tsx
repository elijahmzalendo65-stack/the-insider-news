import { createFileRoute } from "@tanstack/react-router";
import { CategoryView } from "@/components/site/category-view";

export const Route = createFileRoute("/sports")({
  head: () => ({
    meta: [
      { title: "Sports — The Insider" },
      {
        name: "description",
        content: "Sports news and results from Africa and international competition.",
      },
      { property: "og:title", content: "Sports — The Insider" },
      {
        property: "og:description",
        content: "Sports news and results from Africa and international competition.",
      },
    ],
  }),
  component: () => <CategoryView category="sports" />,
});
