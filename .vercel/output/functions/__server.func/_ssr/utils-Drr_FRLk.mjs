import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/utils-Drr_FRLk.js
var CATEGORIES = [
	{
		slug: "politics",
		to: "/politics",
		label: "Politics",
		tagline: "Power, policy & the people",
		blurb: "The latest political developments and trending stories across Africa and the world."
	},
	{
		slug: "business",
		to: "/business",
		label: "Business",
		tagline: "Markets, money & movers",
		blurb: "Business and economy headlines shaping Africa and the global market."
	},
	{
		slug: "technology",
		to: "/technology",
		label: "Technology",
		tagline: "Innovation & the future",
		blurb: "Technology breakthroughs and digital trends from Africa and around the world."
	},
	{
		slug: "sports",
		to: "/sports",
		label: "Sports",
		tagline: "The thrill of the game",
		blurb: "Sports headlines and results from African and international competition."
	}
];
var CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));
function categoryPath(slug) {
	return CATEGORY_MAP[slug].to;
}
var REGION_LABEL = {
	africa: "Africa",
	world: "World"
};
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
export { cn as a, categoryPath as i, CATEGORY_MAP as n, REGION_LABEL as r, CATEGORIES as t };
