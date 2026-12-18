/**
 * The BUILD Ventures thesis, in plain, literal language. Ported from the West
 * Ventures site (gowest.ventures/thesis).
 *
 * The page (app/thesis/page.tsx) lays these sections out in order, with links
 * to the longer essays in between. The essays carry the sourced history and
 * research; this outline stays short, direct and literal.
 */

export const THESIS_SUMMARY =
  'At BUILD Ventures, we pair exceptional high school and college students with proven operators. Some of those semester projects grow into joint ventures.'

export const OVERVIEW_INTRO =
  'Build Ventures is a venture studio affiliated with Austin Christian University. It works with companies through student teams, and builds companies of its own.'

/** What the studio is, in three parts. */
export const OVERVIEW = [
  {
    title: 'Purpose',
    text: 'We want 1,000 of our students to go on to found or lead companies. We start by finding out who can take responsibility for a piece of someone else’s business.',
  },
  {
    title: 'Structure',
    text: 'We’re affiliated with Austin Christian University. Our plan calls for a separately owned, for-profit studio with a permanent tie to ACU and a share of profits going to its endowment.',
  },
  {
    title: 'Work',
    text: 'A founder gives a student team a semester’s project and about an hour a week. Students earn course credit. The company pays nothing and keeps the equity and intellectual property.',
  },
]

/** Section index, in page order. */
export const SECTIONS = [
  { id: 'philosophy', title: 'Philosophy' },
  { id: 'model', title: 'Model' },
  { id: 'opportunities', title: 'Opportunities' },
  { id: 'flywheel', title: 'Flywheel' },
  { id: 'involved', title: 'Get involved' },
] as const

export const PHILOSOPHY = [
  'We think we’re spending the West’s Christian inheritance. We want the freedom to start a company and keep the profits. We also believe we’ll answer to God for what we do with that freedom.',
  'Take the student who works on a project for course credit. She bears the image of God. If we give her a semester of errands, we’ve spent part of her education on our own convenience. We want her to build something the company will use and to have her name on it. Her classmates ought to be able to see what she did. That’s a better argument for a life of Christian service than we can make in a speech.',
]

export const MODEL = {
  intro: [
    'If you bring us a project, we ask you to meet with the students every week, especially the weeks when the work is wrong and it would be faster to fix it yourself.',
    'We call the two parties kings and cupbearers. The king is an operator with more opportunities than time. The cupbearer is a student who earns a harder assignment by doing the first one well. A volunteer advisor coaches the team between meetings with the founder.',
    'Sometimes the founder has a problem other companies would pay to solve. We can then agree to start a separate company with the operator and share ownership. Our goal is about six such joint ventures a year. We also start companies of our own.',
  ],
}

export const OPPORTUNITIES = [
  'We wouldn’t ask an 18-year-old to pitch us a business in commercial construction. We’d put the student to work with someone who builds health clubs.',
  'At Life Time, a new club means another set of drawings to check against local building codes. Our students built software to find the applicable codes and check drawings.',
  'The operator knew where to dig. The next question for us is whether anyone else would buy the software. A useful tool for one company can be a perfectly good semester’s work and a poor business.',
]

export const PROJECTS = [
  'A project is one term of work by one team, for one founder, against a written scope. Terms run in fall, spring and summer. The founder brings a real problem and about an hour a week; the company pays nothing and keeps all equity and intellectual property. Participation is free to students through the 2027–28 school year. Students give 3 to 10 hours a week and earn academic credit.',
  'An average team is two college students and three high school Builder Scholars, coached by an experienced volunteer project advisor. In the first week the founder and the advisor write the scope, a week-by-week plan of what will be delivered. The team then meets twice a week, once with the advisor and once with the founder, and delivers at the end of the term. Students who deliver are invited to lead a team.',
]

export const FLYWHEEL = [
  'We want a founder to come back next semester with a harder problem and bring another founder along. That gives a teacher a good reason to send us the most capable student in the class. If the student does excellent work, we ought to get another introduction.',
  'Our goal for 2030 is 500 partner schools: 350 high schools and 150 colleges and universities. We could hit that number and still have to recruit every founder from scratch. Repeat projects and introductions will tell us whether the flywheel works.',
]

export const REQUESTS = [
  { label: 'Founders and operators', text: 'Bring us a project you can review each week.' },
  { label: 'Investors', text: 'Introduce us to a portfolio founder with a project.' },
  { label: 'Universities and high schools', text: 'Talk to us about offering studio projects for credit.' },
  { label: 'Teachers and administrators', text: 'Nominate a student you’d trust to lead a team.' },
]

/** The essays, one per thesis section (Projects and Requests have none). */
export const ESSAYS = [
  {
    href: '/thesis/the-inheritance',
    title: 'The Inheritance',
    text: 'What a founder owes a student who works for course credit, and why we think it’s a Christian obligation.',
    image: '/thesis/course-of-empire/3-consummation.jpg',
    section: 'philosophy',
  },
  {
    href: '/thesis/kings-and-cupbearers',
    title: 'Kings & Cupbearers',
    text: 'Before Nehemiah asked the king for timber to rebuild Jerusalem’s walls, he served him wine.',
    image: '/thesis/art/nehemiah-dore.jpg',
    section: 'model',
  },
  {
    href: '/thesis/sculptures-vs-fossils',
    title: 'Sculptures vs Fossils',
    text: 'Charles Willson Peale knew where to dig for a mastodon. We look for operators who know their industry that well.',
    image: '/thesis/art/peale-mastodon.jpg',
    section: 'opportunities',
  },
  {
    href: '/thesis/critical-mass',
    title: 'Critical Mass',
    text: 'Why we’d rather have a school full of people who work together than a long list of names.',
    image: '/thesis/art/trouvelot-milky-way-wide.jpg',
    section: 'flywheel',
  },
] as const
