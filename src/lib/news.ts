import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import type { CategorySlug } from "./categories";
import tiBadge from "@/assets/ti-badge.png";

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

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Permanently burns the circular "Ti" brand watermark into the bottom-right
 * corner of an uploaded image so it survives downloading/saving. Returns the
 * watermarked file. Falls back to the original file if compositing fails.
 */
async function burnWatermark(file: File): Promise<File> {
  try {
    const objectUrl = URL.createObjectURL(file);
    const [photo, badge] = await Promise.all([
      loadImage(objectUrl),
      loadImage(tiBadge),
    ]);
    URL.revokeObjectURL(objectUrl);

    const canvas = document.createElement("canvas");
    canvas.width = photo.naturalWidth;
    canvas.height = photo.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    ctx.drawImage(photo, 0, 0);
    const size = Math.round(Math.min(canvas.width, canvas.height) * 0.16);
    const margin = Math.round(size * 0.3);
    ctx.drawImage(
      badge,
      canvas.width - size - margin,
      canvas.height - size - margin,
      size,
      size,
    );

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/jpeg", 0.92),
    );
    if (!blob) return file;
    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.jpg`, {
      type: "image/jpeg",
    });
  } catch {
    return file;
  }
}

/**
 * Permanently burns the circular "Ti" brand watermark into an uploaded video
 * by re-encoding it through a canvas + MediaRecorder pipeline. The badge is
 * drawn into the bottom-right of every frame and the original audio is kept,
 * so the watermark survives downloading/saving. Falls back to the original
 * file if the browser can't re-encode (older browsers, decode errors, etc.).
 */
async function burnVideoWatermark(file: File): Promise<File> {
  try {
    if (typeof MediaRecorder === "undefined") return file;

    const video = document.createElement("video");
    video.muted = false;
    video.playsInline = true;
    video.preload = "auto";
    video.src = URL.createObjectURL(file);
    await new Promise<void>((resolve, reject) => {
      video.onloadedmetadata = () => resolve();
      video.onerror = () => reject(new Error("video decode failed"));
    });

    const w = video.videoWidth;
    const h = video.videoHeight;
    if (!w || !h) {
      URL.revokeObjectURL(video.src);
      return file;
    }

    const badge = await loadImage(tiBadge);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      URL.revokeObjectURL(video.src);
      return file;
    }

    const canvasStream = canvas.captureStream(30);
    const mixed = new MediaStream();
    canvasStream.getVideoTracks().forEach((t) => mixed.addTrack(t));

    type Capturable = HTMLVideoElement & {
      captureStream?: () => MediaStream;
      mozCaptureStream?: () => MediaStream;
    };
    const cap = video as Capturable;
    const elementStream = cap.captureStream?.() ?? cap.mozCaptureStream?.();
    elementStream?.getAudioTracks().forEach((t) => mixed.addTrack(t));

    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus")
      ? "video/webm;codecs=vp9,opus"
      : "video/webm";
    const recorder = new MediaRecorder(mixed, { mimeType });
    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    const recorded = new Promise<Blob>((resolve) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: "video/webm" }));
    });

    const size = Math.round(Math.min(w, h) * 0.16);
    const margin = Math.round(size * 0.3);
    let raf = 0;
    const draw = () => {
      ctx.drawImage(video, 0, 0, w, h);
      ctx.drawImage(badge, w - size - margin, h - size - margin, size, size);
      raf = requestAnimationFrame(draw);
    };

    recorder.start();
    video.onended = () => {
      cancelAnimationFrame(raf);
      if (recorder.state !== "inactive") recorder.stop();
    };
    await video.play();
    draw();

    const blob = await recorded;
    cancelAnimationFrame(raf);
    URL.revokeObjectURL(video.src);
    if (!blob.size) return file;
    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.webm`, {
      type: "video/webm",
    });
  } catch {
    return file;
  }
}

/** Uploads an image or video and returns a long-lived signed URL + kind. */
export async function uploadMedia(file: File): Promise<MediaBlock> {
  const kind: MediaKind = file.type.startsWith("video") ? "video" : "image";
  // Both images and videos get the "Ti" watermark permanently baked in so it
  // can't be removed by saving/downloading the file.
  const toUpload =
    kind === "image" ? await burnWatermark(file) : await burnVideoWatermark(file);
  const ext = toUpload.name.split(".").pop() || (kind === "video" ? "webm" : "jpg");
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from("article-images")
    .upload(path, toUpload, { cacheControl: "31536000", upsert: false });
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
