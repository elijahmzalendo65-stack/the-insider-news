import { createFileRoute } from "@tanstack/react-router";
import { CategoryView } from "@/components/site/category-view";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Technology — The Insider" },
      {
        name: "description",
        content: "Technology and innovation news from Africa and around the world.",
      },
      { property: "og:title", content: "Technology — The Insider" },
      {
        property: "og:description",
        content: "Technology and innovation news from Africa and around the world.",
      },
    ],
  }),
  component: () => <CategoryView category="technology" />,
});
