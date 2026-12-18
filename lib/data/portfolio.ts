/**
 * The startups Build features on /portfolio, in this order: Launch.Kids, Unify, Crowdi, Redlin. Copy is drawn from
 * each company's own site (unify.build, launch.kids), the Crowdi repo's README,
 * and the Redlin draft site (redlin.io; drafted earlier as "Gridline" and "Redline").
 */
export type PortfolioCompany = {
  key: string
  name: string
  /** The company's own one-line pitch. */
  line: string
  what: string
  stage: string
  href?: string
  hrefLabel?: string
  image?: string
  /** A white logo shown in place of the name (inverted to black in light mode; Crowdi's and Redlin's are drawn in CrowdiLogo.tsx and RedlinLogo.tsx), and its height relative to the others. */
  logo?: string
  /** A full-colour pair used instead of `logo` (no inverting): white type for dark mode, black type for light. */
  logoPair?: { dark: string; light: string }
  logoScale?: number
}

export const PORTFOLIO: PortfolioCompany[] = [
  {
    key: 'launch-kids',
    name: 'Launch.Kids',
    line: 'Kids build real apps. Real games. Real software.',
    what:
      'A kid says what they want and Launch builds it in seconds. One workspace for ages 5 and up, at home, in class or across a whole school.',
    stage: 'Free to start',
    href: 'https://launch.kids',
    hrefLabel: 'launch.kids',
    image: '/images/portfolio/launch-kids.jpg',
    logoPair: { dark: '/images/portfolio/launch-kids-logo-dark.png', light: '/images/portfolio/launch-kids-logo-light.png' },
    logoScale: 0.72,
  },
  {
    key: 'unify',
    name: 'Unify',
    line: 'Self-building software for nonprofits and churches.',
    what:
      'Unify reads Planning Center or Rock with the access you already have and shows what’s stuck: quiet follow-ups, new people nobody has called. Nothing changes without a person’s yes.',
    stage: 'Private beta',
    href: 'https://unify.build',
    hrefLabel: 'unify.build',
    image: '/images/portfolio/unify.jpg',
    logo: '/images/build-ventures/logos/unify.png',
    logoScale: 1,
  },
  {
    key: 'crowdi',
    name: 'Crowdi',
    line: 'Ads made by the crowd, for the crowd.',
    what:
      'Anyone can make an ad and anyone can fund one. Crowdi runs it on TikTok, and the creator earns from every dollar it raises.',
    stage: 'Private beta',
    href: 'https://crowdi.co',
    hrefLabel: 'crowdi.co',
    logoScale: 0.82,
    image: '/images/portfolio/crowdi.jpg',
  },
  {
    key: 'redlin',
    name: 'Redlin',
    line: 'AI-powered quality control for architects and engineers.',
    what:
      'Redlin checks a drawing set against your prototype and change notices and pins every finding to its sheet and grid. When it can’t confirm an answer it says Not Found, and your reviewers make every call.',
    stage: 'In development',
    href: 'https://redlin.io',
    hrefLabel: 'redlin.io',
    logoScale: 0.78,
  },
]
