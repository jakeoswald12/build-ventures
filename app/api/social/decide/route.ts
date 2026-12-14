import { deskAuthed } from "@/lib/social/auth";
import { Batch, Decision, History, readJson, writeJson } from "@/lib/social/store";

/** Jake's call on one option: approve, reject, ask for a re-cut, or mark it posted. */
export const dynamic = "force-dynamic";
const STATUSES = new Set(["pending", "approved", "rejected", "recut", "posted"]);

export async function POST(req: Request) {
  if (!(await deskAuthed())) return new Response("unauthorized", { status: 401 });
  const { day, id, status, note } = await req.json();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !/^[\w-]+$/.test(id) || !STATUSES.has(status)) return new Response("bad request", { status: 400 });
  const path = `days/${day}/decisions.json`;
  const dec = await readJson<Record<string, Decision>>(path, {});
  dec[id] = { status, note: typeof note === "string" ? note.slice(0, 500) : dec[id]?.note, at: new Date().toISOString() };
  await writeJson(path, dec);
  if (status === "approved") {  // the generator leans toward what gets approved
    const batch = await readJson<Batch | null>(`days/${day}/batch.json`, null);
    const src = batch?.posts.find((p) => p.id === id)?.source;
    if (src) {
      const h = await readJson<History>("state/history.json", { offered: {}, approved: {} });
      h.approved[src] = day; await writeJson("state/history.json", h);
    }
  }
  return Response.json({ ok: true, decision: dec[id] });
}
