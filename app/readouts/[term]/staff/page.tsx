import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/readouts/Readout";
import s from "@/components/readouts/readouts.module.css";
import {
  PROJECTS,
  getRecipient,
  getSchool,
  latestWeek,
  progress,
  readoutHref,
} from "@/lib/readouts/registry";

type Props = {
  params: Promise<{ term: string }>;
  searchParams: Promise<{ r?: string; f?: string }>;
};

const LABEL = {
  active: "Active",
  standout: "Standout",
  flag: "Not contributing",
  quiet: "No update",
  left: "Left",
};

export default async function StaffPage({ params, searchParams }: Props) {
  const { term } = await params;
  const { r, f = "all" } = await searchParams;
  const viewer = getRecipient(r);
  if (viewer?.role !== "staff") notFound();
  const projects = PROJECTS.filter((p) => p.term === term);
  if (!projects.length) notFound();

  const rows = projects.flatMap((p) => {
    const w = latestWeek(p, true);
    return p.students
      .filter((st) => !st.leftWeek && w.students[st.id])
      .map((st) => ({ st, p, w, sw: w.students[st.id] }));
  });
  const shown = rows.filter((x) => f === "all" || x.sw.status === f);
  const count = (k: string) => rows.filter((x) => x.sw.status === k).length;
  const filter = (k: string, label: string) => (
    <Link
      key={k}
      href={`?r=${viewer.token}&f=${k}`}
      className={`${s.wk} ${f === k ? s.wkOn : ""}`}
      scroll={false}
    >
      {label}
    </Link>
  );

  return (
    <main className={s.page}>
      <TopBar right="Staff dashboard" />
      <header className={s.head}>
        <h1 className={s.title}>All projects</h1>
        <div className={s.meta}>
          <span>
            <b>{projects[0].termLabel}</b>
          </span>
          <span>Latest week, including drafts waiting for review</span>
        </div>
      </header>

      <section className={s.section}>
        <div className={s.stats}>
          <div className={s.stat}>
            <b>{rows.length}</b>
            <span>Students</span>
          </div>
          <div className={s.stat}>
            <b>{count("flag")}</b>
            <span>Not contributing</span>
          </div>
          <div className={s.stat}>
            <b>{count("standout")}</b>
            <span>Standout this week</span>
          </div>
          <div className={s.stat}>
            <b>{projects.length}</b>
            <span>Projects in pilot</span>
          </div>
        </div>
      </section>

      <section className={s.section} style={{ paddingTop: 8 }}>
        <h2 className={s.h2}>Projects</h2>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Project</th>
                <th>Week</th>
                <th>Checkpoints</th>
                <th>Pace</th>
                <th>Flagged</th>
                <th>Readout</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => {
                const w = latestWeek(p, true);
                const pr = progress(p, w.n);
                const expected = w.n / p.termWeeks;
                const behind = pr.done / pr.total < expected - 0.15;
                const flagged = Object.values(w.students).filter(
                  (x) => x.status === "flag",
                ).length;
                return (
                  <tr key={p.slug}>
                    <td>
                      <b>{p.name}</b>
                      <div className={s.muted}>{p.founder.company}</div>
                    </td>
                    <td>
                      {w.n} of {p.termWeeks}
                      {w.status === "draft" ? (
                        <div className={s.muted}>Draft</div>
                      ) : null}
                    </td>
                    <td>
                      {pr.done} of {pr.total} ({pr.pct}%)
                    </td>
                    <td>
                      <span
                        className={`${s.chip} ${behind ? s.chipFlag : s.chipQuiet}`}
                      >
                        {behind ? "Behind" : "On track"}
                      </span>
                    </td>
                    <td>{flagged}</td>
                    <td>
                      <Link href={readoutHref(p, { r: viewer.token, w: w.n })}>
                        {w.status === "draft" ? "Review draft" : "Open"}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>Students</h2>
        <div className={s.filters}>
          {filter("all", `All (${rows.length})`)}
          {filter("flag", `Not contributing (${count("flag")})`)}
          {filter("standout", `Standout (${count("standout")})`)}
          {filter("quiet", `No update (${count("quiet")})`)}
          {filter("active", `Active (${count("active")})`)}
        </div>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Student</th>
                <th>School</th>
                <th>Project</th>
                <th>Status</th>
                <th>Last Work Update</th>
                <th>Messages</th>
                <th>Missed</th>
                <th>Readout Opens</th>
              </tr>
            </thead>
            <tbody>
              {shown.map(({ st, p, sw }) => (
                <tr
                  key={st.id + p.slug}
                  className={sw.status === "flag" ? s.rowFlag : ""}
                >
                  <td>
                    <b>{st.name}</b>
                    <div className={s.muted}>{st.role}</div>
                  </td>
                  <td>{getSchool(st.schoolId)?.name}</td>
                  <td>
                    <Link
                      href={`${readoutHref(p, { r: viewer.token })}#student-${st.id}`}
                    >
                      {p.name}
                    </Link>
                  </td>
                  <td>
                    <span
                      className={`${s.chip} ${sw.status === "flag" ? s.chipFlag : sw.status === "standout" ? s.chipStandout : s.chipQuiet}`}
                    >
                      {LABEL[sw.status]}
                    </span>
                    {sw.flag ? (
                      <div className={s.muted} style={{ marginTop: 6 }}>
                        {sw.flag}
                      </div>
                    ) : null}
                  </td>
                  <td>{sw.lastUpdate ?? "—"}</td>
                  <td>{sw.messages}</td>
                  <td>{sw.missed?.join("; ") ?? "—"}</td>
                  <td className={s.muted}>No sends yet</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.sub} style={{ marginTop: 12 }}>
          Readout opens fill in once emails go out. Each recipient has their own
          link, so opens are counted per parent, teacher and principal.
        </p>
      </section>
    </main>
  );
}
