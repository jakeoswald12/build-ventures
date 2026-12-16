// Startups deck — slideshow variant of the /startups page.
//
// Routed at /startups-b. Reuses the portfolio deck primitives end-to-end
// (PortfolioDeck + the Slide* templates) — the only divergence is this data
// file and the page-level metadata. It reshapes the single-scroll /startups
// accelerator page into the same "museum wall" deck format perfected on
// /builder-scholars: a calm cream field, navy ink, one quiet bronze mark.
//
// Slide order is driven by `.order`; reorder freely without breaking
// ?slide=<slug> share links. Images are reused from the existing
// /public/images tree (cohort marks, accelerator photos, Jake's headshot).

import type {
  Capability,
  IntroApplySlide,
  IntroOpenerSlide,
  IntroThemeSlide,
  Slide,
} from './portfolio.types'
import { STRATOFIED_CARD, TESTIMONIALS, VENTURE_CARDS } from './portfolio-projects'

// ─── Accelerator disciplines (the index reused from the portfolio deck) ───────

const DISCIPLINES: Capability[] = [
  { label: 'Research', description: 'Validate problems and uncover opportunities.' },
  { label: 'Strategy', description: 'Define direction and create winning plans.' },
  { label: 'UX/UI', description: 'Design intuitive experiences people love.' },
  { label: 'Software', description: 'Build scalable, reliable, high-quality products.' },
  { label: 'Branding', description: 'Shape an identity people remember and trust.' },
  { label: 'Media', description: 'Produce video and visuals that capture attention.' },
  { label: 'Marketing', description: 'Tell your story and reach the right audience.' },
  { label: 'Sales', description: 'Turn interest into customers and momentum.' },
]

// ─── Slides ──────────────────────────────────────────────────────────────────

const OPENER: IntroOpenerSlide = {
  kind: 'intro-opener',
  slug: 'accelerator',
  order: 1,
  // The tagline rides on the eyebrow (single mono line under the title, no
  // bronze square) while the program name is the serif headline.
  eyebrow: 'You Dream It. We Build It.',
  title: 'Startup Accelerator for\nChristian Entrepreneurs',
  blurb:
    'Experienced mentors + brilliant students = companies that change the world.',
  capabilities: DISCIPLINES,
}

// "What is the accelerator?" — broad framing for any audience (founder or
// student), with the overview film embedded in the right column.
const ACCELERATOR_INTRO: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'what-is-the-accelerator',
  order: 2,
  eyebrow: 'At the heart of the program',
  title: 'What is the\nStartup Accelerator?',
  blurb:
    'The accelerator is a symbiosis. Students need to hone their craft by working on real companies; founders need extra hands and creative ideas. So we bring them together, ship excellent work, and *everybody wins.*',
  showBlurb: true,
  cta: { label: 'Apply Now', href: '?slide=get-involved' },
  videoEmbed: { videoId: 'fRzxBW_DL34', label: 'Watch the overview' },
}

const OFFER: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'the-offer',
  order: 3,
  eyebrow: 'For founders',
  showEyebrow: true,
  title: 'Bring your idea to life\nat **zero cost.**',
  blurb:
    "What business idea would you launch if you had the time? Partner with ACU's accelerator to bring it to life at zero cost — and keep 100% of the equity and IP. What's in it for us? Students build skills, develop character, and earn course credit working on real-world businesses.",
  showBlurb: true,
  cta: { label: 'Apply Now', href: '?slide=get-involved' },
  // Right column mirrors the accelerator slide on /builder-scholars: the
  // discipline index plus a founder testimonial.
  capabilities: DISCIPLINES,
  capabilitiesLabel: 'Accelerator Disciplines',
  pullQuotes: [TESTIMONIALS.kronlokken],
}

const LEARNING: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'learning-by-doing',
  order: 4,
  eyebrow: 'For students',
  showEyebrow: true,
  title: 'Less time in lectures.\nMore time **in the field.**',
  blurb:
    'Students learn the way founders do — by getting their hands dirty. Real projects, real mentors, and the freedom to launch something of their own.',
  showBlurb: true,
  cta: { label: 'Apply Now', href: '?slide=get-involved' },
  features: [
    {
      label: 'Elite Portfolio',
      description:
        'Real projects, real companies, real results. A portfolio that sets students apart before their careers even begin.',
    },
    {
      label: 'Powerful Network',
      description:
        'Direct access to founders, investors, and mentors — the kind of relationships that open doors for decades.',
    },
    {
      label: 'Deep Community',
      description:
        'Build cool stuff alongside classmates, staff, and faculty who share your worldview — and your drive to turn ideas into real companies.',
    },
    {
      label: 'Fun Curriculum',
      description:
        'No more boring lectures, busywork, or cram-and-forget exams. Learn by doing — the way school was always supposed to be.',
    },
  ],
}

