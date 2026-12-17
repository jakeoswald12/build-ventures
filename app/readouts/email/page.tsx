import { notFound } from "next/navigation";
import { TopBar } from "@/components/readouts/Readout";
import s from "@/components/readouts/readouts.module.css";
import {
  FROM,
  REPLY_TO,
  buildHeadsUp,
  buildWeeklyEmail,
} from "@/lib/readouts/email";
import {
  PROJECTS,
  getRecipient,
  latestWeek,
  publishedWeeks,
} from "@/lib/readouts/registry";

type Props = { searchParams: Promise<{ r?: string; w?: string; h?: string }> };

/* What one recipient's email looks like. Links point at this deployment so they work in the preview. */
export default async function EmailPreview({ searchParams }: Props) {
  const { r, w, h } = await searchParams;
  const viewer = getRecipient(r);
  if (!viewer) notFound();
  const week = w === undefined ? latestWeek(PROJECTS[0])?.n : Number(w);
  if (!week) notFound();
  const email =
    h === "48" || h === "24"
      ? buildHeadsUp(viewer, h === "48" ? 48 : 24, week, "")
      : !h && publishedWeeks(PROJECTS[0]).some((x) => x.n === week)
        ? buildWeeklyEmail(viewer, week, "")
        : undefined;
  if (!email) notFound();

  return (
    <main className={s.page}>
      <TopBar right="Email preview" />
      <section className={s.section} style={{ paddingTop: 32 }}>
        <h1 className={s.h2}>Email preview · Not sent</h1>
        <div
          className={s.tableWrap}
          style={{ padding: 0, overflowWrap: "anywhere" }}
        >
          <div
            style={{
              padding: "16px 20px",
              borderBottom: "1px solid var(--line)",
              fontSize: 14,
              display: "grid",
              gap: 4,
            }}
          >
            <div>
              <span className={s.muted}>From</span> {FROM}
            </div>
            <div>
              <span className={s.muted}>Reply-to</span> {REPLY_TO}
            </div>
            <div>
              <span className={s.muted}>To</span> {viewer.name} &lt;{email.to}
              &gt;
            </div>
            <div style={{ fontWeight: 650, fontSize: 17, marginTop: 6 }}>
              {email.subject}
            </div>
          </div>
          <div
            style={{
              background: "#fff",
              padding: "28px 24px",
              fontFamily: "Helvetica, Arial, sans-serif",
              fontSize: 16,
              lineHeight: 1.5,
              color: "#0e0e0c",
            }}
          >
            <div style={{ maxWidth: 560 }}>
              <div
                style={{
                  fontFamily: "var(--display)",
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: 30,
                  lineHeight: 1,
                  marginBottom: 24,
                }}
              >
                BUILD
              </div>
              <p style={{ margin: "0 0 20px" }}>{email.intro}</p>
              <div style={{ display: "grid", gap: 10, margin: "0 0 24px" }}>
                {email.links.map((l) =>
                  l.href ? (
                    <a
                      key={l.label}
                      href={l.href}
                      style={{
                        display: "block",
                        padding: "14px 16px",
                        border: "1px solid #d9d7d0",
                        borderRadius: 10,
                        color: "#0e0e0c",
                        fontWeight: 600,
                        textDecoration: "underline",
                        textUnderlineOffset: 3,
                      }}
                    >
                      {l.label}
                    </a>
                  ) : (
                    <div
                      key={l.label}
                      style={{
                        padding: "14px 16px",
                        border: "1px dashed #d9d7d0",
                        borderRadius: 10,
                        color: "#5b5a54",
                      }}
                    >
                      {l.label} <span style={{ fontSize: 13 }}>({l.note})</span>
                    </div>
                  ),
                )}
              </div>
              <p style={{ margin: 0, color: "#5b5a54", fontSize: 14 }}>
                {email.outro}
              </p>
              <p style={{ margin: "24px 0 0", color: "#a3a19a", fontSize: 12 }}>
                Build Ventures · Georgetown, Texas
              </p>
            </div>
          </div>
        </div>
        <p className={s.sub} style={{ marginTop: 12 }}>
          These links are private to the recipient. Please don’t forward them.
        </p>
      </section>
    </main>
  );
}
