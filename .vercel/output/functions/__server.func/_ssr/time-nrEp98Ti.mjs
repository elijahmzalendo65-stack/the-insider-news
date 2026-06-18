import { t as supabase } from "./client-BwnlZwWw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/time-nrEp98Ti.js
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
async function createArticle(input) {
	const { data, error } = await supabase.from("articles").insert(input).select("*").single();
	if (error) throw error;
	return data;
}
async function deleteArticle(id) {
	const { error } = await supabase.from("articles").delete().eq("id", id);
	if (error) throw error;
}
async function uploadArticleImage(file) {
	const ext = file.name.split(".").pop() || "jpg";
	const path = `${crypto.randomUUID()}.${ext}`;
	const { error } = await supabase.storage.from("article-images").upload(path, file, {
		cacheControl: "31536000",
		upsert: false
	});
	if (error) throw error;
	const { data, error: signErr } = await supabase.storage.from("article-images").createSignedUrl(path, 3600 * 24 * 365);
	if (signErr) throw signErr;
	return data.signedUrl;
}
async function fetchViews(sinceDays = 7) {
	const since = /* @__PURE__ */ new Date();
	since.setDate(since.getDate() - (sinceDays - 1));
	since.setHours(0, 0, 0, 0);
	const { data, error } = await supabase.from("article_views").select("category, viewed_at, article_id").gte("viewed_at", since.toISOString()).order("viewed_at", { ascending: false });
	if (error) throw error;
	return data ?? [];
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
//#endregion
export { fetchLatest as a, isRecent as c, uploadArticleImage as d, fetchByCategory as i, recordView as l, deleteArticle as n, fetchViews as o, fetchArticle as r, formatRelative as s, createArticle as t, searchArticles as u };
