import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import type { CategorySlug } from "./categories";

export type Article = Tables<"articles">;

/* ---------------- Content blocks ---------------- */

export type MediaKind = "image" | "video";

export interface MediaBlock {
  type: "media";
  kind: MediaKind;
  url: string;
}

export interface TextBlock {
  type: "text";
  text: string;
}

export type ContentBlock = MediaBlock | TextBlock;

/** Safely read the structured blocks off an article row. */
export function articleBlocks(article: Article): ContentBlock[] {
  const raw = article.blocks as unknown;
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (b): b is ContentBlock =>
      !!b &&
      typeof b === "object" &&
      ((b as ContentBlock).type === "text" || (b as ContentBlock).type === "media"),
  );
}

/** First image used as the card / hero thumbnail. */
export function articleThumb(article: Article): string | null {
  if (article.image_url) return article.image_url;
  const media = articleBlocks(article).find(
    (b): b is MediaBlock => b.type === "media" && b.kind === "image",
  );
  return media?.url ?? null;
}

/* ---------------- Reads ---------------- */

export async function fetchLatest(limit = 30): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

export async function fetchByCategory(category: CategorySlug): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("category", category)
    .order("published_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchArticle(id: string): Promise<Article | null> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function searchArticles(query: string): Promise<Article[]> {
  const q = query.trim();
  if (!q) return [];
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .or(`title.ilike.%${q}%,excerpt.ilike.%${q}%,content.ilike.%${q}%`)
    .order("published_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

/* ---------------- View tracking ---------------- */

export async function recordView(article: Pick<Article, "id" | "category">): Promise<void> {
  await supabase.from("article_views").insert({
    article_id: article.id,
    category: article.category,
  });
}

/** Records a visit to a page bucket: "home" | category slug. */
export async function recordPageView(page: string): Promise<void> {
  await supabase.from("page_views").insert({ page });
}

export interface PageViewRow {
  page: string;
  viewed_at: string;
}

export async function fetchPageViews(sinceDays = 7): Promise<PageViewRow[]> {
  const since = new Date();
  since.setDate(since.getDate() - (sinceDays - 1));
  since.setHours(0, 0, 0, 0);
  const { data, error } = await supabase
    .from("page_views")
    .select("page, viewed_at")
    .gte("viewed_at", since.toISOString())
    .order("viewed_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as PageViewRow[];
}

/* ---------------- Writes (admin) ---------------- */

export interface ArticleInput {
  title: string;
  excerpt: string;
  category: CategorySlug;
  is_trending: boolean;
  is_featured: boolean;
  blocks: ContentBlock[];
}

export async function createArticle(input: ArticleInput): Promise<Article> {
  // Derive searchable text + a thumbnail from the structured blocks.
  const content = input.blocks
    .filter((b): b is TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("\n\n");
  const firstImage = input.blocks.find(
    (b): b is MediaBlock => b.type === "media" && b.kind === "image",
  );

  const { data, error } = await supabase
    .from("articles")
    .insert({
      title: input.title,
      excerpt: input.excerpt,
      category: input.category,
      region: "world",
      is_trending: input.is_trending,
      is_featured: input.is_featured,
      content: content || input.excerpt || input.title,
      image_url: firstImage?.url ?? null,
      blocks: input.blocks as unknown as Tables<"articles">["blocks"],
    })
    .select("*")
    .single();
  if (error) throw error;
  return data;
}

export interface ArticleUpdate {
  title: string;
  excerpt: string;
  category: CategorySlug;
  is_trending: boolean;
  is_featured: boolean;
  blocks: ContentBlock[];
}

export async function updateArticle(id: string, input: ArticleUpdate): Promise<void> {
  const content = input.blocks
    .filter((b): b is TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("\n\n");
  const firstImage = input.blocks.find(
    (b): b is MediaBlock => b.type === "media" && b.kind === "image",
  );
  const { error } = await supabase
    .from("articles")
    .update({
      title: input.title,
      excerpt: input.excerpt,
      category: input.category,
      is_trending: input.is_trending,
      is_featured: input.is_featured,
      content: content || input.excerpt || input.title,
      image_url: firstImage?.url ?? null,
      blocks: input.blocks as unknown as Tables<"articles">["blocks"],
    })
    .eq("id", id);
  if (error) throw error;
}

/** Toggle just the trending flag without touching the rest of the story. */
export async function setTrending(id: string, trending: boolean): Promise<void> {
  const { error } = await supabase
    .from("articles")
    .update({ is_trending: trending })
    .eq("id", id);
  if (error) throw error;
}

export async function deleteArticle(id: string): Promise<void> {
  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (error) throw error;
}

/** Uploads an image or video and returns a long-lived signed URL + kind. */
export async function uploadMedia(file: File): Promise<MediaBlock> {
  const kind: MediaKind = file.type.startsWith("video") ? "video" : "image";
  const ext = file.name.split(".").pop() || (kind === "video" ? "mp4" : "jpg");
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from("article-images")
    .upload(path, file, { cacheControl: "31536000", upsert: false });
  if (error) throw error;
  const { data, error: signErr } = await supabase.storage
    .from("article-images")
    .createSignedUrl(path, 60 * 60 * 24 * 365);
  if (signErr) throw signErr;
  return { type: "media", kind, url: data.signedUrl };
}

/* ---------------- Article traffic (admin) ---------------- */

export interface ViewRow {
  category: CategorySlug;
  viewed_at: string;
  article_id: string;
}

export async function fetchViews(sinceDays = 7): Promise<ViewRow[]> {
  const since = new Date();
  since.setDate(since.getDate() - (sinceDays - 1));
  since.setHours(0, 0, 0, 0);
  const { data, error } = await supabase
    .from("article_views")
    .select("category, viewed_at, article_id")
    .gte("viewed_at", since.toISOString())
    .order("viewed_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as ViewRow[];
}