const PORTFOLIO: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'portfolio',
  order: 5,
  eyebrow: 'Proof of work',
  title: 'A growing portfolio of\nworld-class ventures.',
  blurb:
    'Take a look through a few of the 50+ Christian-led companies ACU students are working on. Click below to network with a few of our student leaders, or check out a few past projects {direction}.',
  showBlurb: true,
  // Student-leader LinkedIn frames (from the Builder Scholars deck) render
  // under the blurb in the left column.
  people: [
    {
      name: 'Noah Nugent',
      href: 'https://www.linkedin.com/in/noah-nugent-131119291/',
      image: '/images/builder-scholars/student-headshots/noah headshot.jpg',
      imageScale: 1.6,
      imageX: 9,
      imageY: -6,
    },
    {
      name: 'Yakira Cardoso',
      href: 'https://www.linkedin.com/in/yakira-cardoso-334047381/',
      image: '/images/builder-scholars/student-headshots/yakira headshot.jpg',
      imageScale: 1.6,
      imageX: 9,
    },
    {
      name: 'Jaydin Vasquez',
      href: 'https://www.linkedin.com/in/jaydin-vasquez-033427233/',
      image: '/images/builder-scholars/student-headshots/jaydin headshot.jpg',
      imageScale: 1.7,
      imageX: 9,
      imageY: -6,
    },
    {
      name: 'Acacia Burnett',
      href: 'https://www.linkedin.com/in/acaciaburnett/',
      image: '/images/builder-scholars/student-headshots/acacia headshot.jpg',
      imageScale: 1.6,
      imageX: 5,
      imageY: -6,
    },
    {
      name: 'Antony Elzerman',
      href: 'https://www.linkedin.com/in/antony-elzerman/',
      image: '/images/builder-scholars/student-headshots/antony headshot.jpg',
      imageScale: 1.85,
      imageX: 12,
      imageY: -14,
    },
    {
      name: 'Josh Siemens',
      href: 'https://www.linkedin.com/in/josh-siemens-a3b6292a7/',
      image: '/images/builder-scholars/student-headshots/josh headshot.jpg',
      imageScale: 2.35,
      imageX: -1,
      imageY: -26,
    },
  ],
  cards: VENTURE_CARDS,
}

