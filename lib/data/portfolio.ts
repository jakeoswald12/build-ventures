/**
 * The startups BUILD features on /portfolio, in this order. Copy is drawn from
 * each company's own site (unify.build, launch.kids), the Crowdi repo's README,
 * and the Redline draft site (written as "Gridline"; Redline is the working name).
 */
export type PortfolioCompany = {
  key: string
  name: string
  /** The company's own one-line pitch. */
  line: string
  what: string
  points: { k: string; v: string }[]
  stage: string
  href?: string
  hrefLabel?: string
  image?: string
}

export const PORTFOLIO: PortfolioCompany[] = [
  {
    key: 'unify',
    name: 'Unify',
    line: 'Self-building software for churches.',
    what:
      'Unify connects to Planning Center or Rock and reads it as you, with the access you already have. It shows what is stuck in a church’s data: follow-ups gone quiet, new people nobody has called, groups nobody can find. Staff can ask it questions or have it build a page, and nothing is written back without a person’s yes.',
    points: [
      { k: 'For', v: 'Church staff and care teams' },
      { k: 'Works with', v: 'Planning Center and Rock' },
      { k: 'How', v: 'Connect, see, ask, approve' },
    ],
    stage: 'Private beta',
    href: 'https://unify.build',
    hrefLabel: 'unify.build',
    image: '/images/portfolio/unify.jpg',
  },
  {
    key: 'launch-kids',
    name: 'Launch.Kids',
    line: 'Kids build real apps. Real games. Real software.',
    what:
      'A kid says what they want, Launch builds it, and seconds later they are playing it. One workspace for ages 5 and up, at home, in class or across a whole school: a chore chart that turns stars into screen time, a times-tables race to the moon, a recycling leaderboard every class checks on Friday.',
    points: [
      { k: 'For', v: 'Kids 5 and up, parents and teachers' },
      { k: 'Built for trust', v: 'No ads, no data sales, no tracking; COPPA and FERPA from day one' },
      { k: 'Sign-in', v: 'A code, with no email and no social feed' },
    ],
    stage: 'Free to start',
    href: 'https://launch.kids',
    hrefLabel: 'launch.kids',
    image: '/images/portfolio/launch-kids.jpg',
  },
  {
    key: 'crowdi',
    name: 'Crowdi',
    line: 'Ads made by the crowd. Funded by the crowd.',
    what:
      'Anyone can make an ad and anyone can fund one. Crowdi runs it on TikTok, and the creator earns from every dollar it raises. Nonprofits and businesses post briefs asking their audience to make ads for them, approve the ones they like, and keep funding whatever performs.',
    points: [
      { k: 'For', v: 'Creators, nonprofits and brands' },
      { k: 'The split', v: '90% ad spend, 7.5% to the creator, 2.5% to Crowdi' },
      { k: 'First ad', v: 'The Girl in the Middle, for Adoption Is An Option' },
    ],
    stage: 'Prototype',
    image: '/images/portfolio/crowdi.jpg',
  },
  {
    key: 'redline',
    name: 'Redline',
    line: 'AI QA/QC for architecture teams.',
    what:
      'Redline checks a drawing set against your prototype and change notices, and fills in your code review with the section cited on every answer. Every finding is pinned to its sheet and grid and sorted by what it needs from you. When it can’t confirm an answer, it says Not Found, and your reviewers make every call.',
    points: [
      { k: 'For', v: 'Architecture teams and plan reviewers' },
      { k: 'Two tools', v: 'Drawings checks the set; Code fills in the review' },
      { k: 'Private', v: 'Drawings are read in the browser and never uploaded' },
    ],
    stage: 'In development',
  },
]
