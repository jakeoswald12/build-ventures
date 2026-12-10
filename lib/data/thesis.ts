/**
 * The BUILD Ventures thesis, in plain, literal language. Ported from the West
 * Ventures site (gowest.ventures/thesis).
 *
 * The page (app/thesis/page.tsx) lays these sections out in order, with links
 * to the longer essays in between. The essays carry the sourced history and
 * research; this outline stays short, direct and literal.
 */

export const THESIS_SUMMARY =
  'BUILD Ventures finds young people with exceptional ability, puts them to work for proven founders and operators, and builds companies with them. This page states why the studio exists and how it operates.'

export const OVERVIEW_INTRO =
  'BUILD Ventures is a venture studio affiliated with Austin Christian University. It works with companies through student teams, and builds companies of its own.'

/** What the studio is, in three parts. */
export const OVERVIEW = [
  {
    title: 'Purpose',
    text: 'Find young people with unusual ability, train them on real company work, and build companies with them. The goal is 1,000 builders who go on to found or lead companies in their industries.',
  },
  {
    title: 'Structure',
    text: 'A for-profit company, separately owned and permanently affiliated with Austin Christian University. A share of profits goes to ACU’s endowment.',
  },
  {
    title: 'Work',
    text: 'Founders bring projects to student teams, who work on them for a semester for course credit. The studio also co-founds companies with operators and holds equity in them. Companies and investors do not pay.',
  },
]

/** Section index, in page order. */
export const SECTIONS = [
  { id: 'philosophy', title: 'Philosophy' },
  { id: 'model', title: 'Model' },
  { id: 'opportunities', title: 'Opportunities' },
  { id: 'projects', title: 'Projects' },
  { id: 'flywheel', title: 'Flywheel' },
  { id: 'requests', title: 'Requests' },
] as const

export const PHILOSOPHY = [
  'The West produced the largest improvement in human life on record. Its principles are the rule of law, free markets, free speech, industriousness, honor, and the belief that every person bears the image of God and is meant to create. They grew out of the Christian faith, and they still work. What has weakened is the West’s confidence in them and its habit of building. It has fewer children, less faith, less trust and more debt than at any time in living memory, and too few of its young people are given real work at the age when it would shape them most.',
  'The studio holds that this can be reversed, and that argument alone will not reverse it. The case for the West has to be shown: young people building excellent companies, in public, for reasons larger than themselves. BUILD Ventures finds young people with the makings of greatness and puts them to work alongside proven founders and operators. It prepares them for the burden of leadership and stewardship, so that they pursue glory, honor and self-sacrifice rather than wealth, accolades or comfort.',
]

export const MODEL = {
  intro: [
    'The thesis is not tied to an industry. The studio’s advantage is its model: free work, done by a large group of the country’s most capable young people, for the most experienced founders and operators.',
    'The old words for the arrangement are kings and cupbearers. Kings are proven owners and operators with more opportunities than time. Cupbearers are capable young people who need real work and someone to learn from. The studio’s job is to match them, at scale.',
    'The arrangement works because each side gets what it lacks. Founders get capable help, at no cost, on work they have no time for. Students get real work, someone to learn from and academic credit. And when a project turns up an opportunity worth building, the studio builds it with the operator who found it, as a joint venture. It expects to start about six companies a year this way.',
  ],
}

export const OPPORTUNITIES = [
  'An 18-year-old’s business ideas are usually poor. That is not a lack of intelligence; it is a lack of information. Ask someone who has built three or four companies and they already have ideas for the fourth and fifth, and they can say where the opportunity is and why.',
  'Great business opportunities are discovered, not invented. Like a paleontologist who knows where to dig, the people who find them have spent years in an industry and can see a need before anyone has named it.',
  'So students do not start with their own ideas. They work on problems and opportunities that proven operators have already found, and learn to see them.',
]

export const PROJECTS = [
  'A project is one term of work by one team, for one founder, against a written scope. Terms run in fall, spring and summer. The founder brings a real problem and about an hour a week; the company pays nothing and keeps all equity and intellectual property. Participation is free to students through the 2027–28 school year. Students give 3 to 10 hours a week and earn academic credit.',
  'An average team is two college students and three high school Builder Scholars, coached by an experienced volunteer project advisor. In the first week the founder and the advisor write the scope, a week-by-week plan of what will be delivered. The team then meets twice a week, once with the advisor and once with the founder, and delivers at the end of the term. Students who deliver are invited to lead a team.',
]

export const FLYWHEEL = [
  'The studio recruits the best students from high schools and colleges across the country and matches them with the best founders and operators. Excellent work attracts proven operators. Proven operators identify great opportunities. Great opportunities attract elite students, who produce more excellent work.',
  'Each turn makes the next one easier, and the advantage is how many of both are in one place. The plan grows the network to 500 partner schools by 2030: 350 high schools and 150 colleges and universities.',
]

export const REQUESTS = [
  { label: 'Founders and operators', text: 'Bring a problem or an opportunity your company cannot get to.' },
  { label: 'Investors', text: 'Send one or two portfolio companies a term.' },
  { label: 'Universities and high schools', text: 'Send your best students to work on teams.' },
  { label: 'Parents and teachers', text: 'Nominate students with unusual ability.' },
]

/** The essays, one per thesis section (Projects and Requests have none). */
export const ESSAYS = [
  {
    href: '/thesis/the-inheritance',
    title: 'The Inheritance',
    text: 'What the West built, the evidence that it is being spent, and why the answer is to build again.',
    image: '/thesis/course-of-empire/3-consummation.jpg',
    section: 'philosophy',
  },
  {
    href: '/thesis/kings-and-cupbearers',
    title: 'Kings & Cupbearers',
    text: 'Great builders stand on the shoulders of earlier ones. On apprenticeship, earned trust, and why a king’s presence predicts what a young person will build.',
    image: '/thesis/art/nehemiah-dore.jpg',
    section: 'model',
  },
  {
    href: '/thesis/sculptures-vs-fossils',
    title: 'Sculptures vs Fossils',
    text: 'There is no such thing as a business idea, only an accurate diagnosis of a need about to be met. On fossil hunters, and the kind of visionary worth following.',
    image: '/thesis/art/peale-mastodon.jpg',
    section: 'opportunities',
  },
  {
    href: '/thesis/critical-mass',
    title: 'Critical Mass',
    text: 'A network grows more valuable with every member. On Metcalfe’s law, density, and the point at which the flywheel turns on its own.',
    image: '/thesis/art/trouvelot-milky-way-wide.jpg',
    section: 'flywheel',
  },
] as const
