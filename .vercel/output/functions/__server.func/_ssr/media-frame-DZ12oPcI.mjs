import { t as supabase } from "./client-BwnlZwWw.mjs";
import { i as cn } from "./utils-DOZGl9Qy.mjs";
import { o as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/media-frame-DZ12oPcI.js
var import_jsx_runtime = require_jsx_runtime();
/** Safely read the structured blocks off an article row. */
function articleBlocks(article) {
	const raw = article.blocks;
	if (!Array.isArray(raw)) return [];
	return raw.filter((b) => !!b && typeof b === "object" && (b.type === "text" || b.type === "media"));
}
/** First image used as the card / hero thumbnail. */
function articleThumb(article) {
	if (article.image_url) return article.image_url;
	return articleBlocks(article).find((b) => b.type === "media" && b.kind === "image")?.url ?? null;
}
async function fetchLatest(limit = 30) {
	const { data, error } = await supabase.from("articles").select("*").order("published_at", { ascending: false }).limit(limit);
	if (error) throw error;
	return data ?? [];
}
async function fetchByCategory(category) {
	const { data, error } = await supabase.from("articles").select("*").eq("category", category).order("published_at", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
async function fetchArticle(id) {
	const { data, error } = await supabase.from("articles").select("*").eq("id", id).maybeSingle();
	if (error) throw error;
	return data;
}
async function searchArticles(query) {
	const q = query.trim();
	if (!q) return [];
	const { data, error } = await supabase.from("articles").select("*").or(`title.ilike.%${q}%,excerpt.ilike.%${q}%,content.ilike.%${q}%`).order("published_at", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
async function recordView(article) {
	await supabase.from("article_views").insert({
		article_id: article.id,
		category: article.category
	});
}
/** Records a visit to a page bucket: "home" | category slug. */
async function recordPageView(page) {
	await supabase.from("page_views").insert({ page });
}
async function fetchPageViews(sinceDays = 7) {
	const since = /* @__PURE__ */ new Date();
	since.setDate(since.getDate() - (sinceDays - 1));
	since.setHours(0, 0, 0, 0);
	const { data, error } = await supabase.from("page_views").select("page, viewed_at").gte("viewed_at", since.toISOString()).order("viewed_at", { ascending: false });
	if (error) throw error;
	return data ?? [];
}
async function createArticle(input) {
	const content = input.blocks.filter((b) => b.type === "text").map((b) => b.text).join("\n\n");
	const firstImage = input.blocks.find((b) => b.type === "media" && b.kind === "image");
	const { data, error } = await supabase.from("articles").insert({
		title: input.title,
		excerpt: input.excerpt,
		category: input.category,
		region: "world",
		is_trending: input.is_trending,
		is_featured: input.is_featured,
		content: content || input.excerpt || input.title,
		image_url: firstImage?.url ?? null,
		blocks: input.blocks
	}).select("*").single();
	if (error) throw error;
	return data;
}
/** Toggle just the trending flag without touching the rest of the story. */
async function setTrending(id, trending) {
	const { error } = await supabase.from("articles").update({ is_trending: trending }).eq("id", id);
	if (error) throw error;
}
async function deleteArticle(id) {
	const { error } = await supabase.from("articles").delete().eq("id", id);
	if (error) throw error;
}
/** Uploads an image or video and returns a long-lived signed URL + kind. */
async function uploadMedia(file) {
	const kind = file.type.startsWith("video") ? "video" : "image";
	const ext = file.name.split(".").pop() || (kind === "video" ? "mp4" : "jpg");
	const path = `${crypto.randomUUID()}.${ext}`;
	const { error } = await supabase.storage.from("article-images").upload(path, file, {
		cacheControl: "31536000",
		upsert: false
	});
	if (error) throw error;
	const { data, error: signErr } = await supabase.storage.from("article-images").createSignedUrl(path, 3600 * 24 * 365);
	if (signErr) throw signErr;
	return {
		type: "media",
		kind,
		url: data.signedUrl
	};
}
/**
* Relative time formatting for The Insider.
*
* Rules (per product spec):
*  - Under 60s:  "1 second ago" ... "59 seconds ago"
*  - Under 60m:  "1 minute ago" ... "59 minutes ago"
*  - Under 24h:  "1 hour ago" ... "23 hours ago"
*  - 24h or more: absolute time, e.g. "11:00 AM, 17th June 2026"
*/
var MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
function ordinal(day) {
	const j = day % 10;
	const k = day % 100;
	if (j === 1 && k !== 11) return `${day}st`;
	if (j === 2 && k !== 12) return `${day}nd`;
	if (j === 3 && k !== 13) return `${day}rd`;
	return `${day}th`;
}
function formatAbsolute(date) {
	let hours = date.getHours();
	const minutes = date.getMinutes().toString().padStart(2, "0");
	const ampm = hours >= 12 ? "PM" : "AM";
	hours = hours % 12;
	if (hours === 0) hours = 12;
	return `${`${hours}:${minutes} ${ampm}`}, ${ordinal(date.getDate())} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}
function formatRelative(input) {
	const date = typeof input === "string" ? new Date(input) : input;
	const diffMs = Date.now() - date.getTime();
	const seconds = Math.max(0, Math.floor(diffMs / 1e3));
	if (seconds < 1) return "just now";
	if (seconds < 60) return `${seconds} second${seconds === 1 ? "" : "s"} ago`;
	const minutes = Math.floor(seconds / 60);
	if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
	const hours = Math.floor(minutes / 60);
	if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
	return formatAbsolute(date);
}
/** True while we should keep ticking (under 24h). */
function isRecent(input) {
	const date = typeof input === "string" ? new Date(input) : input;
	return Date.now() - date.getTime() < 1440 * 60 * 1e3;
}
var ti_badge_default = "/assets/ti-badge-nG_OAgr_.png";
/**
* Renders an image or video with the circular "Ti" brand badge automatically
* stamped in the bottom-right corner. Defaults to showing the full media
* (object-contain) so people's faces are never cut off.
*/
function MediaFrame({ src, kind = "image", alt = "", className, mediaClassName, badge = "md", controls = true, fit = "contain" }) {
	const fitClass = fit === "cover" ? "object-cover" : "object-contain";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("relative overflow-hidden bg-ink", className),
		children: [kind === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			src,
			controls,
			playsInline: true,
			className: cn("size-full", fitClass, mediaClassName)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt,
			loading: "lazy",
			className: cn("size-full", fitClass, mediaClassName)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: ti_badge_default,
			alt: "The Insider",
			className: cn("pointer-events-none absolute bottom-2 right-2 rounded-full opacity-95 shadow-lg", badge === "sm" ? "size-10" : badge === "lg" ? "size-20" : "size-14")
		})]
	});
}
//#endregion
export { deleteArticle as a, fetchLatest as c, isRecent as d, recordPageView as f, uploadMedia as g, setTrending as h, createArticle as i, fetchPageViews as l, searchArticles as m, articleBlocks as n, fetchArticle as o, recordView as p, articleThumb as r, fetchByCategory as s, MediaFrame as t, formatRelative as u };
