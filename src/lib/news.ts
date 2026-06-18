import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import type { CategorySlug, Region } from "./categories";

export type Article = Tables<"articles">;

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

export async function recordView(article: Pick<Article, "id" | "category">): Promise<void> {
  await supabase.from("article_views").insert({
    article_id: article.id,
    category: article.category,
  });
}

export interface ArticleInput {
  title: string;
  excerpt: string;
  content: string;
  image_url: string | null;
  category: CategorySlug;
  region: Region;
  is_trending: boolean;
  is_featured: boolean;
}

export async function createArticle(input: ArticleInput): Promise<Article> {
  const { data, error } = await supabase
    .from("articles")
    .insert(input)
    .select("*")
    .single();
  if (error) throw error;
  return data;
}

export async function deleteArticle(id: string): Promise<void> {
  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (error) throw error;
}

export async function uploadArticleImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop() || "jpg";
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from("article-images")
    .upload(path, file, { cacheControl: "31536000", upsert: false });
  if (error) throw error;
  // Private bucket: store a long-lived signed URL (1 year) so images render publicly.
  const { data, error: signErr } = await supabase.storage
    .from("article-images")
    .createSignedUrl(path, 60 * 60 * 24 * 365);
  if (signErr) throw signErr;
  return data.signedUrl;
}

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
