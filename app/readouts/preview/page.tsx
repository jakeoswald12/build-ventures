import Link from "next/link";
import { TopBar } from "@/components/readouts/Readout";
import s from "@/components/readouts/readouts.module.css";
import {
  PROJECTS,
  RECIPIENTS,
  latestWeek,
  readoutHref,
} from "@/lib/readouts/registry";

export const metadata = { title: "Readouts pilot" };

const WHAT: Record<string, string> = {
  public:
    "The project link with no token. Flags show as “No update this week.”",
  parent:
    "Their student’s card first, with flags and questions for that student.",
  teacher: "Same as a parent, for each student they referred.",
  principal: "One page for all of the school’s students.",
  student: "Their own card. If flagged, a heads-up to fix it before Friday.",
  staff:
    "Every flag, the draft week waiting for review, and the sources behind each line.",
};

export default function PilotHub() {
  const p = PROJECTS[0];
  const latest = latestWeek(p);
  const draft = latestWeek(p, true);
  const href = (token?: string, w?: number) => readoutHref(p, { r: token, w });
  const school = RECIPIENTS.find((r) => r.role === "principal")!;
  const staff = RECIPIENTS.find((r) => r.role === "staff")!;
  const mack = RECIPIENTS.find((r) => r.token === "s2m7k4d1")!;

  return (
    <main className={s.page}>
      <TopBar right="Readouts pilot" />
      <header className={s.head}>
        <h1 className={s.title}>Readouts pilot</h1>
        <p className={s.lede}>
          {p.name}, {p.termLabel}, rebuilt week by week from the team’s Slack.
          Weeks 1–{latest.n} are written as they would have been published that
          Friday. Week {draft.n} is this week’s draft, waiting for review.
        </p>
      </header>

      <section className={s.section}>
        <h2 className={s.h2}>Open the Readout As</h2>
        <div className={s.hub}>
          <Link className={s.hubCard} href={href()}>
            <b>Anyone with the link</b>
            <span className={s.muted}>{WHAT.public}</span>
          </Link>
          {RECIPIENTS.filter(
            (r) => r.role === "parent" || r.role === "teacher",
          ).map((r) => (
            <Link key={r.token} className={s.hubCard} href={href(r.token)}>
              <b>{r.name}</b>
              <span className={s.muted}>{WHAT[r.role]}</span>
            </Link>
          ))}
          <Link
            className={s.hubCard}
            href={`/readouts/${p.term}/school/${school.schoolId}?r=${school.token}`}
          >
            <b>{school.name}</b>
            <span className={s.muted}>{WHAT.principal}</span>
          </Link>
          {RECIPIENTS.filter((r) => r.role === "student").map((r) => (
            <Link
              key={r.token}
              className={s.hubCard}
              href={href(r.token, draft.n)}
            >
              <b>{r.name} (student)</b>
              <span className={s.muted}>{WHAT.student}</span>
            </Link>
          ))}
          <Link
            className={s.hubCard}
            href={`/readouts/${p.term}/staff?r=${staff.token}`}
          >
            <b>ACU staff dashboard</b>
            <span className={s.muted}>
              Every student in one table, filtered by who is contributing and
              who is not.
            </span>
          </Link>
          <Link className={s.hubCard} href={href(staff.token)}>
            <b>ACU staff, project readout</b>
            <span className={s.muted}>{WHAT.staff}</span>
          </Link>
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>Compare Weeks</h2>
        <div
          className={s.weeks}
          style={{
            flexWrap: "wrap",
            overflow: "visible",
            margin: 0,
            padding: 0,
          }}
        >
          {p.weeks
            .filter((w) => w.status === "published")
            .map((w) => (
              <Link
                key={w.n}
                className={s.wk}
                href={href(RECIPIENTS[0].token, w.n)}
              >
                Week {w.n}
              </Link>
            ))}
        </div>
        <p className={s.sub} style={{ marginTop: 12 }}>
          Opens as Connor Dore’s parent. Weeks 4, 5 and 10 show how a week with
          no new work reads.
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>Emails</h2>
        <div className={s.hub}>
          {RECIPIENTS.filter((r) => r.role !== "student").map((r) => (
            <Link
              key={r.token}
              className={s.hubCard}
              href={`/readouts/email?r=${r.token}&w=${latest.n}`}
            >
              <b>{r.name}</b>
              <span className={s.muted}>Week {latest.n} email</span>
            </Link>
          ))}
          <Link
            className={s.hubCard}
            href={`/readouts/email?r=${mack.token}&w=${draft.n}&h=48`}
          >
            <b>Mackenzie Kendall, 48-hour heads-up</b>
            <span className={s.muted}>
              Sent Wednesday when a flag is coming
            </span>
          </Link>
          <Link
            className={s.hubCard}
            href={`/readouts/email?r=${mack.token}&w=${draft.n}&h=24`}
          >
            <b>Mackenzie Kendall, 24-hour heads-up</b>
            <span className={s.muted}>
              Sent Thursday if nothing has changed
            </span>
          </Link>
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>Limits of This Pilot</h2>
        <ul className={s.notes}>
          {p.pilotNotes?.map((n) => (
            <li key={n}>{n}</li>
          ))}
          <li>
            Featured projects rotate through the studio’s other projects. Each
            readout leaves out only its own project.
          </li>
          <li>
            Parent names and emails are placeholders until the spring roster
            exists.
          </li>
        </ul>
      </section>
    </main>
  );
}
