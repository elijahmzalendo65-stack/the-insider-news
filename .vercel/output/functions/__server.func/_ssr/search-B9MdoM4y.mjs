import { f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as stringType, n as zodValidator, r as objectType, t as fallback } from "../_libs/tanstack__zod-adapter+zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-B9MdoM4y.js
var $$splitComponentImporter = () => import("./search-BKss86Gq.mjs");
var searchSchema = objectType({ q: fallback(stringType(), "").default("") });
var Route = createFileRoute("/search")({
	validateSearch: zodValidator(searchSchema),
	head: () => ({ meta: [{ title: "Search — The Insider" }, {
		name: "description",
		content: "Search news stories on The Insider."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
