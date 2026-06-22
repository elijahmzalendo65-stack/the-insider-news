export type CategorySlug = "news" | "politics" | "business" | "technology" | "sports";
export type Region = "africa" | "world";

export type CategoryPath = "/news" | "/politics" | "/business" | "/technology" | "/sports";

export interface CategoryMeta {
  slug: CategorySlug;
  to: CategoryPath;
  label: string;
  tagline: string;
  blurb: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "news",
    to: "/news",
    label: "News",
    tagline: "The stories that matter",
    blurb: "Top breaking news and the latest headlines across every beat — news beyond the headlines.",
  },
  {
    slug: "politics",
    to: "/politics",
    label: "Politics",
    tagline: "Power, policy & the people",
    blurb: "The latest political developments and trending stories across Africa and the world.",
  },
  {
    slug: "business",
    to: "/business",
    label: "Business",
    tagline: "Markets, money & movers",
    blurb: "Business and economy headlines shaping Africa and the global market.",
  },
  {
    slug: "technology",
    to: "/technology",
    label: "Technology",
    tagline: "Innovation & the future",
    blurb: "Technology breakthroughs and digital trends from Africa and around the world.",
  },
  {
    slug: "sports",
    to: "/sports",
    label: "Sports",
    tagline: "The thrill of the game",
    blurb: "Sports headlines and results from African and international competition.",
  },
];

export const CATEGORY_MAP: Record<CategorySlug, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c]),
) as Record<CategorySlug, CategoryMeta>;

export function categoryPath(slug: CategorySlug): CategoryPath {
  return CATEGORY_MAP[slug].to;
}

export const REGION_LABEL: Record<Region, string> = {
  africa: "Africa",
  world: "World",
};
