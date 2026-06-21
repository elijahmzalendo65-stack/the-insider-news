import { i as __toESM } from "../_runtime.mjs";
import { a as require_react, n as useQuery, o as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { m as searchArticles } from "./media-frame-DZ12oPcI.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Search, l as SearchX } from "../_libs/lucide-react.mjs";
import { t as SiteLayout } from "./site-layout-IGaxcJTu.mjs";
import { t as ArticleCard } from "./article-card-D6uSCcw2.mjs";
import { t as Route } from "./search-D9n6AvUk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-BgUPgaSI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SearchPage() {
	const { q } = Route.useSearch();
	const navigate = useNavigate();
	const [input, setInput] = (0, import_react.useState)(q);
	const { data: results = [], isLoading } = useQuery({
		queryKey: ["search", q],
		queryFn: () => searchArticles(q),
		enabled: q.trim().length > 0
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-black",
				children: "Search News"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-5 flex max-w-2xl items-center gap-2",
				onSubmit: (e) => {
					e.preventDefault();
					navigate({
						to: "/search",
						search: { q: input }
					});
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: input,
						onChange: (e) => setInput(e.target.value),
						placeholder: "Search the kind of news you want…",
						className: "w-full rounded-full border border-input bg-card py-3 pl-12 pr-4 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90",
					children: "Search"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: q.trim().length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "Type a topic above to find news stories."
				}) : isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "Searching…"
				}) : results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchX, { className: "size-10 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-md font-display text-lg font-semibold",
						children: "Sorry, the mentioned news update is not available at the moment."
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-5 text-sm font-semibold text-muted-foreground",
					children: [
						results.length,
						" result",
						results.length === 1 ? "" : "s",
						" for \"",
						q,
						"\""
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: results.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleCard, { article: a }, a.id))
				})] })
			})
		]
	}) });
}
//#endregion
export { SearchPage as component };
