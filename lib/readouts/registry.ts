import { createHash } from "node:crypto";
import type { Project, Recipient, School, Week } from "./types";
import { careApp } from "./terms/2026-fall/the-care-app";

export const PROJECTS: Project[] = [careApp];

/* The progress bar holds six checkpoints at most, and a project shows 3 to 8 deliverables.
   Fail the build if a project breaks either limit. */
const MAX_CHECKPOINTS = 6;
for (const p of PROJECTS) {
  if (p.milestones.length > MAX_CHECKPOINTS) {
    throw new Error(
      `${p.name} has ${p.milestones.length} checkpoints; the progress bar holds ${MAX_CHECKPOINTS} at most.`,
    );
  }
  if (p.deliverables.length < 3 || p.deliverables.length > 8) {
    throw new Error(
      `${p.name} has ${p.deliverables.length} deliverables; a project shows 3 to 8.`,
    );
  }
}

export const SCHOOLS: School[] = [
  {
    id: "acu",
    name: "Austin Christian University",
    city: "Georgetown, TX",
    url: "https://www.austinchristianuniversity.org",
    kind: "university",
  },
  {
    id: "jupiter-christian",
    name: "Jupiter Christian School",
    city: "Jupiter, FL",
    url: "https://www.jupiterchristian.org",
    kind: "high-school",
  },
  {
    id: "san-marcos",
    name: "San Marcos High School",
    city: "San Marcos, CA",
    url: "https://sanmarcoshigh.smusd.org",
    kind: "high-school",
  },
  {
    id: "midland-christian",
    name: "Midland Christian School",
    city: "Midland, TX",
    url: "https://www.midlandchristianschool.org",
    kind: "high-school",
  },
];

/* Projects outside the pilot that a pilot student is also on. They appear in emails
   and school summaries as plain text until their readouts exist. */
export const OTHER_PROJECTS: Record<string, string> = {
  "launch-kids": "Launch.kids",
};

/* Pilot recipients. Names of parents are not known yet, so they are labeled by relationship.
   In production these come from the roster, one row per person, each with a random token. */
export const RECIPIENTS: Recipient[] = [
  {
    token: "p7c2d9a4",
    role: "parent",
    name: "Parent of Connor Dore",
    email: "parent.connor@example.com",
    students: ["connor"],
  },
  {
    token: "p3k8m1x6",
    role: "parent",
    name: "Parent of Mackenzie Kendall",
    email: "parent.mackenzie@example.com",
    students: ["mackenzie"],
  },
  {
    token: "p5w2r9e1",
    role: "parent",
    name: "Parent of Merci Wymore",
    email: "parent.merci@example.com",
    students: ["merci"],
  },
  {
    token: "p9g4v7i2",
    role: "parent",
    name: "Parent of Iva Garza",
    email: "parent.iva@example.com",
    students: ["iva"],
  },
  {
    token: "p1a6j3y8",
    role: "parent",
    name: "Parent of Addy Jeffers",
    email: "parent.addy@example.com",
    students: ["addy"],
  },
  {
    token: "t4r8c2h5",
    role: "teacher",
    name: "Adam Richardson",
    email: "adam.richardson@example.com",
    students: ["connor"],
    schoolId: "jupiter-christian",
  },
  {
    token: "h6j1c9s3",
    role: "principal",
    name: "Principal, Jupiter Christian School",
    email: "principal@example.com",
    students: ["connor", "mackenzie"],
    schoolId: "jupiter-christian",
  },
  {
    token: "s2m7k4d1",
    role: "student",
    name: "Mackenzie Kendall",
    email: "mackenzie@example.com",
    students: ["mackenzie"],
  },
  {
    token: "s8c3d6r2",
    role: "student",
    name: "Connor Dore",
    email: "connor@example.com",
    students: ["connor"],
  },
  {
    token: "x0staff1",
    role: "staff",
    name: "ACU staff",
    email: "staff@example.com",
    students: [],
  },
];

export const getProject = (term: string, slug: string) =>
  PROJECTS.find((p) => p.term === term && p.slug === slug);
export const localPilot = () =>
  (process.env.NODE_ENV === "development" || process.env.NODE_ENV === "test") &&
  !process.env.VERCEL;

export function getRecipient(token?: string | null): Recipient | undefined {
  if (typeof token !== "string" || !token) return;
  if (localPilot()) return RECIPIENTS.find((r) => r.token === token);
  if (!/^[a-f0-9]{64}$/.test(token)) return;

  const config = process.env.READOUTS_RECIPIENT_HASHES;
  if (!config) return;
  let hashes: unknown;
  try {
    hashes = JSON.parse(config);
  } catch {
    return;
  }
  if (!hashes || typeof hashes !== "object" || Array.isArray(hashes)) return;
  const digest = createHash("sha256").update(token).digest("hex");
  let viewer: Recipient | undefined;
  const seen = new Set<string>();
  for (const [email, hash] of Object.entries(hashes)) {
    const recipient = RECIPIENTS.find((r) => r.email === email);
    if (
      !recipient ||
      typeof hash !== "string" ||
      !/^[a-f0-9]{64}$/.test(hash) ||
      seen.has(hash)
    )
      return;
    seen.add(hash);
    if (hash === digest) viewer = { ...recipient, token };
  }
  return viewer;
}
export const getSchool = (id: string) => SCHOOLS.find((s) => s.id === id);

export const publishedWeeks = (p: Project, includeDrafts = false): Week[] =>
  p.weeks.filter((w) => includeDrafts || w.status === "published");

export const latestWeek = (p: Project, includeDrafts = false) =>
  publishedWeeks(p, includeDrafts).at(-1);

/** Who may see a student's flag, personal questions and full engagement facts. */
export const canSeeDetail = (r: Recipient | undefined, studentId: string) =>
  !!r &&
  (r.role === "staff" ||
    (r.role !== "public" && r.students.includes(studentId)));

export const statusLabel = {
  active: "Active",
  standout: "Standout",
  flag: "Check in",
  quiet: "No update recorded",
  left: "Left the team",
};

export const progress = (p: Project, week: number) => {
  const done = p.milestones.filter(
    (m) => m.doneWeek && m.doneWeek <= week,
  ).length;
  return {
    done,
    total: p.milestones.length,
    pct: p.milestones.length
      ? Math.round((done / p.milestones.length) * 100)
      : 0,
  };
};

const DAY = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const LONG = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
export const fmtDay = (iso: string) => DAY.format(new Date(iso + "T12:00:00Z"));
export const fmtLong = (iso: string) =>
  LONG.format(new Date(iso + "T12:00:00Z"));

export const readoutHref = (
  p: { term: string; slug: string },
  opts: { r?: string; w?: number } = {},
) => {
  const qs = new URLSearchParams();
  if (opts.w) qs.set("w", String(opts.w));
  if (opts.r) qs.set("r", opts.r);
  const s = qs.toString();
  return `/readouts/${p.term}/${p.slug}${s ? `?${s}` : ""}`;
};
