"use client";

import { useState } from "react";
import type { Decision, Post } from "@/lib/social/store";
import s from "./desk.module.css";

export type DeskPost = Post & { urls: string[]; decision: Decision };

const FORMAT: Record<Post["format"], string> = { reel: "Hype reel", quote: "Quote carousel", feature: "Builder feature" };
const STATUS: Record<Decision["status"], string> = { pending: "Waiting", approved: "Approved", rejected: "Rejected", recut: "Re-cut requested", posted: "Posted" };

function niceDay(d: string) {
  return new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}

export function Desk({ day, today, days, events, posts }: { day: string; today: string; days: string[]; events: string[]; posts: DeskPost[] }) {
  const [state, setState] = useState<Record<string, Decision>>(Object.fromEntries(posts.map((p) => [p.id, p.decision])));
  const approved = posts.filter((p) => ["approved", "posted"].includes(state[p.id]?.status));

  async function decide(id: string, status: Decision["status"], note?: string) {
    const prev = state[id];
    setState((x) => ({ ...x, [id]: { status, note, at: new Date().toISOString() } }));
    const r = await fetch("/api/social/decide", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ day, id, status, note }) });
    if (!r.ok) { setState((x) => ({ ...x, [id]: prev })); alert("Couldn't save that. Try again."); }
  }

  return (
    <main className={s.page}>
      <header className={s.head}>
        <div>
          <div className={s.kick}>Build Ventures · Instagram desk</div>
          <h1 className={s.h1}>{niceDay(day)}</h1>
          <p className={s.muted}>
            {day > today ? "Options for tomorrow and beyond. " : day === today ? "Today's options. " : "Past day. "}
            {events.length ? <>Event: <b>{events.join(", ")}</b>. </> : null}
            {approved.length} approved of {posts.length}.
          </p>
        </div>
        <nav className={s.days}>
          {days.map((d) => (
            <a key={d} href={`?day=${d}`} className={d === day ? s.dayOn : s.day}>{d.slice(5)}</a>
          ))}
        </nav>
      </header>

      {(["reel", "quote", "feature"] as const).map((fmt) => (
        <section key={fmt} className={s.section}>
          <h2 className={s.h2}>{FORMAT[fmt]}s</h2>
          <div className={s.grid}>
            {posts.filter((p) => p.format === fmt).map((p) => (
              <Card key={p.id} p={p} d={state[p.id]} decide={decide} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

function Card({ p, d, decide }: { p: DeskPost; d: Decision; decide: (id: string, st: Decision["status"], note?: string) => void }) {
  const [i, setI] = useState(0);
  const [note, setNote] = useState("");
  const [askNote, setAskNote] = useState(false);
  const [msg, setMsg] = useState("");
  const isVideo = p.format === "reel";
  const st = d?.status ?? "pending";

  async function copyCaption() {
    await navigator.clipboard.writeText(p.caption);
    setMsg("Caption copied.");
  }
  async function share() {
    try {
      const files = await Promise.all(p.urls.map(async (u, k) => {
        const b = await (await fetch(u)).blob();
        const name = isVideo ? `${p.id}.mp4` : `${p.id}-${k + 1}.jpg`;
        return new File([b], name, { type: b.type || (isVideo ? "video/mp4" : "image/jpeg") });
      }));
      if (navigator.canShare?.({ files })) {
        await navigator.clipboard.writeText(p.caption).catch(() => {});
        await navigator.share({ files });
        setMsg("Caption is on your clipboard. In Instagram, add the song, paste the caption, post.");
      } else {
        files.forEach((f) => { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); });
        setMsg("Downloaded. Open Instagram, add the song, paste the caption.");
      }
    } catch { setMsg(""); }
  }

  return (
    <article className={`${s.card} ${s["st_" + st]}`}>
      <div className={s.media}>
        {isVideo ? (
          <video src={p.urls[0]} controls playsInline loop muted preload="metadata" className={s.video} />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.urls[i]} alt={`${p.title}, slide ${i + 1}`} className={s.slide} onClick={() => setI((i + 1) % p.urls.length)} />
            <div className={s.dots}>
              {p.urls.map((_, k) => <button key={k} aria-label={`Slide ${k + 1}`} className={k === i ? s.dotOn : s.dot} onClick={() => setI(k)} />)}
            </div>
          </>
        )}
      </div>
      <div className={s.body}>
        <div className={s.row}>
          <span className={s.status}>{STATUS[st]}</span>
          {p.event && <span className={s.event}>{p.event}</span>}
          {p.version > 1 && <span className={s.muted}>take {p.version}</span>}
        </div>
        <h3 className={s.h3}>{p.title}</h3>
        <p className={s.song}>♪ {p.song.title} — {p.song.artist}<br /><span className={s.muted}>{p.cue}</span></p>
        <details className={s.details}>
          <summary>Caption & credits</summary>
          <pre className={s.caption}>{p.caption}</pre>
          {p.credits?.length ? <p className={s.muted}>Footage: {p.credits.join("; ")}</p> : null}
          <p className={s.muted}>{p.why}</p>
        </details>

        {st === "approved" || st === "posted" ? (
          <div className={s.kit}>
            <button className={s.btn} onClick={share}>Share to Instagram</button>
            <button className={s.btnGhost} onClick={copyCaption}>Copy caption</button>
            {st === "approved"
              ? <button className={s.btnGhost} onClick={() => decide(p.id, "posted")}>Mark posted</button>
              : <button className={s.btnGhost} onClick={() => decide(p.id, "approved")}>Undo posted</button>}
            <button className={s.link} onClick={() => decide(p.id, "pending")}>Undo approval</button>
          </div>
        ) : (
          <div className={s.actions}>
            <button className={s.btn} onClick={() => decide(p.id, "approved")}>Approve</button>
            <button className={s.btnGhost} onClick={() => decide(p.id, st === "rejected" ? "pending" : "rejected")}>{st === "rejected" ? "Undo reject" : "Reject"}</button>
            {st === "recut"
              ? <button className={s.link} onClick={() => decide(p.id, "pending")}>Cancel re-cut</button>
              : <button className={s.btnGhost} onClick={() => setAskNote(!askNote)}>Re-cut</button>}
          </div>
        )}
        {askNote && st !== "recut" && (
          <div className={s.noteBox}>
            <input className={s.input} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional: what to change" />
            <button className={s.btn} onClick={() => { decide(p.id, "recut", note); setAskNote(false); }}>Send</button>
          </div>
        )}
        {st === "recut" && d.note ? <p className={s.muted}>Note: {d.note}</p> : null}
        {msg && <p className={s.msg}>{msg}</p>}
      </div>
    </article>
  );
}
