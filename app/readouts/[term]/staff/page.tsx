import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/readouts/Readout";
import s from "@/components/readouts/readouts.module.css";
import {
  PROJECTS,
  getRecipient,
  getSchool,
  latestWeek,
  localPilot,
  progress,
  readoutHref,
  statusLabel,
} from "@/lib/readouts/registry";

type Props = {
  params: Promise<{ term: string }>;
  searchParams: Promise<{ r?: string; f?: string }>;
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
    if (!w) return [];
    return p.students
      .filter(
        (st) => st.joinedWeek <= w.n && (!st.leftWeek || st.leftWeek > w.n),
      )
      .map((st) => ({ st, p, w, sw: w.students[st.id] }));
  });
  const shown = rows.filter(
    (x) => f === "all" || (x.sw?.status ?? "quiet") === f,
  );
  const count = (k: string) =>
    rows.filter((x) => (x.sw?.status ?? "quiet") === k).length;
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
          <span>Latest week per project, including drafts</span>
          {localPilot() && (
            <Link href={`/readouts/preview?r=${viewer.token}`}>
              Preview pilot views and emails
            </Link>
          )}
        </div>
      </header>

      <section className={s.section}>
        <div className={s.stats}>
          <div className={s.stat}>
            <b>{rows.length}</b>
            <span>Student roles</span>
          </div>
          <div className={s.stat}>
            <b>{count("flag")}</b>
            <span>Check-ins needed</span>
          </div>
          <div className={s.stat}>
            <b>{count("standout")}</b>
            <span>Standout updates</span>
          </div>
          <div className={s.stat}>
            <b>{projects.length}</b>
            <span>Projects</span>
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
                <th>Check-ins</th>
                <th>Readout</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => {
                const w = latestWeek(p, true);
                if (!w)
                  return (
                    <tr key={p.slug}>
                      <td data-label="Project">{p.name}</td>
                      <td data-label="Week" colSpan={4}>
                        No readout yet
                      </td>
                    </tr>
                  );
                const pr = progress(p, w.n);
                const flagged = rows.filter(
                  (x) => x.p === p && x.sw?.status === "flag",
                ).length;
                return (
                  <tr key={p.slug}>
                    <td data-label="Project">
                      <b>{p.name}</b>
                      <div className={s.muted}>{p.founder.company}</div>
                    </td>
                    <td data-label="Week">
                      {w.n} of {p.termWeeks}
                      <div className={s.muted}>
                        {w.status === "draft" ? "Draft" : "Published"} · {w.end}
                      </div>
                    </td>
                    <td data-label="Checkpoints">
                      {pr.total ? `${pr.done} of ${pr.total}` : "Not set"}
                      {p.pilotNotes && (
                        <div className={s.muted}>Reconstructed for pilot</div>
                      )}
                    </td>
                    <td data-label="Check-ins">{flagged}</td>
                    <td data-label="Readout">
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
          {filter("flag", `Check in (${count("flag")})`)}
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
                <th>Missed</th>
              </tr>
            </thead>
            <tbody>
              {!shown.length && (
                <tr>
                  <td colSpan={6}>No students match this filter.</td>
                </tr>
              )}
              {shown.map(({ st, p, sw, w }) => (
                <tr
                  key={st.id + p.slug}
                  className={sw?.status === "flag" ? s.rowFlag : ""}
                >
                  <td data-label="Student">
                    <b>{st.name}</b>
                    <div className={s.muted}>{st.role}</div>
                  </td>
                  <td data-label="School">{getSchool(st.schoolId)?.name}</td>
                  <td data-label="Project">
                    <Link
                      href={`${readoutHref(p, { r: viewer.token, w: w.n })}${sw ? `#student-${st.id}` : ""}`}
                    >
                      {p.name}
                    </Link>
                  </td>
                  <td data-label="Status">
                    <span
                      className={`${s.chip} ${sw?.status === "flag" ? s.chipFlag : sw?.status === "standout" ? s.chipStandout : s.chipQuiet}`}
                    >
                      {sw ? statusLabel[sw.status] : "Unknown"}
                    </span>
                    {sw?.flag ? (
                      <div className={s.muted} style={{ marginTop: 6 }}>
                        {sw.flag}
                      </div>
                    ) : null}
                  </td>
                  <td data-label="Last work update">
                    {sw?.lastUpdate ?? "Unknown"}
                  </td>
                  <td data-label="Missed">
                    {sw?.missed?.join("; ") ?? "None recorded"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
