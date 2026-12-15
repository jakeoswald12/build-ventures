import type { Recipient } from "./types";
import {
  OTHER_PROJECTS,
  PROJECTS,
  getSchool,
  latestWeek,
  publishedWeeks,
  readoutHref,
} from "./registry";

export const SITE = "https://www.build-ventures.com";
export const FROM = "Build Ventures <updates@build-ventures.com>";
export const REPLY_TO = "jake@build.ventures";

export type EmailLink = { label: string; href?: string; note?: string };
export type Email = {
  to: string;
  subject: string;
  intro: string;
  links: EmailLink[];
  outro: string;
  pixel: string;
  kind: "weekly" | "heads-up";
};

const studentProjects = (studentId: string, week: number) => {
  const out: {
    name: string;
    term: string;
    slug: string;
    projectName: string;
  }[] = [];
  for (const p of PROJECTS) {
    const st = p.students.find((x) => x.id === studentId);
    if (st && st.joinedWeek <= week && (!st.leftWeek || st.leftWeek >= week)) {
      out.push({
        name: st.name,
        term: p.term,
        slug: p.slug,
        projectName: p.name,
      });
      for (const o of st.otherProjects ?? [])
        out.push({
          name: st.name,
          term: p.term,
          slug: o,
          projectName: OTHER_PROJECTS[o] ?? o,
        });
    }
  }
  return out;
};

export function buildWeeklyEmail(
  r: Recipient,
  weekN: number,
  base = SITE,
): Email {
  const p0 = PROJECTS[0];
  const subject = `Build weekly update · ${p0.termLabel}, week ${weekN}`;
  const pixel = `${base}/api/readouts/pixel?w=${weekN}`;
  const link = (term: string, slug: string) =>
    `${base}${readoutHref({ term, slug }, { r: r.token, w: weekN })}`;
  const available = PROJECTS.filter((p) =>
    publishedWeeks(p).some((w) => w.n === weekN),
  );

  if (r.role === "staff") {
    return {
      to: r.email,
      subject,
      intro:
        "These are the published readouts for this week. The dashboard shows the latest week, including drafts.",
      links: [
        {
          label: "All students and projects",
          href: `${base}/readouts/${p0.term}/staff?r=${r.token}`,
        },
        ...available.map((p) => ({
          label: p.name,
          href: link(p.term, p.slug),
        })),
      ],
      outro: "Reply to this email with any questions.",
      pixel,
      kind: "weekly",
    };
  }

  if (r.role === "principal" && r.schoolId) {
    const school = getSchool(r.schoolId);
    return {
      to: r.email,
      subject,
      intro: `Here are this week’s published updates for your students at ${school?.name}.`,
      links: [
        {
          label: `${school?.name} students`,
          href: `${base}/readouts/${p0.term}/school/${r.schoolId}?r=${r.token}&w=${weekN}`,
        },
      ],
      outro: "Reply to this email with any questions.",
      pixel,
      kind: "weekly",
    };
  }

  const links: EmailLink[] = r.students.flatMap((id) =>
    studentProjects(id, weekN).map((x) =>
      available.some((p) => p.term === x.term && p.slug === x.slug)
        ? {
            label:
              r.role === "student"
                ? x.projectName
                : `${x.name} — ${x.projectName}`,
            href: link(x.term, x.slug),
          }
        : {
            label:
              r.role === "student"
                ? x.projectName
                : `${x.name} — ${x.projectName}`,
            note: "No published readout for this week",
          },
    ),
  );
  return {
    to: r.email,
    subject,
    intro:
      r.role === "student"
        ? "Here is this week’s readout for your project. This link is just for you."
        : "Here is this week’s update from Build Ventures. Each link shows what the team did this week and what your student worked on.",
    links,
    outro: "Reply to this email with any questions.",
    pixel,
    kind: "weekly",
  };
}

export function buildHeadsUp(
  r: Recipient,
  hours: 48 | 24,
  weekN: number,
  base = SITE,
): Email | undefined {
  if (r.role !== "student") return;
  const id = r.students[0];
  const p = PROJECTS.find((project) => {
    const draft = latestWeek(project, true);
    return (
      draft?.status === "draft" && draft.n === weekN && draft.students[id]?.flag
    );
  });
  if (!p) return;
  const flag = latestWeek(p, true)?.students[id].flag;
  const previous = latestWeek(p);
  return {
    to: r.email,
    subject:
      hours === 48
        ? "Is anything missing from your Build update?"
        : "Reminder: check your Build update",
    intro: `${flag} Before Friday’s readout, reply with what you worked on, a link if you have one, or anything that got in the way. If you worked elsewhere, tell us where to look.`,
    links: previous?.students[id]
      ? [
          {
            label: `${p.name}: your last published update (week ${previous.n})`,
            href: `${base}${readoutHref(p, { r: r.token, w: previous.n })}#student-${id}`,
          },
        ]
      : [],
    outro: "If you need help, reply directly to Jake.",
    pixel: `${base}/api/readouts/pixel?w=${weekN}&k=heads-up-${hours}`,
    kind: "heads-up",
  };
}
