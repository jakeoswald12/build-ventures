/**
 * Build Ventures: the operating plan, 2027–2030, behind the
 * /build-ventures founding-partner page. Every figure on that page comes from
 * the assumptions in this file, so a change here changes the page.
 *
 * Budget only: the plan counts what it costs to run the studio. Participation
 * is free through the 2027–28 school year and paid from fall 2028, but no
 * revenue is assumed here; the paid model that follows is described on the
 * page in words, not modelled.
 */

export const FIRST_YEAR = 2027
export const LAST_YEAR = 2030

/**
 * Projects per term. A fall team keeps its project through spring, so each
 * spring carries the fall before it; new projects start each fall and each
 * summer. Fall 2030 reaches 200 projects: 1,000 students on teams at once.
 */
export const PROJECTS: Record<number, { spring: number; summer: number; fall: number }> = {
  2027: { spring: 20, summer: 10, fall: 40 },
  2028: { spring: 40, summer: 16, fall: 80 },
  2029: { spring: 80, summer: 32, fall: 135 },
  2030: { spring: 135, summer: 54, fall: 200 },
  2031: { spring: 200, summer: 80, fall: 240 },
}

/** Average team: two college students and three high school students. */
export const COLLEGE_PER_TEAM = 2
export const HIGH_SCHOOL_PER_TEAM = 3
export const TEAM_SIZE = COLLEGE_PER_TEAM + HIGH_SCHOOL_PER_TEAM

/** Students each partner school places on teams in a fall term: about 1.7 per high school, 2.7 per college. */
export const STUDENTS_PER_HIGH_SCHOOL = 12 / 7
export const STUDENTS_PER_COLLEGE = 8 / 3

/** Participation is free to everyone through the 2027–28 school year; students and schools start paying in fall 2028. */
export const FREE_THROUGH = 'Spring 2028'
export const PAID_FROM = 'Fall 2028'

/* ─── Team ────────────────────────────────────────────────────────────────── */

/** Salary plus payroll taxes and benefits. */
export const LOADED = 1.25
/** Salaries rise 3% a year. */
export const RAISE = 0.03

export interface Role {
  role: string
  person: string
  /** Month and year the role is paid by the studio. */
  start: string
  startAt: number
  salary: number
}

/** The core team, earmarked by name, in the order they join the payroll. */
export const TEAM: Role[] = [
  { role: 'Managing Partner', person: 'Jake Oswald', start: 'Q1 2027', startAt: 2027, salary: 200_000 },
  { role: 'Managing Partner', person: 'Lars Ostervold', start: 'Q1 2027', startAt: 2027, salary: 200_000 },
  { role: 'Head of Operations', person: 'Marshall Cunningham', start: 'Q2 2027', startAt: 2027.25, salary: 175_000 },
  { role: 'Head of Design', person: 'Nate Steele', start: 'Q2 2027', startAt: 2027.25, salary: 175_000 },
  { role: 'Head of Partnerships, High Schools', person: 'Adam Richardson', start: 'Q1 2028', startAt: 2028, salary: 175_000 },
  { role: 'Head of Partnerships, Universities', person: 'Taylore Hopkins', start: 'Q1 2028', startAt: 2028, salary: 175_000 },
  { role: 'Head of Growth', person: 'Tanner Dobbs', start: 'Q2 2028', startAt: 2028.25, salary: 175_000 },
  { role: 'Head of Investor Relations', person: 'Landen Enns', start: 'Q2 2028', startAt: 2028.25, salary: 175_000 },
]

/**
 * Volunteer project advisors carry 2027. From 2028 the plan budgets paid
 * venture leads, each running about 20 projects full time; if the volunteer
 * model works, fewer are needed and the budget falls.
 */
export const PROJECTS_PER_VENTURE_LEAD = 20
export const VENTURE_LEADS_FROM = 2028
export const VENTURE_LEAD_SALARY = 150_000

/* ─── Student Fellows ─────────────────────────────────────────────────────── */

/** Each Fellow's stipend per year, rising each year. */
export const FELLOW_STIPEND_ANNUAL: Record<number, number> = { 2027: 75_000, 2028: 80_000, 2029: 85_000, 2030: 90_000 }
/** Fellows funded from each fall; new cohorts start in August. */
export const FELLOWS_BY_FALL: Record<number, number> = { 2026: 0, 2027: 2, 2028: 5, 2029: 8, 2030: 10, 2031: 12 }

/* ─── Other costs ─────────────────────────────────────────────────────────── */

export const COSTS = {
  /** A Claude subscription for every student on a team, per term. */
  claudePerStudentTerm: 100,
  /** Firm software (CRM, enrollment, website, accounting), fixed per year. */
  softwareFixed: 36_000,
  /** Software seats per paid team member, per year. */
  softwarePerHead: 6_000,
  /** Travel per paid team member: partner schools, founders, conferences. */
  travelPerHead: 25_000,
  /** Summits, hackathons and student travel: fixed plus per student-term. */
  eventsFixed: 75_000,
  eventsPerStudentTerm: 40,
  /** Insurance, legal and accounting: fixed plus per student-term. */
  adminFixed: 60_000,
  adminPerStudentTerm: 15,
  /** Forming the for-profit entity: counsel, filings, agreements with ACU. 2027 only. */
  formation: 75_000,
  /** Recruiting partner schools and students: conferences, booths, materials. Per new partner school, plus a fixed base. */
  recruitingFixed: 40_000,
  recruitingPerNewSchool: 500,
}

/* ─── The model ───────────────────────────────────────────────────────────── */

