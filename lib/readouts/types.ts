/* Weekly readouts: the data model.
   One Project per team per term. Each Week is a frozen snapshot once published.
   Everything a parent or teacher reads is written plainly and tied to a source. */

export type ProgramRole = "Team leader" | "Contributor" | "Builder Scholar";

export type Student = {
  id: string;
  name: string;
  first: string;
  /** e.g. "Senior, Jupiter Christian School" */
  line: string;
  schoolId: string;
  role: ProgramRole;
  joinedWeek: number;
  leftWeek?: number;
  leftNote?: string;
  photo?: string;
  /** Home city and state, shown on the team card. City falls back to the school's. */
  city?: string;
  state?: string;
  linkedin?: string;
  /** Other projects this term, by project slug. */
  otherProjects?: string[];
};

export type School = {
  id: string;
  name: string;
  city: string;
  url?: string;
  kind: "high-school" | "university";
};

export type Milestone = {
  id: string;
  title: string;
  detail: string;
  startedWeek?: number;
  doneWeek?: number;
};

/** The company the team works for. Shown once, the same every week. */
export type Product = {
  name: string;
  logo: string;
  /** Render a light logo dark on the paper card. */
  darkenLogo?: boolean;
  oneLine: string;
  links: { label: string; url: string }[];
  embed?: string;
  image: { phone: string; laptop: string };
};

export type DeliverableMedia = {
  type: "image" | "video";
  src: string;
  caption?: string;
};

/** Something the team is building this term. Status comes from the week being viewed. */
export type Deliverable = {
  id: string;
  title: string;
  detail: string;
  by?: string[];
  startedWeek?: number;
  doneWeek?: number;
  /** Rough percent complete while in progress, by week. Estimated from Slack and repos. */
  progress?: Record<number, number>;
  url?: string;
  cta?: string;
  note?: string;
  media?: DeliverableMedia[];
};

export type Status = "active" | "standout" | "flag" | "quiet" | "left";

export type Task = { task: string; done: boolean | null };

export type Clip = {
  title: string;
  meeting: string;
  start: string;
  src: string;
  poster?: string;
  summary: string;
};

export type StudentWeek = {
  status: Status;
  did: string[];
  assigned?: Task[];
  /** Facts behind the status. */
  lastUpdate?: string;
  messages: number;
  missed?: string[];
  /** Only shown to the student, their parents, their teacher, their principal and staff. */
  flag?: string;
  standout?: string;
  questions?: string[];
  clip?: Clip;
};

export type Source = {
  channel: string;
  date: string;
  by: string;
  note: string;
  url?: string;
};

export type Metric = {
  label: string;
  value: number;
  unit?: string;
  series: { week: number; value: number }[];
};

/** One call. Attendance comes from the meeting tool; a name listed in neither list wasn't tracked. */
export type Meeting = {
  kind: "internal" | "external";
  /** Placeholder content for layout review; shows a "Sample" tag. */
  sample?: boolean;
  /** YYYY-MM-DD */
  date: string;
  /** e.g. "4:00 pm CT" */
  time?: string;
  minutes?: number;
  video?: string;
  poster?: string;
  summary?: string;
  attended?: string[];
  absent?: string[];
};

export type Week = {
  n: number;
  start: string;
  end: string;
  published: string;
  status: "published" | "draft";
  /** True when nothing material changed. The page says so and stays short. */
  noChange?: boolean;
  summary: string;
  done: string[];
  wins: string[];
  problems: string[];
  concerns: string[];
  next: string[];
  founderNote?: { quote: string; by: string; source: string };
  questions: string[];
  students: Record<string, StudentWeek>;
  featured?: string;
  /** This week's calls: the internal team call and the external call with the founder. */
  meetings?: Meeting[];
  metrics?: Metric[];
  sources: Source[];
};

export type TeamMember = {
  name: string;
  role: "Founder" | "Advisor";
  /** Job title and employer, shown on the team card. The employer links to `orgUrl`. */
  title?: string;
  org?: string;
  orgUrl?: string;
  /** Home city, shown with the state on the team card. */
  city?: string;
  state?: string;
  photo?: string;
  linkedin?: string;
};

export type Project = {
  slug: string;
  term: string;
  termLabel: string;
  name: string;
  founder: { name: string; title: string; company: string };
  advisors: string[];
  /** Shown at the top of the readout: founder, advisors, team leader. */
  team: TeamMember[];
  oneLine: string;
  scope: string;
  termWeeks: number;
  flagRule: string;
  pilotNotes?: string[];
  product: Product;
  students: Student[];
  /** Checkpoints on the progress bar. Six at most. */
  milestones: Milestone[];
  deliverables: Deliverable[];
  weeks: Week[];
};

/** Someone shown as a small profile: a founder, a company lead or an advisor. */
export type Person = {
  name: string;
  role: string;
  photo?: string;
  linkedin?: string;
};

export type Featured = {
  slug: string;
  name: string;
  logo: string;
  /** A short paragraph: what the company does and what students built. */
  about: string;
  /** Founder and advisor, shown under the buttons. */
  people?: Person[];
  links: { label: string; url: string }[];
  /** Live site framed in the devices, when the site allows it. */
  embed?: string;
  image: { phone: string; laptop: string };
  /** Full-page screenshots, scrolled inside the devices when the site can't be framed. */
  fullImage?: { phone: string; laptop: string };
};

export type ViewerRole =
  "public" | "parent" | "teacher" | "principal" | "student" | "staff";

export type Recipient = {
  token: string;
  role: ViewerRole;
  name: string;
  email: string;
  /** Students this person is connected to. */
  students: string[];
  schoolId?: string;
};
