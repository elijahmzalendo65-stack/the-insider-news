import { i as __toESM } from "../_runtime.mjs";
import { a as fetchLatest } from "./time-nrEp98Ti.mjs";
import { n as CATEGORY_MAP, r as REGION_LABEL } from "./utils-Drr_FRLk.mjs";
import { a as require_jsx_runtime, n as useQuery, o as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Newspaper, o as Search, v as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as SiteLayout } from "./site-layout-oq6CVkax.mjs";
import { n as RelativeTime, t as ArticleCard } from "./article-card-C-sQJZlc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Cyfmr0En.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var newspaper_hero_default = "/assets/newspaper-hero-Dm-XuPMG.jpg";
function HomePage() {
	const { data: articles = [], isLoading } = useQuery({
		queryKey: ["articles", "latest"],
		queryFn: () => fetchLatest(30)
	});
	const featured = articles.find((a) => a.is_featured) ?? articles[0];
	const rest = articles.filter((a) => a.id !== featured?.id);
	const headlines = rest.slice(0, 5);
	const latest = rest.slice(0, 9);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSearch, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
						className: "mt-4 space-y-4",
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
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Latest News" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: latest.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleCard, { article: a }, a.id))
				})]
			})
		] })
	})] });
}
function HeroSearch() {
	const [q, setQ] = (0, import_react.useState)("");
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-ink text-ink-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl px-4 py-12 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold uppercase tracking-[0.3em] text-primary",
					children: "Stay Informed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-3xl font-black leading-tight sm:text-5xl",
					children: "The story behind the headline."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-ink-foreground/70",
					children: "Search breaking news across politics, business, technology and sports."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mx-auto mt-6 flex max-w-xl items-center gap-2",
					onSubmit: (e) => {
						e.preventDefault();
						navigate({
							to: "/search",
							search: { q }
						});
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-foreground/50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search the kind of news you want…",
							className: "w-full rounded-full border border-white/15 bg-white/5 py-3 pl-12 pr-4 text-ink-foreground placeholder:text-ink-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Search"
					})]
				})
			]
		})
	});
}
function FeaturedArticle({ article }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "group relative overflow-hidden rounded-xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/article/$id",
			params: { id: article.id },
			className: "block",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "aspect-[16/9] overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: article.image_url || "/assets/article-placeholder-DRqUl8JD.jpg",
						alt: article.title,
						width: 1024,
						height: 576,
						className: "size-full object-cover transition-transform duration-500 group-hover:scale-105"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-0 p-6 text-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-primary px-2 py-0.5",
								children: CATEGORY_MAP[article.category].label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: REGION_LABEL[article.region] })]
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
					src: newspaper_hero_default,
					alt: "The Insider newspaper",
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/auth",
				className: "inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90",
				children: ["Admin Login ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
			})
		]
	});
}
//#endregion
export { HomePage as component };
