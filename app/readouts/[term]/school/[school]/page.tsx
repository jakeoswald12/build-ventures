import Link from "next/link";
import { notFound } from "next/navigation";
import { Beacon } from "@/components/readouts/client";
import { TopBar } from "@/components/readouts/Readout";
import s from "@/components/readouts/readouts.module.css";
import {
  OTHER_PROJECTS,
  PROJECTS,
  canSeeDetail,
  getRecipient,
  getSchool,
  latestWeek,
  publishedWeeks,
  readoutHref,
  statusLabel,
} from "@/lib/readouts/registry";

type Props = {
  params: Promise<{ term: string; school: string }>;
  searchParams: Promise<{ r?: string; w?: string }>;
};

export default async function SchoolPage({ params, searchParams }: Props) {
  const { term, school: schoolId } = await params;
  const { r, w: requested } = await searchParams;
  const viewer = getRecipient(r);
  const school = getSchool(schoolId);
  if (
    !school ||
    !viewer ||
    !(
      viewer.role === "staff" ||
      (viewer.role === "principal" && viewer.schoolId === schoolId)
    )
  )
    notFound();

  const rows = PROJECTS.filter((p) => p.term === term).flatMap((p) => {
    const w =
      requested === undefined
        ? latestWeek(p)
        : publishedWeeks(p).find((week) => week.n === Number(requested));
    if (!w) return [];
    return p.students
      .filter(
        (st) =>
          st.schoolId === schoolId &&
          canSeeDetail(viewer, st.id) &&
          st.joinedWeek <= w.n &&
          (!st.leftWeek || st.leftWeek >= w.n),
      )
      .map((st) => ({ st, p, w, sw: w.students[st.id] }));
  });
  if (!rows.length) notFound();
  const count = new Set(rows.map(({ st }) => st.id)).size;
  const notes = [
    ...new Set(rows.map(({ p }) => p.pilotNotes?.[0]).filter(Boolean)),
  ];

  return (
    <main className={s.page}>
      {new Set(rows.map(({ w }) => w.n)).size === 1 && (
        <Beacon
          project={`${term}/school/${schoolId}`}
          week={rows[0].w.n}
          view={viewer.role}
        />
      )}
      <TopBar right={`Sent to ${viewer.name}`} />
      <header className={s.head}>
        <h1 className={s.title}>{school.name}</h1>
        <div className={s.meta}>
          <span>
            <b>
              {count} {count === 1 ? "student" : "students"}
            </b>{" "}
            in Build
          </span>
          <span>{rows[0].p.termLabel}</span>
        </div>
        {notes.map((note) => (
          <p key={note} className={s.banner}>
            {note}
          </p>
        ))}
      </header>

      <section className={s.section}>
        <h2 className={s.h2}>Published student updates</h2>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Student</th>
                <th>Project</th>
                <th>This Week</th>
                <th>Status</th>
                <th>Last Work Update</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ st, p, w, sw }) => (
                <tr
                  key={st.id + p.slug}
                  className={sw?.status === "flag" ? s.rowFlag : ""}
                >
                  <td data-label="Student">
                    <b>{st.name}</b>
                    <div className={s.muted}>{st.role}</div>
                  </td>
                  <td data-label="Project">
                    <Link
                      href={`${readoutHref(p, { r: viewer.token, w: w.n })}#student-${st.id}`}
                    >
                      {p.name} · Week {w.n}
                    </Link>
                    {st.otherProjects?.map((o) => (
                      <div key={o} className={s.muted}>
                        Also on {OTHER_PROJECTS[o] ?? o}
                      </div>
                    ))}
                  </td>
                  <td data-label="This week">
                    {sw?.did.length ? (
                      sw.did.join(" ")
                    ) : (
                      <span className={s.muted}>No work update recorded.</span>
                    )}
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <footer className={s.foot}>
        <span>Each project name opens that team’s full readout.</span>
        <span>
          Questions? Contact Jake Oswald at{" "}
          <a href="mailto:jake@build.ventures">jake@build.ventures</a>.
        </span>
      </footer>
    </main>
  );
}