// A head start on networking — the partner ecosystem wall (adapted from the
// Builder Scholars deck), reframed for the accelerator's own students.
const NETWORKING: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'networking',
  order: 6,
  eyebrow: 'Our ecosystem',
  title: 'Plug into a robust network.',
  blurb:
    "Whether you're a founder or a student, joining the accelerator plugs you into a deep ecosystem of Christian investors, foundations, studios, and entrepreneurial organizations — the kind of friends, mentors, and future partners who open doors for years.",
  showBlurb: true,
  cta: { label: 'Apply Now', href: '?slide=get-involved' },
  cards: [
    // Capital & investors
    { name: "Sovereign's Capital", href: 'https://sovereignscapital.com', image: '/images/builder-scholars/partners/sovereigns-capital-2.png', group: 'Capital & investors' },
    { name: 'Wave Ventures', href: 'https://www.waveventures.com', image: '/images/builder-scholars/partners/wave-ventures-2.png', group: 'Capital & investors' },
    { name: 'Mission 3A', href: 'https://www.mission3a.com', image: '/images/builder-scholars/partners/mission-3a-2.webp', group: 'Capital & investors' },
    { name: 'Waterstone Impact Fund', href: 'https://waterstoneimpactfund.com', image: '/images/builder-scholars/partners/waterstone-2.jpg', group: 'Capital & investors' },
    { name: '11 Tribes', href: 'https://11tribes.vc', image: '/images/builder-scholars/partners/11-tribes-2.jpg', objectPosition: 'center 30%', group: 'Capital & investors' },
    { name: 'Eagle Venture Fund', href: 'https://www.eagleventurefund.com', image: '/images/builder-scholars/partners/eagle-venture-fund.jpg', objectPosition: 'center 25%', group: 'Capital & investors' },
    { name: 'Our Appologies', href: 'https://www.ourappologies.com', image: '/images/builder-scholars/partners/our-appologies-2.png', group: 'Capital & investors' },
    { name: 'Keystone Capital', href: 'https://keystone-investing.com', image: '/images/builder-scholars/partners/keystone-2.webp', objectPosition: 'center 30%', group: 'Capital & investors' },
    { name: 'Stackhouse Ventures', href: 'https://stackhouseventures.com', image: '/images/builder-scholars/partners/stackhouse-hero.jpg', group: 'Capital & investors' },

    // Studios & Accelerators
    { name: 'Praxis', href: 'https://www.praxis.co', image: '/images/builder-scholars/partners/praxis-2.png', objectPosition: 'center 62%', group: 'Studios & Accelerators' },
    { name: 'Eagle Venture Studio', href: 'https://eagleventurestudio.com', image: '/images/builder-scholars/partners/eagle-venture-studio.jpg', objectPosition: 'center 25%', group: 'Studios & Accelerators' },
    { name: 'Missional Labs', href: 'https://missionallabs.co', image: '/images/builder-scholars/partners/missional-labs-2.webp', group: 'Studios & Accelerators' },
    { name: 'Builders + Backers', href: 'https://www.buildersandbackers.com', image: '/images/builder-scholars/partners/builders-backers-hero.png', objectPosition: 'center 28%', group: 'Studios & Accelerators' },
    { name: 'Startup Garage', href: 'https://www.startupgarage.org', image: '/images/builder-scholars/partners/startup-garage-2.webp', objectPosition: 'center 70%', group: 'Studios & Accelerators' },

    // Ecosystem & community
    { name: 'Faith Driven Entrepreneur', href: 'https://faithdrivenentrepreneur.org', image: '/images/builder-scholars/partners/faith-driven-entrepreneur-hero.jpg', objectPosition: 'center 30%', group: 'Ecosystem & community' },
    { name: "Solving the World's Greatest Problems", href: 'https://solving.org', image: '/images/builder-scholars/partners/swgp-hero.jpg', objectPosition: 'center 42%', group: 'Ecosystem & community' },
    { name: "The Lion's Den", href: 'https://www.thelionsden.us', image: '/images/builder-scholars/partners/lions-den-hero.jpg', group: 'Ecosystem & community' },
    { name: 'Christian Economic Forum', href: 'https://christianeconomicforum.com', image: '/images/builder-scholars/partners/christian-economic-forum-hero.jpg', objectPosition: 'center 58%', group: 'Ecosystem & community' },
    { name: 'C12', href: 'https://www.joinc12.com', image: '/images/builder-scholars/partners/c12-2.jpg', objectPosition: 'center 38%', group: 'Ecosystem & community' },
    { name: 'SeedTree Group', href: 'https://www.seedtreegroup.com', image: '/images/builder-scholars/partners/seedtree-hero.jpg', objectPosition: 'center 18%', group: 'Ecosystem & community' },
    { name: 'Commissioned', href: 'https://www.livingcommissioned.com', image: '/images/builder-scholars/partners/commissioned-hero.jpg', objectPosition: 'center bottom', group: 'Ecosystem & community' },

    // Philanthropy & Giving
    { name: 'National Christian Foundation', href: 'https://www.ncfgiving.com', image: '/images/builder-scholars/partners/ncf-hero.jpg', group: 'Philanthropy & Giving' },
    { name: 'Impact Foundation', href: 'https://www.impactfoundation.org', image: '/images/builder-scholars/partners/impact-foundation-hero.png', objectPosition: 'center 30%', group: 'Philanthropy & Giving' },
    { name: 'The Signatry', href: 'https://thesignatry.com', image: '/images/builder-scholars/partners/the-signatry-2.png', objectPosition: 'center 30%', group: 'Philanthropy & Giving' },
  ],
}

// Bonus — the Gloo Hackathon (adapted from the Builder Scholars deck).
const GLOO: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'gloo-hackathon',
  order: 7,
  eyebrow: 'For students',
  showEyebrow: true,
  title: 'Compete with us at the\n_Gloo Hackathon_.',
  blurb:
    'The Gloo Hackathon takes place each fall in Boulder, Colorado. Select Accelerator students get the opportunity to attend and compete on the ACU team — the same team that has taken first place and the $100,000 prize two years in a row.',
  showBlurb: true,
  cta: { href: 'https://gloo.com/ai/hackathon', label: 'Learn More' },
  media: {
    kind: 'vimeo',
    videoId: '1126287895',
    hash: '48eefae23b',
    title: 'Gloo Hackathon recap',
  },
}

