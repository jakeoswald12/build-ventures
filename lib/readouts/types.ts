/* Weekly readouts: the data model.
   One Project per team per term. Each Week is a frozen snapshot once published.
   Everything a parent or teacher reads is written plainly and tied to a source. */

export type ProgramRole = 'Team leader' | 'Contributor' | 'Builder Scholar'

export type Student = {
  id: string
  name: string
  first: string
  /** e.g. "Senior, Jupiter Christian School" */
  line: string
  schoolId: string
  role: ProgramRole
  joinedWeek: number
  leftWeek?: number
  leftNote?: string
  photo?: string
  /** Other projects this term, by project slug. */
  otherProjects?: string[]
}

export type School = { id: string; name: string; city: string; kind: 'high-school' | 'university' }

export type Milestone = {
  id: string
  title: string
  detail: string
  startedWeek?: number
  doneWeek?: number
}

export type ShowcaseKind = 'website' | 'app' | 'video' | 'internal' | 'social' | 'document'

export type Showcase = {
  id: string
  addedWeek: number
  kind: ShowcaseKind
  title: string
  detail: string
  by?: string[]
  url?: string
  cta?: string
  /** Live page framed in a device. */
  embed?: string
  image?: { phone?: string; laptop?: string; poster?: string }
  device?: 'phone' | 'laptop' | 'both'
  /** Shown when the item cannot be opened publicly. */
  note?: string
  /** Social posts: one card per post. */
  posts?: { url: string; image: string; caption: string; platform: 'Instagram' | 'TikTok' | 'LinkedIn' | 'YouTube' }[]
}

export type Status = 'active' | 'standout' | 'flag' | 'quiet' | 'left'

export type Task = { task: string; done: boolean | null }

export type Clip = { title: string; meeting: string; start: string; src: string; poster?: string; summary: string }

export type StudentWeek = {
  status: Status
  did: string[]
  assigned?: Task[]
  /** Facts behind the status. */
  lastUpdate?: string
  messages: number
  missed?: string[]
  /** Only shown to the student, their parents, their teacher, their principal and staff. */
  flag?: string
  standout?: string
  questions?: string[]
  clip?: Clip
}

export type Source = { channel: string; date: string; by: string; note: string; url?: string }

export type Metric = { label: string; value: number; unit?: string; series: { week: number; value: number }[] }

export type Week = {
  n: number
  start: string
  end: string
  published: string
  status: 'published' | 'draft'
  /** True when nothing material changed. The page says so and stays short. */
  noChange?: boolean
  summary: string
  done: string[]
  wins: string[]
  problems: string[]
  concerns: string[]
  next: string[]
  founderNote?: { quote: string; by: string; source: string }
  questions: string[]
  students: Record<string, StudentWeek>
  featured?: string
  metrics?: Metric[]
  sources: Source[]
}

export type TeamMember = { name: string; role: 'Founder' | 'Project advisor' | 'Team leader'; org?: string; photo?: string; linkedin?: string }

export type Project = {
  slug: string
  term: string
  termLabel: string
  name: string
  founder: { name: string; title: string; company: string }
  advisors: string[]
  /** Shown at the top of the readout: founder, advisors, team leader. */
  team: TeamMember[]
  oneLine: string
  scope: string
  termWeeks: number
  flagRule: string
  pilotNotes?: string[]
  students: Student[]
  milestones: Milestone[]
  showcase: Showcase[]
  weeks: Week[]
}

export type Featured = {
  slug: string
  name: string
  oneLine: string
  asOf: string
  built: string[]
  note?: string
  url?: string
  cta?: string
  progress?: { done: number; total: number }
}

export type ViewerRole = 'public' | 'parent' | 'teacher' | 'principal' | 'student' | 'staff'

export type Recipient = {
  token: string
  role: ViewerRole
  name: string
  email: string
  /** Students this person is connected to. */
  students: string[]
  schoolId?: string
}