export interface BudgetLines {
  team: number
  ventureLeads: number
  fellows: number
  travel: number
  technology: number
  legal: number
  recruiting: number
  contingency: number
}

export interface PlanYear {
  year: number
  /** Projects started in the year: fall and summer teams (spring continues fall). */
  companies: number
  /** Students on teams in the fall term. */
  studentsFall: number
  /** Student seats across spring, summer and fall. */
  studentTerms: number
  highSchools: number
  colleges: number
  /** High school and college students on teams in the fall. */
  highSchoolStudents: number
  collegeStudents: number
  paidTeam: number
  ventureLeads: number
  fellows: number
  lines: BudgetLines
  total: number
}

const fellowsInFall = (y: number) => FELLOWS_BY_FALL[y] ?? 0

/** Budget lines are shown rounded to the nearest $50K. */
export const BUDGET_ROUNDING = 50_000
/** A small reserve each year for the unexpected (a little more in the first year, when the entity is being formed). */
export const CONTINGENCY: Record<number, number> = { 2027: 150_000, 2028: 100_000, 2029: 100_000, 2030: 100_000 }
/** Core team payroll and benefits set directly for these years, in place of the salary model. */
export const TEAM_BUDGET: Record<number, number> = { 2028: 2_100_000, 2029: 2_600_000, 2030: 3_600_000 }
/** Technology subscriptions set directly for these years. */
export const TECHNOLOGY_BUDGET: Record<number, number> = { 2027: 200_000 }
const roundLine = (v: number) => Math.round(v / BUDGET_ROUNDING) * BUDGET_ROUNDING

export function buildPlan(): PlanYear[] {
  const out: PlanYear[] = []
  let prevSchools = 1 // ACU
  for (let y = FIRST_YEAR; y <= LAST_YEAR; y += 1) {
    const k = y - FIRST_YEAR
    const p = PROJECTS[y]
    const studentTerms = (p.spring + p.summer + p.fall) * TEAM_SIZE
    const highSchools = Math.round((p.fall * HIGH_SCHOOL_PER_TEAM) / STUDENTS_PER_HIGH_SCHOOL)
    const colleges = Math.round((p.fall * COLLEGE_PER_TEAM) / STUDENTS_PER_COLLEGE)
    const inflate = (1 + RAISE) ** k

    let team = 0
    let headYears = 0
    let paidTeam = 0
    for (const r of TEAM) {
      const share = Math.max(0, Math.min(1, y + 1 - r.startAt))
      if (share > 0) paidTeam += 1
      headYears += share
      team += share * r.salary * inflate * LOADED
    }
    const peak = Math.max(p.spring, p.fall)
    const ventureLeads = y >= VENTURE_LEADS_FROM ? Math.ceil(peak / PROJECTS_PER_VENTURE_LEAD) : 0
    const ventureLeadCost = ventureLeads * VENTURE_LEAD_SALARY * inflate * LOADED
    headYears += ventureLeads

    const fellows = fellowsInFall(y)
    const fellowCost = ((7 * fellowsInFall(y - 1) + 5 * fellows) * FELLOW_STIPEND_ANNUAL[y]) / 12

    const travel = headYears * COSTS.travelPerHead * inflate + COSTS.eventsFixed + studentTerms * COSTS.eventsPerStudentTerm
    const technology = COSTS.softwareFixed + headYears * COSTS.softwarePerHead * inflate + studentTerms * COSTS.claudePerStudentTerm
    const legal = COSTS.adminFixed + studentTerms * COSTS.adminPerStudentTerm + (y === FIRST_YEAR ? COSTS.formation : 0)
    const schools = highSchools + colleges
    const recruiting = COSTS.recruitingFixed + Math.max(0, schools - prevSchools) * COSTS.recruitingPerNewSchool
    prevSchools = schools

    const lines: BudgetLines = {
      team: TEAM_BUDGET[y] ?? roundLine(team),
      ventureLeads: roundLine(ventureLeadCost),
      fellows: roundLine(fellowCost),
      travel: roundLine(travel),
      technology: TECHNOLOGY_BUDGET[y] ?? roundLine(technology),
      legal: roundLine(legal),
      recruiting: roundLine(recruiting),
      contingency: CONTINGENCY[y] ?? 100_000,
    }
    const total = Object.values(lines).reduce((a, b) => a + b, 0)

    out.push({
      year: y,
      companies: p.fall + p.summer,
      studentsFall: p.fall * TEAM_SIZE,
      studentTerms,
      highSchools,
      colleges,
      highSchoolStudents: p.fall * HIGH_SCHOOL_PER_TEAM,
      collegeStudents: p.fall * COLLEGE_PER_TEAM,
      paidTeam,
      ventureLeads,
      fellows,
      lines,
      total,
    })
  }
  return out
}

export const PLAN: PlanYear[] = buildPlan()
export const FIVE_YEAR_TOTAL = PLAN.reduce((a, r) => a + r.total, 0)

export const BUDGET_LINE_LABELS: { key: keyof BudgetLines; label: string }[] = [
  { key: 'team', label: 'Core team payroll and benefits' },
  { key: 'ventureLeads', label: 'Venture leads payroll and benefits' },
  { key: 'fellows', label: 'Student Fellows stipends' },
  { key: 'travel', label: 'Travel and events' },
  { key: 'technology', label: 'Technology subscriptions' },
  { key: 'legal', label: 'Legal, insurance and accounting' },
  { key: 'recruiting', label: 'Student recruiting events' },
  { key: 'contingency', label: 'Contingency' },
]