// For high schoolers — a path into the accelerator via Builder Scholars, with
// the partner-school stack from the Builder Scholars deck in the right column.
const HIGH_SCHOOL: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'high-school',
  order: 8,
  eyebrow: 'For high schoolers',
  title: 'Still in high school?',
  blurb:
    "No worries. You can still earn an honorary seat in ACU's Startup Accelerator through the *Builder Scholars* program, contributing to projects and earning college credit along the way. All you have to do is send this link to someone on staff at your high school — a teacher, counselor, or principal — and they can apply to bring the program to your school.",
  showBlurb: true,
  copyLink: {
    label: 'www.austinchristianuniversity.org/builder-scholars',
    value: 'https://www.austinchristianuniversity.org/builder-scholars',
  },
  cardsLabel: 'Partner Schools',
  cards: [
    { name: 'Valley Christian School', href: 'https://www.vcs.net', image: '/images/builder-scholars/schools/valley-christian.jpg' },
    { name: 'The Stony Brook School', href: 'https://www.sbs.org', image: '/images/builder-scholars/schools/stony-brook.jpg' },
    { name: 'Oaks Christian School', href: 'https://www.oakschristian.org', image: '/images/builder-scholars/schools/oaks-christian.jpg' },
    { name: 'Sierra Canyon School', href: 'https://www.sierracanyon.org', image: '/images/builder-scholars/schools/sierra-canyon.jpg' },
    { name: 'Santa Fe Christian Schools', href: 'https://sfcs.net', image: '/images/builder-scholars/schools/santa-fe-christian.jpg' },
    { name: 'Gilbert Christian Schools', href: 'https://www.gilbertchristianschools.org', image: '/images/builder-scholars/schools/gilbert-christian.jpg' },
    { name: 'Greater Atlanta Christian School', href: 'https://www.greateratlantachristian.org', image: '/images/builder-scholars/schools/greater-atlanta-christian.jpg' },
    { name: 'Little Rock Christian Academy', href: 'https://www.littlerockchristian.com', image: '/images/builder-scholars/schools/little-rock-christian.jpg' },
    { name: 'Jupiter Christian School', href: 'https://www.jupiterchristian.org', image: '/images/builder-scholars/schools/jupiter-christian.jpg' },
    { name: 'Southwest Christian High School', href: 'https://www.swchs.org', image: '/images/builder-scholars/schools/southwestern-christian.webp' },
    { name: 'Regent School of Austin', href: 'https://www.regentsaustin.org', image: '/images/builder-scholars/schools/regent-school.webp' },
    { name: 'Cincinnati Hills Christian Academy', href: 'https://www.chca-oh.org', image: '/images/builder-scholars/schools/cincinnati-hills.jpg' },
    { name: 'Linfield Christian School', href: 'https://www.linfield.com', image: '/images/builder-scholars/schools/linfield-christian.png' },
    { name: 'Timothy Christian Schools', href: 'https://www.timothychristian.com', image: '/images/builder-scholars/schools/timothy-christian.jpg' },
    { name: 'Silverdale Baptist Academy', href: 'https://www.silverdaleba.org', image: '/images/builder-scholars/schools/silverdale-baptist.jpg' },
    { name: 'Cuyahoga Valley Christian Academy', href: 'https://www.cvcaroyals.org', image: '/images/builder-scholars/schools/cuyahoga-valley-hero.jpg' },
    { name: 'Heritage Christian Academy', href: 'https://www.heritageweb.org', image: '/images/builder-scholars/schools/heritage.jpg' },
  ],
}

// Final two-column beat (merges the old "get involved" + "submit" slides):
// the broad invitation with the project form on the right, and Jake's byline
// (photo, name, role, LinkedIn) pinned to the bottom of the left column.
const SUBMIT: IntroApplySlide = {
  kind: 'intro-apply',
  slug: 'get-involved',
  order: 9,
  eyebrow: 'Get involved',
  title: 'Apply today.',
  blurb:
    "Whether you're a founder with an idea or a student ready to build, the accelerator was built for you. Submit this form to get involved.",
  showBlurb: true,
  byline: {
    name: 'Jake Oswald',
    title: 'Accelerator Director · ACU',
    photo: '/images/headshots/jake-oswald-cropped.jpg',
  },
  bylineAction: {
    href: 'https://www.linkedin.com/in/jake-oswald/',
    label: 'LinkedIn',
    target: '_blank',
  },
  // Founder/student "get involved" form (contact + role + message) — the
  // Marketing Hub `accelerator` form, same as /startups ("Submit a Project").
  form: { formKey: 'accelerator' },
}

