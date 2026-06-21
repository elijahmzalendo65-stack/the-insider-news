import { i as __toESM } from "../_runtime.mjs";
import { i as cn, t as CATEGORIES } from "./utils-DOZGl9Qy.mjs";
import { a as require_react, o as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Search, d as Menu, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-layout-IGaxcJTu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var insider_hero_logo_png_asset_default = {
	version: 1,
	asset_id: "53737443-0ff0-4b82-b1b8-54626edf7f90",
	project_id: "d7c09dfa-ea08-46d5-8640-fdb087b98a20",
	url: "/__l5e/assets-v1/53737443-0ff0-4b82-b1b8-54626edf7f90/insider-hero-logo.png",
	r2_key: "a/v1/d7c09dfa-ea08-46d5-8640-fdb087b98a20/53737443-0ff0-4b82-b1b8-54626edf7f90/insider-hero-logo.png",
	original_filename: "insider-hero-logo.png",
	size: 34636,
	content_type: "image/jpeg",
	created_at: "2026-06-21T02:58:34Z"
};
function SiteHeader() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-50 bg-ink text-ink-foreground shadow-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-white/10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "flex items-center",
							onClick: () => setOpen(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: insider_hero_logo_png_asset_default.url,
								alt: "The Insider — News Beyond the Headlines",
								className: "h-12 w-auto sm:h-16",
								loading: "eager"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
							action: "/search",
							method: "get",
							className: "hidden flex-1 items-center md:flex md:max-w-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-foreground/50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "q",
									value: query,
									onChange: (e) => setQuery(e.target.value),
									placeholder: "Search news…",
									className: "w-full rounded-full border border-white/15 bg-white/5 py-2 pl-9 pr-4 text-sm text-ink-foreground placeholder:text-ink-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "rounded-md p-2 hover:bg-white/10 md:hidden",
							onClick: () => setOpen((o) => !o),
							"aria-label": "Toggle menu",
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "hidden md:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center gap-1 px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, {
						to: "/",
						exact: true,
						children: "Home"
					}), CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, {
						to: c.to,
						children: c.label
					}, c.slug))]
				})
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
					action: "/search",
					method: "get",
					className: "px-4 py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-foreground/50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "q",
							placeholder: "Search news…",
							className: "w-full rounded-full border border-white/15 bg-white/5 py-2 pl-9 pr-4 text-sm placeholder:text-ink-foreground/50 focus:outline-none"
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col px-2 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileItem, {
						to: "/",
						onClick: () => setOpen(false),
						children: "Home"
					}), CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileItem, {
						to: c.to,
						onClick: () => setOpen(false),
						children: c.label
					}, c.slug))]
				})]
			})
		]
	});
}
function NavItem({ to, children, exact }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		activeOptions: { exact },
		className: "relative px-4 py-3 text-sm font-semibold uppercase tracking-wide text-ink-foreground/80 transition-colors hover:text-ink-foreground",
		activeProps: { className: cn("text-ink-foreground after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-primary") },
		children
	});
}
function MobileItem({ to, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		onClick,
		className: "rounded-md px-3 py-2 text-base font-semibold text-ink-foreground/90 hover:bg-white/10",
		activeProps: { className: "text-primary" },
		children
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-16 bg-ink text-ink-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sm:col-span-2 md:col-span-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display text-2xl font-black",
						children: ["The ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary",
							children: "Insider"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xs text-sm text-ink-foreground/70",
						children: "Breaking news, trusted reporting and bold storytelling from Africa and the world."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-xs font-bold uppercase tracking-widest text-ink-foreground/60",
					children: "Sections"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "text-ink-foreground/80 hover:text-primary",
						children: "Home"
					}) }), CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: c.to,
						className: "text-ink-foreground/80 hover:text-primary",
						children: c.label
					}) }, c.slug))]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-xs font-bold uppercase tracking-widest text-ink-foreground/60",
					children: "Coverage"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-2 text-sm text-ink-foreground/80",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Breaking News" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Top Headlines" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Trending Stories" })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-xs font-bold uppercase tracking-widest text-ink-foreground/60",
					children: "About"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-ink-foreground/70",
					children: "News beyond the headlines — politics, business, technology and sports."
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-white/10 py-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mx-auto max-w-6xl px-4 text-xs text-ink-foreground/50",
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" The Insider. All rights reserved."
				]
			})
		})]
	});
}
function SiteLayout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { SiteLayout as t };
