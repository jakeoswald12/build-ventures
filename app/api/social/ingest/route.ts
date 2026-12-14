import { verifyGenerator } from "@/lib/social/auth";
import { BUCKET, Batch, Decision, History, db, ensureBucket, listDays, readJson, writeJson } from "@/lib/social/store";

/**
 * The generator's side door (GitHub Actions, verified by OIDC).
 *   GET                                  -> history + re-cut requests waiting to be made
 *   POST {action:"begin", paths:[...]}   -> signed upload URLs for media
 *   POST {action:"commit", batch, offered:[keys]} -> saves batch.json, records history
 */
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await verifyGenerator(req))) return new Response("unauthorized", { status: 401 });
  await ensureBucket();
  const history = await readJson<History>("state/history.json", { offered: {}, approved: {} });
  const recuts: { day: string; id: string; note?: string }[] = [];
  const batches: Record<string, Batch> = {};
  const today = new Date().toISOString().slice(0, 10);
  const days = await listDays();
  for (const day of days.filter((d) => d >= today).slice(0, 7)) {
    const dec = await readJson<Record<string, Decision>>(`days/${day}/decisions.json`, {});
    for (const [id, d] of Object.entries(dec)) if (d.status === "recut") recuts.push({ day, id, note: d.note });
    if (recuts.some((r) => r.day === day)) {
      const b = await readJson<Batch | null>(`days/${day}/batch.json`, null);
      if (b) batches[day] = b;
    }
  }
  return Response.json({ history, recuts, batches, days });
}

export async function POST(req: Request) {
  if (!(await verifyGenerator(req))) return new Response("unauthorized", { status: 401 });
  await ensureBucket();
  const body = await req.json();
  const store = db().storage.from(BUCKET);

  if (body.action === "begin") {
    const paths: string[] = (body.paths ?? []).filter((p: string) => /^days\/\d{4}-\d{2}-\d{2}\/[\w-]+\/v\d+\/[\w.-]+$/.test(p));
    const urls: Record<string, string> = {};
    for (const p of paths) {
      const { data, error } = await store.createSignedUploadUrl(p, { upsert: true });
      if (error || !data) return Response.json({ error: `${p}: ${error?.message}` }, { status: 500 });
      urls[p] = data.signedUrl;
    }
    return Response.json({ urls });
  }

  if (body.action === "commit") {
    const batch = body.batch as Batch;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(batch?.day ?? "")) return new Response("bad day", { status: 400 });
    await writeJson(`days/${batch.day}/batch.json`, batch);
    // a re-cut post goes back to pending
    const decPath = `days/${batch.day}/decisions.json`;
    const dec = await readJson<Record<string, Decision>>(decPath, {});
    let changed = false;
    for (const id of body.recut ?? []) {
      if (dec[id]?.status === "recut") { dec[id] = { status: "pending", note: dec[id].note, at: new Date().toISOString() }; changed = true; }
    }
    if (changed) await writeJson(decPath, dec);
    const history = await readJson<History>("state/history.json", { offered: {}, approved: {} });
    for (const k of body.offered ?? []) history.offered[k] = batch.day;
    await writeJson("state/history.json", history);
    return Response.json({ ok: true });
  }
  return new Response("unknown action", { status: 400 });
}
