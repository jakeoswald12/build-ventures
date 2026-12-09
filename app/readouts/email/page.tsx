import { notFound } from "next/navigation";
import { TopBar } from "@/components/readouts/Readout";
import s from "@/components/readouts/readouts.module.css";
import {
  FROM,
  REPLY_TO,
  buildHeadsUp,
  buildWeeklyEmail,
} from "@/lib/readouts/email";
import { PROJECTS, getRecipient, latestWeek } from "@/lib/readouts/registry";

type Props = { searchParams: Promise<{ r?: string; w?: string; h?: string }> };

/* What one recipient's email looks like. Links point at this deployment so they work in the preview. */
export default async function EmailPreview({ searchParams }: Props) {
  const { r, w, h } = await searchParams;
  const viewer = getRecipient(r);
  if (!viewer) notFound();
  const week = Number(w) || latestWeek(PROJECTS[0]).n;
  let email = buildWeeklyEmail(viewer, week, "");
  if (h === "48" || h === "24") {
    const sw = PROJECTS.flatMap((p) =>
      p.weeks
        .filter((x) => x.n === week)
        .map((x) => x.students[viewer.students[0]]),
    )[0];
    if (!sw?.flag) notFound();
    email = buildHeadsUp(viewer, Number(h) as 48 | 24, sw.flag, "");
  }
  const link = (href?: string) =>
    href ? `${href}${href.includes("?") ? "&" : "?"}w=${week}` : undefined;

  return (
    <main className={s.page}>
      <TopBar right="Email preview" />
      <section className={s.section} style={{ paddingTop: 32 }}>
        <div className={s.tableWrap} style={{ padding: 0 }}>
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
                      href={email.kind === "heads-up" ? l.href : link(l.href)}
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
                BUILD Ventures · Georgetown, Texas
              </p>
            </div>
          </div>
        </div>
        <p className={s.sub} style={{ marginTop: 12 }}>
          Each link and the open pixel carry this recipient’s token (
          {viewer.token}).
        </p>
      </section>
    </main>
  );
}