// ─── Deck assembly ───────────────────────────────────────────────────────────

export const STARTUPS_DECK: Slide[] = [
  OPENER,
  ACCELERATOR_INTRO,
  OFFER,
  LEARNING,
  PORTFOLIO,
  NETWORKING,
  GLOO,
  HIGH_SCHOOL,
  SUBMIT,
].sort((a, b) => a.order - b.order)

export function findStartupsSlideBySlug(slug: string): Slide | undefined {
  return STARTUPS_DECK.find((s) => s.slug === slug)
}

// /abhe — the same deck minus the student-recruiting beats (Gloo
// Hackathon, high school). Derived so copy edits above flow through to both.
const ACCELERATOR_EXCLUDED = new Set([GLOO.slug, HIGH_SCHOOL.slug])

export const ABHE_CTA_LABEL = 'Connect With Us'

// The audience is ABHE presidents, so the closing slide asks to connect
// rather than apply, and the form files every submission as a Partner.
const ABHE_CONNECT: IntroApplySlide = {
  ...SUBMIT,
  eyebrow: 'Connect with us',
  title: "Let's connect.",
  blurb:
    "Submit this form and we'll reach out to explore ways we can partner, collaborate, or share what we're learning.",
  formEyebrow: 'Submit this form to connect with us',
  formPersona: 'Partner',
  byline: {
    name: 'Jake Oswald',
    title: 'Director of Entrepreneurship · ACU',
    photo: '/images/headshots/jake-oswald-cropped.jpg',
  },
}

export const ACCELERATOR_DECK: Slide[] = STARTUPS_DECK.filter(
  (s) => !ACCELERATOR_EXCLUDED.has(s.slug),
).map((s) => {
  if (s.slug === SUBMIT.slug) return ABHE_CONNECT
  if (s.kind === 'intro-theme' && s.cta?.label === 'Apply Now') {
    return { ...s, cta: { ...s.cta, label: ABHE_CTA_LABEL } }
  }
  return s
})

export function findAcceleratorSlideBySlug(slug: string): Slide | undefined {
  return ACCELERATOR_DECK.find((s) => s.slug === slug)
}

// /1845 — the deck sent to 1845 Ventures. Their founders are mostly secular
// and want a build team, not an accelerator, so the opener is reframed around
// a free, fully-managed student team, the faith language comes out of the
// portfolio and ecosystem blurbs, and the student-recruiting beats (Gloo
// Hackathon, high school) are dropped. Derived so other copy edits above
// flow through.
const VENTURES_1845_EXCLUDED = new Set([GLOO.slug, HIGH_SCHOOL.slug])

// 1845 speaks of a venture studio, not an accelerator: every "accelerator"
// on the slides reads "venture studio" (or "studio" once it's introduced).
const VENTURES_1845_OVERRIDES: Record<string, Slide> = {
  [OPENER.slug]: {
    ...OPENER,
    slug: 'studio',
    // The eyebrow renders as the subtitle under the headline.
    eyebrow: 'Fully managed team of free interns for your startup.',
    title: "Partner with ACU's Venture Studio\nfor Extra Hands at **Zero Cost**",
    // Longer headline: scaled down so it holds two lines on desktop.
    titleFontSize: 'clamp(2.2rem, 5.2vw, 3.9rem)',
    blurb: 'Fully managed team of free interns for your startup.',
  },
  [ACCELERATOR_INTRO.slug]: {
    ...ACCELERATOR_INTRO,
    slug: 'what-is-the-studio',
    title: 'What is the\nVenture Studio?',
    blurb:
      'The studio is a symbiosis. Students need to hone their craft by working on real companies; founders need extra hands and creative ideas. So we bring them together, ship excellent work, and *everybody wins.*',
  },
  [OFFER.slug]: {
    ...OFFER,
    blurb:
      "What would you build if you had the time? Partner with ACU's venture studio to bring it to life at zero cost — and keep 100% of the equity and IP. What's in it for us? Students build skills, develop character, and earn course credit working on real-world businesses.",
    capabilitiesLabel: 'Studio Disciplines',
  },
  [PORTFOLIO.slug]: {
    ...PORTFOLIO,
    blurb:
      'Take a look through a few of the 50+ companies ACU students are working on. Click below to network with a few of our student leaders, or check out a few past projects {direction}.',
  },
  [NETWORKING.slug]: {
    ...NETWORKING,
    blurb:
      "Whether you're a founder or a student, joining the studio plugs you into a deep ecosystem of investors, foundations, studios, and entrepreneurial organizations — the kind of friends, mentors, and future partners who open doors for years.",
  },
  [SUBMIT.slug]: {
    ...SUBMIT,
    blurb:
      "Whether you're a founder with an idea or a student ready to build, ACU's Venture Studio is for you. Submit this form to get involved.",
    formOfferingsLabel: 'Studio offerings needed',
    byline: { ...SUBMIT.byline!, title: 'Venture Studio Director · ACU' },
  },
}

