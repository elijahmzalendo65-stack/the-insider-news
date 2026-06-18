import { i as __toESM } from "../_runtime.mjs";
import { i as fetchByCategory, l as recordView, r as fetchArticle } from "./time-nrEp98Ti.mjs";
import { i as categoryPath, n as CATEGORY_MAP, r as REGION_LABEL } from "./utils-Drr_FRLk.mjs";
import { a as require_jsx_runtime, n as useQuery, o as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link, v as useParams } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as Flame, y as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Missing } from "./article._id-GCA8_dmq.mjs";
import { t as SiteLayout } from "./site-layout-oq6CVkax.mjs";
import { n as RelativeTime, t as ArticleCard } from "./article-card-C-sQJZlc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/article._id-BlwFoCGg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ArticlePage() {
	const { id } = useParams({ from: "/article/$id" });
	const { data: article, isLoading } = useQuery({
		queryKey: ["article", id],
		queryFn: () => fetchArticle(id)
	});
	const recorded = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (article && recorded.current !== article.id) {
			recorded.current = article.id;
			recordView({
				id: article.id,
				category: article.category
			});
		}
	}, [article]);
	const { data: related = [] } = useQuery({
		queryKey: [
			"articles",
			"category",
			article?.category
		],
		queryFn: () => fetchByCategory(article.category),
		enabled: !!article
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-3/4 animate-pulse rounded bg-muted" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 aspect-[16/9] animate-pulse rounded-lg bg-muted" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 space-y-3",
				children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-full animate-pulse rounded bg-muted" }, i))
			})
		]
	}) });
	if (!article) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Missing, {}) });
	const cat = CATEGORY_MAP[article.category];
	const more = related.filter((a) => a.id !== article.id).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto max-w-3xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: categoryPath(article.category),
				className: "inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }),
					" Back to ",
					cat.label
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded bg-primary px-2 py-0.5 text-primary-foreground",
						children: cat.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: REGION_LABEL[article.region]
					}),
					article.is_trending && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1 rounded bg-gold px-2 py-0.5 text-gold-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-3" }), " Trending"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-3xl font-black leading-tight sm:text-4xl",
				children: article.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-center gap-2 border-b border-border pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted-foreground",
					children: "Published"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RelativeTime, {
					date: article.published_at,
					className: "text-sm font-bold text-foreground"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: article.image_url || "/assets/article-placeholder-DRqUl8JD.jpg",
				alt: article.title,
				width: 1024,
				height: 576,
				className: "mt-6 aspect-[16/9] w-full rounded-lg object-cover"
			}),
			article.excerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 font-display text-xl font-medium italic text-foreground/80",
				children: article.excerpt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "prose-insider mt-6 space-y-4 text-lg leading-relaxed text-foreground/90",
				children: article.content.split(/\n{2,}/).map((para, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "whitespace-pre-line",
					children: para
				}, i))
			})
		]
	}), more.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			className: "flex items-center gap-3 font-display text-2xl font-black",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-6 w-1.5 rounded bg-primary" }),
				"More in ",
				cat.label
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: more.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleCard, { article: a }, a.id))
		})]
	})] });
}
//#endregion
export { ArticlePage as component };
