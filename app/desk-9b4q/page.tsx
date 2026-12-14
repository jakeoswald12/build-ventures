import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { deskAuthed, deskLogin, deskPasswordSet } from "@/lib/social/auth";
import { Batch, Decision, listDays, mediaPath, readJson, signedUrls, storageReady } from "@/lib/social/store";
import { Desk, type DeskPost } from "./Desk";
import s from "./desk.module.css";

/**
 * The desk: Jake's unlisted review page for the Instagram machine. Never linked, never
 * indexed, behind the review password. Each day holds nine options for that day's posts.
 */
export const metadata: Metadata = { title: "Desk", robots: { index: false, follow: false, nocache: true } };
export const dynamic = "force-dynamic";

async function login(form: FormData) {
  "use server";
  const ok = await deskLogin(String(form.get("password") ?? ""));
  redirect(ok ? "/desk-9b4q" : "/desk-9b4q?wrong=1");
}

function chicagoToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());
}

export default async function DeskPage({ searchParams }: { searchParams: Promise<{ day?: string; wrong?: string }> }) {
  const sp = await searchParams;
  if (!(await deskAuthed())) {
    return (
      <main className={s.page}>
        <form action={login} className={s.login}>
          <h1 className={s.h1}>Desk</h1>
          <input className={s.input} type="password" name="password" placeholder="Password" autoFocus />
          {sp.wrong && (deskPasswordSet()
            ? <p className={s.muted}>That&rsquo;s not it.</p>
            : <p className={s.muted}>No desk password is set on this deployment (DESK_PASSWORD in Vercel, Production).</p>)}
          <button className={s.btn}>Enter</button>
        </form>
      </main>
    );
  }

  if (!storageReady()) {
    return (
      <main className={s.page}>
        <h1 className={s.h1}>Desk</h1>
        <p className={s.muted}>Storage isn&rsquo;t connected yet. This deployment has no NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY, so the generator can&rsquo;t upload posts and there&rsquo;s nothing to show.</p>
      </main>
    );
  }
  const days = await listDays();
  const today = chicagoToday();
  const upcoming = days.filter((d) => d > today).sort();
  const day = sp.day && days.includes(sp.day) ? sp.day : upcoming[0] ?? days[0];
  if (!day) {
    return <main className={s.page}><h1 className={s.h1}>Desk</h1><p className={s.muted}>No batches yet. The first one lands after the next generator run.</p></main>;
  }
  const batch = await readJson<Batch | null>(`days/${day}/batch.json`, null);
  const decisions = await readJson<Record<string, Decision>>(`days/${day}/decisions.json`, {});
  const paths = (batch?.posts ?? []).flatMap((p) => p.media.map((m) => mediaPath(day, p.id, p.version ?? 1, m)));
  const urls = await signedUrls(paths);
  const posts: DeskPost[] = (batch?.posts ?? []).map((p) => ({
    ...p,
    urls: p.media.map((m) => urls[mediaPath(day, p.id, p.version ?? 1, m)] ?? ""),
    decision: decisions[p.id] ?? { status: "pending", at: "" },
  }));
  return <Desk day={day} today={today} days={days.slice(0, 21)} events={batch?.events ?? []} posts={posts} />;
}
