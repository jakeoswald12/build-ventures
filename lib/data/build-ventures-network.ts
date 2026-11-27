/**
 * How the Build partner network grows, month by month, for the slider map on
 * /build-ventures. School counts come from the five-year plan
 * (lib/data/build-ventures-plan.ts): each fall's count is the plan's number,
 * and the months between are filled in evenly. Schools appear in the order of
 * the 2030 network list (lib/data/venture-studio-map.ts), which starts with
 * today's partners.
 */

import { COLLEGE_PER_TEAM, HIGH_SCHOOL_PER_TEAM, PLAN, PROJECTS, STUDENTS_PER_COLLEGE, STUDENTS_PER_HIGH_SCHOOL } from './build-ventures-plan'

export const START_YEAR = 2027
export const END_YEAR = 2030
/** Months on the slider: January 2027 through December 2030. */
export const MONTHS = (END_YEAR - START_YEAR + 1) * 12

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

type Term = 'spring' | 'summer' | 'fall'
const termOf = (month: number): Term => (month <= 4 ? 'spring' : month <= 6 ? 'summer' : 'fall')

const hsFor = (projects: number) => Math.round((projects * HIGH_SCHOOL_PER_TEAM) / STUDENTS_PER_HIGH_SCHOOL)
const colFor = (projects: number) => Math.round((projects * COLLEGE_PER_TEAM) / STUDENTS_PER_COLLEGE)

const companiesIn = (year: number) => PLAN.find((r) => r.year === year)!.companies

/**
 * Partner counts and the startup rate at fixed points: January 2027 (spring
 * 2027 teams), then each August. Startups per year at each August is that
 * year's planned count; in January 2027 it is scaled down by the smaller
 * network.
 */
const FIRST_FALL_HS = hsFor(PROJECTS[2027].fall)
const CHECKPOINTS: { at: number; hs: number; col: number; startups: number }[] = [
  { at: 0, hs: hsFor(PROJECTS[2027].spring), col: colFor(PROJECTS[2027].spring), startups: Math.round((companiesIn(2027) * hsFor(PROJECTS[2027].spring)) / FIRST_FALL_HS) },
  ...[2027, 2028, 2029, 2030].map((y) => ({ at: (y - START_YEAR) * 12 + 7, hs: hsFor(PROJECTS[y].fall), col: colFor(PROJECTS[y].fall), startups: companiesIn(y) })),
]

export interface NetworkPoint {
  label: string
  term: string
  highSchools: number
  colleges: number
  highSchoolStudents: number
  collegeStudents: number
  startupsPerYear: number
}

export function networkAt(index: number): NetworkPoint {
  const i = Math.max(0, Math.min(MONTHS - 1, index))
  const year = START_YEAR + Math.floor(i / 12)
  const month = i % 12
  const last = CHECKPOINTS[CHECKPOINTS.length - 1]
  let hs = last.hs
  let col = last.col
  let startups = last.startups
  for (let k = 0; k < CHECKPOINTS.length - 1; k += 1) {
    const a = CHECKPOINTS[k]
    const b = CHECKPOINTS[k + 1]
    if (i >= a.at && i <= b.at) {
      const t = (i - a.at) / (b.at - a.at)
      hs = a.hs + (b.hs - a.hs) * t
      col = a.col + (b.col - a.col) * t
      startups = a.startups + (b.startups - a.startups) * t
      break
    }
  }
  const term = termOf(month)
  // Students on teams follow the schools, so the counts rise smoothly with the
  // network rather than jumping from term to term.
  return {
    label: `${MONTH_NAMES[month]} ${year}`,
    term: `${term[0].toUpperCase()}${term.slice(1)} ${year}`,
    highSchools: Math.round(hs),
    colleges: Math.round(col),
    highSchoolStudents: Math.round(hs * STUDENTS_PER_HIGH_SCHOOL),
    collegeStudents: Math.round(col * STUDENTS_PER_COLLEGE),
    startupsPerYear: Math.round(startups),
  }
}
