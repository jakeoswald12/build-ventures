import type { Recipient } from "./types";
import { OTHER_PROJECTS, PROJECTS, getSchool, latestWeek } from "./registry";

/* Builds the weekly email for one recipient. The same function feeds the preview
   page and, later, the sender. Every link carries the recipient's token so opens
   can be counted per person. */

export const SITE = "https://www.build-ventures.com";
export const FROM = "BUILD Ventures <updates@build-ventures.com>";
export const REPLY_TO = "jake@buildventures.com";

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

const studentProjects = (studentId: string) => {
  const out: {
    name: string;
    term: string;
    slug: string;
    projectName: string;
  }[] = [];
  for (const p of PROJECTS) {
    const st = p.students.find((x) => x.id === studentId);
    if (st && !st.leftWeek) {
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
  const subject = `BUILD weekly update · ${p0.termLabel}, week ${weekN}`;
  const pixel = `${base}/api/readouts/pixel?r=${r.token}&w=${weekN}`;
  const link = (term: string, slug: string) =>
    `${base}/readouts/${term}/${slug}?r=${r.token}`;
  const known = (slug: string) => PROJECTS.some((p) => p.slug === slug);

  if (r.role === "staff") {
    return {
      to: r.email,
      subject,
      intro:
        "This week’s readouts are ready. The dashboard shows every student and project in one table.",
      links: [
        {
          label: "All students and projects",
          href: `${base}/readouts/${p0.term}/staff?r=${r.token}`,
        },
        ...PROJECTS.map((p) => ({ label: p.name, href: link(p.term, p.slug) })),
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
      intro: `Here is this week’s update for the ${r.students.length} ${school?.name} students in BUILD. One page shows all of them.`,
      links: [
        {
          label: `${school?.name} students`,
          href: `${base}/readouts/${p0.term}/school/${r.schoolId}?r=${r.token}`,
        },
      ],
      outro: "Reply to this email with any questions.",
      pixel,
      kind: "weekly",
    };
  }

  const links: EmailLink[] = r.students.flatMap((id) =>
    studentProjects(id).map((x) =>
      known(x.slug)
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
            note: "Readout not in the pilot",
          },
    ),
  );
  return {
    to: r.email,
    subject,
    intro:
      r.role === "student"
        ? "Here is this week’s readout for your project. Your parents and teacher get the same link."
        : "Here is this week’s update from BUILD Ventures. Each link shows what the team did this week and what your student worked on.",
    links,
    outro: "Reply to this email with any questions.",
    pixel,
    kind: "weekly",
  };
}

/** Sent to a student 48 and 24 hours before a flag reaches their parents. */
export function buildHeadsUp(
  r: Recipient,
  hours: 48 | 24,
  flag: string,
  base = SITE,
): Email {
  const p = PROJECTS.find((x) =>
    x.students.some((s) => r.students.includes(s.id)),
  )!;
  const w = latestWeek(p, true);
  return {
    to: r.email,
    subject:
      hours === 48
        ? "Your BUILD card will be marked “Not contributing” on Friday"
        : "Reminder: post an update before Friday at 9 am",
    intro: `${flag} If nothing changes, Friday’s readout to your parents and teacher will mark your card “Not contributing.” Post a work update in your team’s Slack channel before Friday at 9 am to clear it.`,
    links: [
      {
        label: `Your card on the ${p.name} readout`,
        href: `${base}/readouts/${p.term}/${p.slug}?r=${r.token}&w=${w.n}#student-${r.students[0]}`,
      },
    ],
    outro:
      `If something is going on, reply to this email. ${hours === 24 ? "This is the last reminder before Friday." : ""}`.trim(),
    pixel: `${base}/api/readouts/pixel?r=${r.token}&w=${w.n}&k=heads-up-${hours}`,
    kind: "heads-up",
  };
}
