import Link from "next/link";
import { notFound } from "next/navigation";
import { Beacon } from "@/components/readouts/client";
import { TopBar } from "@/components/readouts/Readout";
import s from "@/components/readouts/readouts.module.css";
import {
  OTHER_PROJECTS,
  PROJECTS,
  getRecipient,
  getSchool,
  latestWeek,
  readoutHref,
} from "@/lib/readouts/registry";

type Props = {
  params: Promise<{ term: string; school: string }>;
  searchParams: Promise<{ r?: string }>;
};

const LABEL = {
  active: "Active",
  standout: "Standout contributor",
  flag: "Not contributing",
  quiet: "No update this week",
  left: "Left the team",
};

export default async function SchoolPage({ params, searchParams }: Props) {
  const { term, school: schoolId } = await params;
  const { r } = await searchParams;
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
    const w = latestWeek(p);
    return p.students
      .filter((st) => st.schoolId === schoolId && !st.leftWeek)
      .map((st) => ({ st, p, w, sw: w.students[st.id] }));
  });
  if (!rows.length) notFound();
  const w = rows[0].w;

  return (
    <main className={s.page}>
      <Beacon
        token={viewer.token}
        project={`${term}/school/${schoolId}`}
        week={w.n}
        view={viewer.role}
      />
      <TopBar right={`Sent to ${viewer.name}`} />
      <header className={s.head}>
        <h1 className={s.title}>{school.name}</h1>
        <div className={s.meta}>
          <span>
            <b>{rows.length} students</b> in BUILD
          </span>
          <span>
            {rows[0].p.termLabel}, week {w.n}
          </span>
        </div>
      </header>

      <section className={s.section}>
        <h2 className={s.h2}>Your Students This Week</h2>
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
              {rows.map(({ st, p, sw }) => (
                <tr
                  key={st.id + p.slug}
                  className={sw?.status === "flag" ? s.rowFlag : ""}
                >
                  <td>
                    <b>{st.name}</b>
                    <div className={s.muted}>{st.role}</div>
                  </td>
                  <td>
                    <Link
                      href={`${readoutHref(p, { r: viewer.token })}#student-${st.id}`}
                    >
                      {p.name}
                    </Link>
                    {st.otherProjects?.map((o) => (
                      <div key={o} className={s.muted}>
                        Also on {OTHER_PROJECTS[o] ?? o}
                      </div>
                    ))}
                  </td>
                  <td>
                    {sw?.did.length ? (
                      sw.did.join(" ")
                    ) : (
                      <span className={s.muted}>No work update this week.</span>
                    )}
                  </td>
                  <td>
                    <span
                      className={`${s.chip} ${sw?.status === "flag" ? s.chipFlag : sw?.status === "standout" ? s.chipStandout : s.chipQuiet}`}
                    >
                      {sw ? LABEL[sw.status] : "—"}
                    </span>
                    {sw?.flag ? (
                      <div className={s.muted} style={{ marginTop: 6 }}>
                        {sw.flag}
                      </div>
                    ) : null}
                  </td>
                  <td>{sw?.lastUpdate ?? "—"}</td>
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