export const VENTURES_1845_DECK: Slide[] = STARTUPS_DECK.filter(
  (s) => !VENTURES_1845_EXCLUDED.has(s.slug),
).map((s) => VENTURES_1845_OVERRIDES[s.slug] ?? s)

export function find1845SlideBySlug(slug: string): Slide | undefined {
  return VENTURES_1845_DECK.find((s) => s.slug === slug)
}

// /ventures — the /startups deck, slide for slide, in Venture Studio
// vernacular: every "accelerator" reads "venture studio" (or "studio" once
// it's introduced). Unlike /1845 nothing is dropped and the faith language
// stays. Derived so other copy edits above flow through.
const VENTURES_OVERRIDES: Record<string, Slide> = {
  [OPENER.slug]: {
    ...OPENER,
    slug: 'venture-studio',
    eyebrow: 'Proven Founders + Brilliant Students = Great Companies',
    title: 'Venture Studio for\nChristian Entrepreneurs',
  },
  [ACCELERATOR_INTRO.slug]: {
    ...ACCELERATOR_INTRO,
    slug: 'what-is-the-venture-studio',
    title: 'What is the\nVenture Studio?',
    blurb:
      'The studio is a symbiosis. Students need to hone their craft by working on real companies; founders need extra hands and creative ideas. So we bring them together, ship excellent work, and *everybody wins.*',
  },
  [OFFER.slug]: {
    ...OFFER,
    blurb:
      "What business idea would you launch if you had the time? Partner with ACU's Venture Studio to bring it to life at zero cost — and keep 100% of the equity and IP. What's in it for us? Students build skills, develop character, and earn course credit working on real-world businesses.",
    capabilitiesLabel: 'Studio Disciplines',
  },
  [PORTFOLIO.slug]: {
    ...PORTFOLIO,
    // Stratofied (a spring client) slots in directly after The Care App.
    cards: VENTURE_CARDS.flatMap((c) => (c.name === 'The Care App' ? [c, STRATOFIED_CARD] : [c])),
  },
  [NETWORKING.slug]: {
    ...NETWORKING,
    blurb:
      "Whether you're a founder or a student, joining the studio plugs you into a deep ecosystem of Christian investors, foundations, studios, and entrepreneurial organizations — the kind of friends, mentors, and future partners who open doors for years.",
  },
  [GLOO.slug]: {
    ...GLOO,
    blurb:
      'The Gloo Hackathon takes place each fall in Boulder, Colorado. Select Venture Studio students get the opportunity to attend and compete on the ACU team — the same team that has taken first place and the $100,000 prize two years in a row.',
  },
  [HIGH_SCHOOL.slug]: {
    ...HIGH_SCHOOL,
    blurb:
      "No worries. You can still earn an honorary seat in ACU's Venture Studio through the *Builder Scholars* program, contributing to projects and earning college credit along the way. All you have to do is send this link to someone on staff at your high school — a teacher, counselor, or principal — and they can apply to bring the program to your school.",
  },
  [SUBMIT.slug]: {
    ...SUBMIT,
    blurb:
      "Whether you're a founder with an idea, a student ready to build, or a teacher looking to partner, the studio was built for you. Submit this form to get involved.",
    formOfferingsLabel: 'Studio offerings needed',
    formOptInLabel: 'Yes, email me Venture Studio updates',
    byline: { ...SUBMIT.byline!, title: 'Venture Studio Director · ACU' },
  },
}

export const VENTURES_DECK: Slide[] = STARTUPS_DECK.map(
  (s) => VENTURES_OVERRIDES[s.slug] ?? s,
)

export function findVenturesSlideBySlug(slug: string): Slide | undefined {
  return VENTURES_DECK.find((s) => s.slug === slug)
}
