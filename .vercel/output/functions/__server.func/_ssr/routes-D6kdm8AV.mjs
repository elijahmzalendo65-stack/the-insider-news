import { i as __toESM } from "../_runtime.mjs";
import { n as CATEGORY_MAP } from "./utils-DOZGl9Qy.mjs";
import { a as require_react, n as useQuery, o as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { c as fetchLatest, f as recordPageView, r as articleThumb, t as MediaFrame } from "./media-frame-DZ12oPcI.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as Flame, u as Newspaper } from "../_libs/lucide-react.mjs";
import { t as SiteLayout } from "./site-layout-IGaxcJTu.mjs";
import { n as RelativeTime, t as ArticleCard } from "./article-card-D6uSCcw2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D6kdm8AV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	const { data: articles = [], isLoading } = useQuery({
		queryKey: ["articles", "latest"],
		queryFn: () => fetchLatest(30)
	});
	(0, import_react.useEffect)(() => {
		recordPageView("home");
	}, []);
	const featured = articles.find((a) => a.is_featured) ?? articles[0];
	const rest = articles.filter((a) => a.id !== featured?.id);
	const trending = articles.filter((a) => a.is_trending);
	const headlines = articles;
	const latest = (trending.length > 0 ? trending : rest).slice(0, 9);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingHero, {
		trending,
		loading: isLoading
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-6xl px-4",
		children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingState, {}) : articles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyNewsroom, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-6 py-8 lg:grid-cols-[1.6fr_1fr]",
				children: [featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedArticle, { article: featured }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						small: true,
						children: "Top Headlines"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 max-h-[34rem] space-y-4 overflow-y-auto pr-1",
						children: headlines.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleCard, {
							article: a,
							variant: "compact"
						}, a.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewspaperStrip, { articles: rest.slice(0, 4) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "py-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: trending.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: ["Latest News ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-5 text-gold" })]
				}) : "Latest News" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: latest.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleCard, { article: a }, a.id))
				})]
			})
		] })
	})] });
}
function TrendingHero({ trending, loading }) {
	const [index, setIndex] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (trending.length <= 1) return;
		const timer = setInterval(() => {
			setIndex((i) => (i + 1) % trending.length);
		}, 5e3);
		return () => clearInterval(timer);
	}, [trending.length]);
	(0, import_react.useEffect)(() => {
		if (index >= trending.length) setIndex(0);
	}, [trending.length, index]);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto aspect-[16/9] max-w-6xl animate-pulse bg-white/5 sm:aspect-[21/9]" })
	});
	if (trending.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-ink text-ink-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-16 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-8 text-gold" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-black",
					children: "No trending stories yet"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-ink-foreground/70",
					children: "Trending news will appear here as a rolling showcase."
				})
			]
		})
	});
	const current = trending[Math.min(index, trending.length - 1)];
	const thumb = articleThumb(current);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-6xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/article/$id",
				params: { id: current.id },
				className: "group block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaFrame, {
						src: thumb || "/assets/article-placeholder-DRqUl8JD.jpg",
						kind: "image",
						alt: current.title,
						className: "aspect-[16/10] w-full animate-in fade-in duration-700 sm:aspect-[21/9]",
						badge: "lg"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 rounded bg-gold px-2 py-0.5 text-gold-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-3" }), " Trending"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded bg-primary px-2 py-0.5",
									children: CATEGORY_MAP[current.category].label
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 max-w-3xl font-display text-2xl font-black leading-tight sm:text-4xl",
								children: current.title
							}),
							current.excerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 line-clamp-2 max-w-2xl text-sm text-white/80 sm:text-base",
								children: current.excerpt
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RelativeTime, {
								date: current.published_at,
								className: "mt-3 inline-block text-xs font-bold uppercase tracking-wide text-white/90"
							})
						]
					})
				]
			}, current.id), trending.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute right-4 top-4 z-10 flex gap-1.5",
				children: trending.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setIndex(i),
					"aria-label": `Show trending story ${i + 1}`,
					className: `h-2 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-2 bg-white/50 hover:bg-white/80"}`
				}, t.id))
			})]
		})
	});
}
function FeaturedArticle({ article }) {
	const thumb = articleThumb(article);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "group relative overflow-hidden rounded-xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/article/$id",
			params: { id: article.id },
			className: "block",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaFrame, {
					src: thumb || "/assets/article-placeholder-DRqUl8JD.jpg",
					kind: "image",
					alt: article.title,
					className: "aspect-[16/9]",
					mediaClassName: "transition-transform duration-500 group-hover:scale-105"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute inset-x-0 bottom-0 p-6 text-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-primary px-2 py-0.5",
								children: CATEGORY_MAP[article.category].label
							}), article.is_trending && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 rounded bg-gold px-2 py-0.5 text-gold-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-3" }), " Trending"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-2xl font-black leading-tight sm:text-3xl",
							children: article.title
						}),
						article.excerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 line-clamp-2 max-w-2xl text-sm text-white/80",
							children: article.excerpt
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RelativeTime, {
							date: article.published_at,
							className: "mt-3 inline-block text-xs font-bold uppercase tracking-wide text-white/90"
						})
					]
				})
			]
		})
	});
}
function NewspaperStrip({ articles }) {
	if (articles.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "overflow-hidden rounded-xl bg-ink text-ink-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 md:grid-cols-[45%_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-48",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: articleThumb(articles[0]) || "/assets/article-placeholder-DRqUl8JD.jpg",
					alt: articles[0].title,
					loading: "lazy",
					className: "size-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-transparent to-ink md:to-ink" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-center gap-4 p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold uppercase tracking-[0.3em]",
						children: "From the Press"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-white/10",
					children: articles.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "py-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/article/$id",
							params: { id: a.id },
							className: "group flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-2xl font-black text-primary/80",
								children: String(i + 1).padStart(2, "0")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold leading-snug group-hover:text-primary",
								children: a.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RelativeTime, {
								date: a.published_at,
								className: "text-xs text-ink-foreground/60"
							})] })]
						})
					}, a.id))
				})]
			})]
		})
	});
}
function SectionTitle({ children, small }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
		className: `flex items-center gap-3 font-display font-black ${small ? "text-lg" : "text-2xl"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-6 w-1.5 rounded bg-primary" }), children]
	});
}
function LoadingState() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-3",
		children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "animate-pulse rounded-lg border border-border bg-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aspect-[16/10] rounded-t-lg bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-20 rounded bg-muted" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-full rounded bg-muted" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-2/3 rounded bg-muted" })
				]
			})]
		}, i))
	});
}
function EmptyNewsroom() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-4 py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, { className: "size-12 text-muted-foreground" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-bold",
				children: "No stories published yet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-muted-foreground",
				children: "The Insider newsroom is just getting started. Check back soon for breaking news."
			})
		]
	});
}
//#endregion
export { HomePage as component };
