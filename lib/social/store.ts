import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Storage for the Instagram post machine ("the desk"). Everything lives in one private
 * Supabase Storage bucket, as JSON plus media, so no database tables are needed:
 *   days/<day>/batch.json          the nine options the generator made for that day
 *   days/<day>/decisions.json      Jake's approve / reject / re-cut calls
 *   days/<day>/<post>/v<n>/<file>  media
 *   state/history.json             what was offered when, so the generator rotates
 */
export const BUCKET = "social";

export type Decision = { status: "pending" | "approved" | "rejected" | "recut" | "posted"; note?: string; at: string };
export type Post = {
  id: string; format: "reel" | "quote" | "feature"; title: string; caption: string;
  song: { title: string; artist: string }; cue: string; why: string; event?: string | null;
  source?: string; day: string; media: string[]; version: number; duration?: number; credits?: string[];
};
export type Batch = { day: string; generated: string; events: string[]; posts: Post[] };

export const storageReady = () =>
  Boolean((process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL ?? "").trim() && (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim());

export function db() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL ?? "").trim();
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim();
  if (!url || !key) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

export async function ensureBucket() {
  const s = db().storage;
  const { data } = await s.getBucket(BUCKET);
  if (!data) await s.createBucket(BUCKET, { public: false, fileSizeLimit: "50MB" });
}

export async function readJson<T>(path: string, fallback: T): Promise<T> {
  const { data, error } = await db().storage.from(BUCKET).download(path);
  if (error || !data) return fallback;
  try { return JSON.parse(await data.text()) as T; } catch { return fallback; }
}

export async function writeJson(path: string, value: unknown) {
  const body = new Blob([JSON.stringify(value, null, 1)], { type: "application/json" });
  const { error } = await db().storage.from(BUCKET).upload(path, body, { upsert: true, contentType: "application/json", cacheControl: "0" });
  if (error) throw new Error(`write ${path}: ${error.message}`);
}

export const mediaPath = (day: string, post: string, version: number, file: string) => `days/${day}/${post}/v${version}/${file}`;

export async function listDays(): Promise<string[]> {
  const { data } = await db().storage.from(BUCKET).list("days", { limit: 1000, sortBy: { column: "name", order: "desc" } });
  return (data ?? []).map((d) => d.name).filter((n) => /^\d{4}-\d{2}-\d{2}$/.test(n)).sort().reverse();
}

export async function signedUrls(paths: string[], seconds = 60 * 60 * 6) {
  if (!paths.length) return {} as Record<string, string>;
  const { data } = await db().storage.from(BUCKET).createSignedUrls(paths, seconds);
  const out: Record<string, string> = {};
  for (const d of data ?? []) if (d.path && d.signedUrl) out[d.path] = d.signedUrl;
  return out;
}

export type History = { offered: Record<string, string>; approved: Record<string, string> };
