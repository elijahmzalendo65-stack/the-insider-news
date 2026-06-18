import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react, r as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { c as HeadContent, d as Outlet, f as lazyRouteComponent, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$11 } from "./search-B9MdoM4y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BGshBRdW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-Duga9IFr.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$10 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "The Insider — Breaking News from Africa & the World" },
			{
				name: "description",
				content: "The Insider delivers breaking news, politics, business, technology and sports from Africa and around the world."
			},
			{
				name: "author",
				content: "The Insider"
			},
			{
				property: "og:title",
				content: "The Insider"
			},
			{
				property: "og:description",
				content: "Breaking news, trusted reporting and bold storytelling."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800;900&family=Source+Sans+3:wght@400;500;600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$10.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			position: "top-center"
		})]
	});
}
var $$splitComponentImporter$7 = () => import("./technology-DFXMFKvi.mjs");
var Route$9 = createFileRoute("/technology")({
	head: () => ({ meta: [
		{ title: "Technology — The Insider" },
		{
			name: "description",
			content: "Technology and innovation news from Africa and around the world."
		},
		{
			property: "og:title",
			content: "Technology — The Insider"
		},
		{
			property: "og:description",
			content: "Technology and innovation news from Africa and around the world."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./sports-CgZY5ewp.mjs");
var Route$8 = createFileRoute("/sports")({
	head: () => ({ meta: [
		{ title: "Sports — The Insider" },
		{
			name: "description",
			content: "Sports news and results from Africa and international competition."
		},
		{
			property: "og:title",
			content: "Sports — The Insider"
		},
		{
			property: "og:description",
			content: "Sports news and results from Africa and international competition."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var BASE_URL = "";
var Route$7 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	const xml = [
		`<?xml version="1.0" encoding="UTF-8"?>`,
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
		...[
			{
				path: "/",
				changefreq: "hourly",
				priority: "1.0"
			},
			{
				path: "/politics",
				changefreq: "hourly",
				priority: "0.9"
			},
			{
				path: "/business",
				changefreq: "hourly",
				priority: "0.9"
			},
			{
				path: "/technology",
				changefreq: "hourly",
				priority: "0.9"
			},
			{
				path: "/sports",
				changefreq: "hourly",
				priority: "0.9"
			}
		].map((e) => [
			`  <url>`,
			`    <loc>${BASE_URL}${e.path}</loc>`,
			e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
			e.priority ? `    <priority>${e.priority}</priority>` : null,
			`  </url>`
		].filter(Boolean).join("\n")),
		`</urlset>`
	].join("\n");
	return new Response(xml, { headers: {
		"Content-Type": "application/xml",
		"Cache-Control": "public, max-age=3600"
	} });
} } } });
var $$splitComponentImporter$5 = () => import("./politics-UXGr7OE2.mjs");
var Route$6 = createFileRoute("/politics")({
	head: () => ({ meta: [
		{ title: "Politics — The Insider" },
		{
			name: "description",
			content: "Latest political news and trending stories from Africa and the world."
		},
		{
			property: "og:title",
			content: "Politics — The Insider"
		},
		{
			property: "og:description",
			content: "Latest political news and trending stories from Africa and the world."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./business-Cm3Z7nnh.mjs");
var Route$5 = createFileRoute("/business")({
	head: () => ({ meta: [
		{ title: "Business — The Insider" },
		{
			name: "description",
			content: "Business and economy news from Africa and the global market."
		},
		{
			property: "og:title",
			content: "Business — The Insider"
		},
		{
			property: "og:description",
			content: "Business and economy news from Africa and the global market."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./auth-vruht2bP.mjs");
var Route$4 = createFileRoute("/auth")({
	ssr: false,
	head: () => ({ meta: [{ title: "Admin Login — The Insider" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./admin-r5IkzYNz.mjs");
var Route$3 = createFileRoute("/admin")({
	ssr: false,
	head: () => ({ meta: [{ title: "Admin Dashboard — The Insider" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./routes-Cyfmr0En.mjs");
var Route$2 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "The Insider — Breaking News from Africa & the World" },
		{
			name: "description",
			content: "The Insider delivers breaking news, politics, business, technology and sports from Africa and around the world."
		},
		{
			property: "og:title",
			content: "The Insider — Breaking News"
		},
		{
			property: "og:description",
			content: "Breaking news, trusted reporting and bold storytelling."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitNotFoundComponentImporter = () => import("./article._id-DkTrJGbj.mjs");
var $$splitComponentImporter = () => import("./article._id-BlwFoCGg.mjs");
var Route$1 = createFileRoute("/article/$id")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
var ADMIN_EMAIL = "elijahmzalendo659@gmail.com";
var ADMIN_PASSWORD = "happymood";
/**
* Idempotently provisions the single administrator account for The Insider.
* Safe to call repeatedly: it only ever touches the one fixed admin address
* and never returns any sensitive data.
*/
var Route = createFileRoute("/api/public/setup-admin")({ server: { handlers: { POST: async () => {
	try {
		const { supabaseAdmin } = await import("./client.server-D1oHePJa.mjs");
		const { data: list, error: listErr } = await supabaseAdmin.auth.admin.listUsers({
			page: 1,
			perPage: 200
		});
		if (listErr) throw listErr;
		let user = list.users.find((u) => u.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase());
		if (!user) {
			const { data: created, error: createErr } = await supabaseAdmin.auth.admin.createUser({
				email: ADMIN_EMAIL,
				password: ADMIN_PASSWORD,
				email_confirm: true
			});
			if (createErr) throw createErr;
			user = created.user ?? void 0;
		}
		if (user) await supabaseAdmin.from("user_roles").upsert({
			user_id: user.id,
			role: "admin"
		}, {
			onConflict: "user_id,role",
			ignoreDuplicates: true
		});
		return new Response(JSON.stringify({ ok: true }), { headers: { "Content-Type": "application/json" } });
	} catch (err) {
		console.error("setup-admin error", err);
		return new Response(JSON.stringify({ ok: false }), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
} } } });
var TechnologyRoute = Route$9.update({
	id: "/technology",
	path: "/technology",
	getParentRoute: () => Route$10
});
var SportsRoute = Route$8.update({
	id: "/sports",
	path: "/sports",
	getParentRoute: () => Route$10
});
var SitemapDotxmlRoute = Route$7.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$10
});
var SearchRoute = Route$11.update({
	id: "/search",
	path: "/search",
	getParentRoute: () => Route$10
});
var PoliticsRoute = Route$6.update({
	id: "/politics",
	path: "/politics",
	getParentRoute: () => Route$10
});
var BusinessRoute = Route$5.update({
	id: "/business",
	path: "/business",
	getParentRoute: () => Route$10
});
var AuthRoute = Route$4.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$10
});
var AdminRoute = Route$3.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$10
});
var rootRouteChildren = {
	IndexRoute: Route$2.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$10
	}),
	AdminRoute,
	AuthRoute,
	BusinessRoute,
	PoliticsRoute,
	SearchRoute,
	SitemapDotxmlRoute,
	SportsRoute,
	TechnologyRoute,
	ArticleIdRoute: Route$1.update({
		id: "/article/$id",
		path: "/article/$id",
		getParentRoute: () => Route$10
	}),
	ApiPublicSetupAdminRoute: Route.update({
		id: "/api/public/setup-admin",
		path: "/api/public/setup-admin",
		getParentRoute: () => Route$10
	})
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
