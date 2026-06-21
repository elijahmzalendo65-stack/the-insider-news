import { i as __toESM } from "../_runtime.mjs";
import { n as CATEGORY_MAP } from "./utils-DOZGl9Qy.mjs";
import { a as require_react, n as useQuery, o as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as recordPageView, s as fetchByCategory } from "./media-frame-DZ12oPcI.mjs";
import { g as Flame, u as Newspaper, v as Clock } from "../_libs/lucide-react.mjs";
import { t as SiteLayout } from "./site-layout-IGaxcJTu.mjs";
import { t as ArticleCard } from "./article-card-D6uSCcw2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/category-view-De9vpfiD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CategoryView({ category }) {
	const meta = CATEGORY_MAP[category];
	const { data: articles = [], isLoading } = useQuery({
		queryKey: [
			"articles",
			"category",
			category
		],
		queryFn: () => fetchByCategory(category)
	});
	(0, import_react.useEffect)(() => {
		recordPageView(category);
	}, [category]);
	const trending = articles.filter((a) => a.is_trending);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "bg-ink text-ink-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold uppercase tracking-[0.3em] text-primary",
					children: meta.tagline
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl font-black sm:text-5xl",
					children: meta.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-ink-foreground/70",
					children: meta.blurb
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : articles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { label: meta.label }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-12",
			children: [trending.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-5" }),
				title: `Trending in ${meta.label}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, { articles: trending.slice(0, 6) })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-5" }),
				title: `Latest ${meta.label} News`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid, { articles })
			})]
		})
	})] });
}
function Section({ icon, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
		className: "flex items-center gap-2 font-display text-2xl font-black",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-primary",
			children: icon
		}), title]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-5",
		children
	})] });
}
function Grid({ articles }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
		children: articles.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleCard, { article: a }, a.id))
	});
}
function Loading() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
		children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 animate-pulse rounded-lg border border-border bg-muted" }, i))
	});
}
function Empty({ label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-3 py-20 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, { className: "size-10 text-muted-foreground" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "font-display text-xl font-bold",
				children: [
					"No ",
					label,
					" stories yet"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-muted-foreground",
				children: "Our newsroom hasn't published in this section yet. Please check back soon."
			})
		]
	});
}
//#endregion
export { CategoryView as t };
