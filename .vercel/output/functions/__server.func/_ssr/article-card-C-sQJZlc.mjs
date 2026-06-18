import { i as __toESM } from "../_runtime.mjs";
import { c as isRecent, s as formatRelative } from "./time-nrEp98Ti.mjs";
import { a as cn, n as CATEGORY_MAP, r as REGION_LABEL } from "./utils-Drr_FRLk.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as Flame } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/article-card-C-sQJZlc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Live-updating timestamp. Counts up "1 second ago" -> "5 minutes ago" -> ...
* and switches to an absolute date ("11:00 AM, 17th June 2026") after 24h.
*/
function RelativeTime({ date, className }) {
	const [, setTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!isRecent(date)) return;
		const interval = setInterval(() => setTick((t) => t + 1), 1e3);
		return () => clearInterval(interval);
	}, [date]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
		dateTime: date,
		className,
		children: formatRelative(date)
	});
}
function ArticleCard({ article, variant = "default" }) {
	CATEGORY_MAP[article.category];
	const img = article.image_url || "/assets/article-placeholder-DRqUl8JD.jpg";
	if (variant === "compact") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex gap-3 border-b border-border pb-4 last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/article/$id",
			params: { id: article.id },
			className: "relative size-20 shrink-0 overflow-hidden rounded-md",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: img,
				alt: article.title,
				loading: "lazy",
				className: "size-full object-cover transition-transform duration-300 group-hover:scale-105"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTag, { article }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/article/$id",
					params: { id: article.id },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-1 line-clamp-2 font-display text-base font-bold leading-snug group-hover:text-primary",
						children: article.title
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RelativeTime, {
					date: article.published_at,
					className: "mt-1 block text-xs font-semibold text-muted-foreground"
				})
			]
		})]
	});
	if (variant === "horizontal") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group grid gap-4 overflow-hidden rounded-lg border border-border bg-card sm:grid-cols-[40%_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/article/$id",
			params: { id: article.id },
			className: "relative aspect-[16/10] overflow-hidden sm:aspect-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: img,
				alt: article.title,
				loading: "lazy",
				className: "size-full object-cover transition-transform duration-500 group-hover:scale-105"
			}), article.is_trending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingBadge, {})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col justify-center gap-2 p-4 sm:pr-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTag, { article }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/article/$id",
					params: { id: article.id },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl font-bold leading-tight group-hover:text-primary",
						children: article.title
					})
				}),
				article.excerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "line-clamp-2 text-sm text-muted-foreground",
					children: article.excerpt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RelativeTime, {
					date: article.published_at,
					className: "text-xs font-bold uppercase tracking-wide text-foreground/70"
				})
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/article/$id",
			params: { id: article.id },
			className: "relative aspect-[16/10] overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: img,
				alt: article.title,
				loading: "lazy",
				className: "size-full object-cover transition-transform duration-500 group-hover:scale-105"
			}), article.is_trending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingBadge, {})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-2 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTag, { article }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/article/$id",
					params: { id: article.id },
					className: "flex-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold leading-snug group-hover:text-primary",
						children: article.title
					})
				}),
				article.excerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "line-clamp-2 text-sm text-muted-foreground",
					children: article.excerpt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RelativeTime, {
					date: article.published_at,
					className: "text-xs font-bold uppercase tracking-wide text-foreground/70"
				})
			]
		})]
	});
}
function CategoryTag({ article }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-primary",
				children: CATEGORY_MAP[article.category].label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted-foreground",
				children: "·"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted-foreground",
				children: REGION_LABEL[article.region]
			})
		]
	});
}
function TrendingBadge({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("absolute left-3 top-3 flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[0.65rem] font-black uppercase tracking-wide text-gold-foreground shadow", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-3" }), " Trending"]
	});
}
//#endregion
export { RelativeTime as n, ArticleCard as t };
