import { f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as stringType, n as zodValidator, r as objectType, t as fallback } from "../_libs/tanstack__zod-adapter+zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-D9n6AvUk.js
var $$splitComponentImporter = () => import("./search-BgUPgaSI.mjs");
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
