// Builder Scholars deck — SeedTree-free variant for teacher/school audiences.
//
// Routed at /builderscholars. A duplicate of /builder-scholars with all
// SeedTree Group content removed: the "elite SeedTree schools" slide (slide 7)
// is dropped, the SeedTree partner card is gone, and every SeedTree mention
// across the copy is rephrased. The spring and fall cohort slides are also
// merged into a single "portfolio" slide (see /seedtree for the split
// version). Everything else (membership, accelerator, bonuses, next steps,
// apply) is identical to /builder-scholars.
//
// Projects are imported from portfolio-projects.ts so copy/roster updates flow
// through automatically. Slide order is driven by `.order`; reorder freely
// without breaking ?slide=<slug> share links.
//
// TK markers flag outbound URLs that still need to be confirmed before publish.

import type {
  Capability,
  IntroApplySlide,
  IntroOpenerSlide,
  IntroThemeSlide,
  Slide,
} from './portfolio.types'
import { TESTIMONIALS, VENTURE_CARDS } from './portfolio-projects'

// ─── Shared capability index (reused from the portfolio deck) ────────────────

const CAPABILITIES: Capability[] = [
  { label: 'Research', description: 'Validate problems and uncover opportunities.' },
  { label: 'Strategy', description: 'Define direction and create winning plans.' },
  { label: 'UX/UI', description: 'Design intuitive experiences people love.' },
  { label: 'Software', description: 'Build scalable, reliable, high-quality products.' },
  { label: 'Branding', description: 'Shape an identity people remember and trust.' },
  { label: 'Media', description: 'Produce video and visuals that capture attention.' },
  { label: 'Marketing', description: 'Tell your story and reach the right audience.' },
  { label: 'Sales', description: 'Turn interest into customers and momentum.' },
]

// ─── Frame slides (reshaped from the /builder-scholars page) ──────────────────

const OPENER: IntroOpenerSlide = {
  kind: 'intro-opener',
  slug: 'program',
  order: 1,
  eyebrow: 'Builder Scholars Program  ·  20 Top Students Nationwide',
  eyebrowMobile: 'Builder Scholars Program  ·  20 Top Students Nationwide',
  title: '$200k in Scholarships for\nFuture Entrepreneurs.',
  blurb:
    'Nominate your best and brightest students for a chance to build real companies alongside real Christian founders.',
  capabilities: CAPABILITIES,
}

const MEMBERSHIP: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'membership',
  order: 2,
  eyebrow: 'Honorary Venture Studio Membership',
  title: 'What is the Builder\nScholars Program?',
  blurb:
    "This exclusive program awards 20 of the highest-potential students from across the nation over $200,000 in scholarships and college course credit via an honorary seat in ACU's Venture Studio.",
  showBlurb: true,
  // Value propositions render in the right column (SlideTheme features list).
  // Long list — pin it to the same top edge as the left column's headline
  // rather than letting it centre well below the title.
  featuresAlign: 'top',
  features: [
    {
      label: 'Zero Admin Burden',
      description:
        "Your participation is effortless. After you've submitted nominations, ACU administers the entire program end to end.",
    },
    {
      label: 'Scholarship Money',
      description:
        'All nominees are awarded a $1,000 scholarship. The 20 students selected as Builder Scholars receive $10,000 scholarships.',
    },
    {
      label: 'Elite Portfolio',
      description:
        'Real projects, real companies, real results. A portfolio that sets students apart long before college applications.',
    },
    {
      label: 'Powerful Network',
      description:
        'Direct access to founders, investors, and mentors — the kind of relationships that open doors for decades.',
    },
    {
      label: 'Dual College Credit',
      description:
        'Fully remote project-based learning. 3 transferable college credits and high school credit at participating schools.',
    },
  ],
}

const ACCELERATOR: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'accelerator',
  order: 3,
  eyebrow: 'At the heart of the program',
  title: 'What is the Venture Studio?',
  blurb:
    'Austin Christian University believes deeply in the power of learning by doing. The Venture Studio is where students work shoulder-to-shoulder on real companies led by great Christian founders, earning college credit while they build, ship, and scale.',
  showBlurb: true,
  cta: { label: 'Watch Video', videoId: 'fRzxBW_DL34' },
  capabilities: CAPABILITIES,
  capabilitiesLabel: 'Studio Disciplines',
  pullQuotes: [TESTIMONIALS.kronlokken],
}

// ─── Portfolio — spring + fall cohorts, consolidated ──────────────────────────
// Both cohorts (formerly two separate slides) condensed into a single card
// wall. Images live in /public/images/builder-scholars/; cards without an
// image yet fall back to a quiet panel.
const PORTFOLIO: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'portfolio',
  order: 4,
  eyebrow: '',
  title: 'A portfolio of\nworld-class ventures.',
  blurb:
    "Students are launching, upgrading, and scaling 50+ Christian-led companies across a wide range of industries and stages of growth. Scroll through the company cards to learn more or click below to network with a few of our student leaders.",
  showBlurb: true,
  // Student-leader LinkedIn frames. Headshot images TK — LinkedIn photos
  // aren't hotlinkable, so drop files into /public/images/builder-scholars/
  // and add `image` to wire them; until then they render as quiet circles.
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

// ─── Partner ecosystem ────────────────────────────────────────────────────────
// Logos render from /public/images where a brand mark is committed; the rest
// fall back to serif wordmark tiles. Grouped for legibility. The SeedTree
// Group card (present in /builder-scholars) is omitted for this variant.
const PARTNERS: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'partners',
  order: 6,
  eyebrow: 'Our ecosystem',
  title: 'A head start on networking.',
  blurb:
    "ACU's Venture Studio is deeply integrated in an ecosystem of Christian investors, foundations, studios, and entrepreneurial organizations. Your students won't just learn, they'll meet godly friends, mentors, and future employers. Scroll to acquaint yourself with our network, or click below to connect with a few examples of ecosystem leaders.",
  showBlurb: true,
  // Ecosystem-leader LinkedIn frames (same treatment as the portfolio slide's
  // student-leader row). Images live in
  // /public/images/builder-scholars/network-headshots/.
  people: [
    {
      // Source photo was full-body (not a headshot), so it's pre-cropped to
      // a head-and-shoulders frame instead of relying on imageScale/imageX/Y —
      // those percentage-based transforms fight the "cover" fit too much on
      // a shot this different in framing from the rest of the roster.
      name: 'Nick Skytland',
      href: 'https://www.linkedin.com/in/skytland/',
      image: '/images/builder-scholars/network-headshots/nick-skytland-v2.jpeg',
      imageScale: 1.52,
      imageX: 5,
    },
    {
      name: 'Joel Chakra',
      href: 'https://www.linkedin.com/in/joel-chakra/',
      image: '/images/builder-scholars/network-headshots/joel-chakra-v2.png',
      imageScale: 1.16,
    },
    {
      name: 'Donna Harris',
      href: 'https://www.linkedin.com/in/dharrisindc/',
      image: '/images/builder-scholars/network-headshots/donna-harris-v2.jpeg',
    },
    {
      name: 'Grant Demeter',
      href: 'https://www.linkedin.com/in/grant-demeter/',
      image: '/images/builder-scholars/network-headshots/grant-demeter-v2.png',
      imageScale: 1.3,
      imageY: -7,
    },
    {
      name: 'Heather Trumpfheller',
      href: 'https://www.linkedin.com/in/heathertrumpfheller/',
      image: '/images/builder-scholars/network-headshots/heather-trumpfheller-v2.png',
    },
    {
      // Pre-cropped to a centered head-and-shoulders frame — same reasoning
      // as Nick above. The crop is already tight, so the component's default
      // 1.45x zoom (tuned for looser headshots) over-zoomed it; dialing the
      // scale back down to fit the frame as-cropped.
      name: 'Matt Hostetler',
      href: 'https://www.linkedin.com/in/mhostetler-m3a/',
      image: '/images/builder-scholars/network-headshots/matt-hostetler-v2.jpeg',
      imageScale: 1.12,
      imageY: -7,
    },
  ],
  // Single-column card wall. Images are og:images pulled from each partner's
  // site (mostly brand marks); cards without one fall back to a quiet panel.
  cards: [
    // Capital & investors
    {
      name: "Sovereign's Capital",
      href: 'https://sovereignscapital.com',
      image: '/images/builder-scholars/partners/sovereigns-capital-2.png',
      group: 'Capital & investors',
    },
    {
      name: 'Wave Ventures',
      href: 'https://www.waveventures.com',
      image: '/images/builder-scholars/partners/wave-ventures-2.png',
      group: 'Capital & investors',
    },
    {
      name: 'Mission 3A',
      href: 'https://www.mission3a.com',
      image: '/images/builder-scholars/partners/mission-3a-2.webp',
      group: 'Capital & investors',
    },
    {
      name: 'Waterstone Impact Fund',
      href: 'https://waterstoneimpactfund.com',
      image: '/images/builder-scholars/partners/waterstone-2.jpg',
      group: 'Capital & investors',
    },
    {
      name: '11 Tribes',
      href: 'https://11tribes.vc',
      image: '/images/builder-scholars/partners/11-tribes-2.jpg',
      objectPosition: 'center 30%',
      group: 'Capital & investors',
    },
    {
      name: 'Eagle Venture Fund',
      href: 'https://www.eagleventurefund.com',
      image: '/images/builder-scholars/partners/eagle-venture-fund.jpg',
      objectPosition: 'center 25%',
      group: 'Capital & investors',
    },
    {
      name: 'Our Appologies',
      href: 'https://www.ourappologies.com',
      image: '/images/builder-scholars/partners/our-appologies-2.png',
      group: 'Capital & investors',
    },
    {
      name: 'Keystone Capital',
      href: 'https://keystone-investing.com',
      image: '/images/builder-scholars/partners/keystone-2.webp',
      objectPosition: 'center 30%',
      group: 'Capital & investors',
    },
    {
      name: 'Stackhouse Ventures',
      href: 'https://stackhouseventures.com',
      image: '/images/builder-scholars/partners/stackhouse-hero.jpg',
      group: 'Capital & investors',
    },

    // Studios & Accelerators
    {
      name: 'Praxis',
      href: 'https://www.praxis.co',
      image: '/images/builder-scholars/partners/praxis-2.png',
      objectPosition: 'center 62%',
      group: 'Studios & Accelerators',
    },
    {
      name: 'Eagle Venture Studio',
      href: 'https://eagleventurestudio.com',
      image: '/images/builder-scholars/partners/eagle-venture-studio.jpg',
      objectPosition: 'center 25%',
      group: 'Studios & Accelerators',
    },
    {
      name: 'Missional Labs',
      href: 'https://missionallabs.co',
      image: '/images/builder-scholars/partners/missional-labs-2.webp',
      group: 'Studios & Accelerators',
    },
    {
      name: 'Builders + Backers',
      href: 'https://www.buildersandbackers.com',
      image: '/images/builder-scholars/partners/builders-backers-hero.png',
      objectPosition: 'center 28%',
      group: 'Studios & Accelerators',
    },
    {
      name: 'Startup Garage',
      href: 'https://www.startupgarage.org',
      image: '/images/builder-scholars/partners/startup-garage-2.webp',
      objectPosition: 'center 70%',
      group: 'Studios & Accelerators',
    },

    // Ecosystem & community
    {
      name: 'Faith Driven Entrepreneur',
      href: 'https://faithdrivenentrepreneur.org',
      image: '/images/builder-scholars/partners/faith-driven-entrepreneur-hero.jpg',
      objectPosition: 'center 30%',
      group: 'Ecosystem & community',
    },
    {
      name: "Solving the World's Greatest Problems",
      href: 'https://solving.org',
      image: '/images/builder-scholars/partners/swgp-hero.jpg',
      objectPosition: 'center 42%',
      group: 'Ecosystem & community',
    },
    {
      name: "The Lion's Den",
      href: 'https://www.thelionsden.us',
      image: '/images/builder-scholars/partners/lions-den-hero.jpg',
      group: 'Ecosystem & community',
    },
    {
      name: 'Christian Economic Forum',
      href: 'https://christianeconomicforum.com',
      image: '/images/builder-scholars/partners/christian-economic-forum-hero.jpg',
      objectPosition: 'center 58%',
      group: 'Ecosystem & community',
    },
    {
      name: 'C12',
      href: 'https://www.joinc12.com',
      image: '/images/builder-scholars/partners/c12-2.jpg',
      objectPosition: 'center 38%',
      group: 'Ecosystem & community',
    },
    {
      name: 'Commissioned',
      href: 'https://www.livingcommissioned.com',
      image: '/images/builder-scholars/partners/commissioned-hero.jpg',
      objectPosition: 'center bottom',
      group: 'Ecosystem & community',
    },

    // Philanthropy & Giving
    {
      name: 'National Christian Foundation',
      href: 'https://www.ncfgiving.com',
      image: '/images/builder-scholars/partners/ncf-hero.jpg',
      group: 'Philanthropy & Giving',
    },
    {
      name: 'Impact Foundation',
      href: 'https://www.impactfoundation.org',
      image: '/images/builder-scholars/partners/impact-foundation-hero.png',
      objectPosition: 'center 30%',
      group: 'Philanthropy & Giving',
    },
    {
      name: 'The Signatry',
      href: 'https://thesignatry.com',
      image: '/images/builder-scholars/partners/the-signatry-2.png',
      objectPosition: 'center 30%',
      group: 'Philanthropy & Giving',
    },
  ],
}

// ─── Bonus slides (between Partners and Next Steps) ───────────────────────────

const BONUS_TEAM: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'bonus-team',
  order: 7.3,
  eyebrow: '',
  tag: 'Bonus #1',
  title: 'Compete with us at the\n_Gloo Hackathon_.',
  blurb:
    'The Gloo Hackathon takes place each fall in Boulder, Colorado. Select students may get the opportunity to attend and compete as an honorary member of the ACU team — the same team that has taken first place and the $100,000 prize two years in a row.',
  showBlurb: true,
  cta: { href: 'https://gloo.com/ai/hackathon', label: 'Learn More' },
  media: {
    kind: 'vimeo',
    videoId: '1126287895',
    hash: '48eefae23b',
    title: 'Gloo Hackathon recap',
  },
}

const BONUS_LAUNCH: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'bonus-launch',
  order: 7.6,
  eyebrow: '',
  tag: 'Bonus #2',
  title: 'Private beta access\nto _Launch.kids_',
  blurb:
    'Led by the former CTO of NASA, Launch.kids is the first and only kid-friendly AI coding platform in the world. A FREE private beta will be released exclusively to our partner schools this summer. Simply click "Get Started" to try it out today.',
  showBlurb: true,
  cta: { href: 'https://launch.kids', label: 'Get Started' },
  media: {
    kind: 'image',
    src: '/images/builder-scholars/launch.kids screenshot.png',
    alt: 'Launch.kids homepage — AI coding platform for kids',
    width: 3024,
    height: 1434,
    href: 'https://launch.kids',
  },
}

// What happens after a school nominates its students — a teacher/school-staff
// oriented timeline (as opposed to the student-facing version of this slide
// on /builders), since the reader here is the one submitting nominations, not
// the student going through the process themselves.
const NEXT_STEPS: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'next-steps',
  order: 8,
  eyebrow: "What's next",
  title: 'Key dates to know.',
  blurb:
    "Here's the timeline for the Builder Scholars fall cohort, from nomination through the end of the semester. Outstanding students in the fall cohort may also be invited to participate in the spring cohort.",
  showBlurb: true,
  cta: { label: 'Nominate Students', href: '?slide=apply' },
  timeline: [
    {
      date: 'Thursday, September 3',
      label: 'Nominations Due',
      description:
        'Submit your student nominations by this date to be considered for the fall cohort. Seniors only.',
    },
    {
      date: 'Monday, September 7',
      label: 'Interviews Due',
      description:
        'Nominated students complete a brief asynchronous interview by this date to remain under consideration.',
    },
    {
      date: 'Tuesday, September 8',
      label: 'Builder Scholars Announced',
      description:
        'Selected students are notified and officially welcomed into the Fall 2026 Cohort.',
    },
    {
      date: 'Wednesday, September 9',
      label: 'Program Kicks Off',
      description:
        "Students meet their teams and begin working on a real project, committing roughly 3 hrs/wk.",
    },
    {
      date: 'Friday, December 4',
      label: 'Program Concludes',
      description:
        'Projects wrap up and student teams present their work in full to founders and leaders.',
    },
  ],
}

// Closing CTA — nomination-first (formerly the partner-school application).
// The right column opens on two choice cards: "Nominate Students" (a custom
// two-step form: educator info → 1–3 student blocks) and "Schedule a
// Discovery Call" (HubSpot Meetings embed, same treatment as the /builders
// apply slide). Each swapped-in widget carries a bronze "← Back" eyebrow.
const APPLY: IntroApplySlide = {
  kind: 'intro-apply',
  slug: 'apply',
  order: 9,
  eyebrow: 'Nominate your students',
  title: 'Nominate your\nstudents.',
  blurb:
    "Space is limited — nominate up to 3 of your best and brightest seniors for the scholarship today. We'll reach out to each student directly by email and text to notify them of their nomination and walk them through next steps.",
  showBlurb: true,
  nominate: {
    meetingsSrc:
      'https://meetings.hubspot.com/jakeoswald/builder-scholars-intro?embed=true',
  },
  byline: {
    name: 'Jake Oswald',
    title: 'Director of Entrepreneurship · ACU',
    photo: '/images/headshots/jake-oswald-cropped.jpg',
  },
  bylineAction: {
    href: 'https://www.linkedin.com/in/jake-oswald/',
    label: 'LinkedIn',
  },
}

// ─── Deck assembly ───────────────────────────────────────────────────────────
// Note: the /builder-scholars "cohort-schools" slide (slide 7, "Exclusive to
// elite SeedTree schools.") is intentionally omitted from this variant.

const FRAME: Slide[] = [
  OPENER,
  MEMBERSHIP,
  ACCELERATOR,
  PORTFOLIO,
  PARTNERS,
  BONUS_TEAM,
  BONUS_LAUNCH,
  NEXT_STEPS,
  APPLY,
]

export const BUILDERSCHOLARS_DECK: Slide[] = [...FRAME].sort(
  (a, b) => a.order - b.order,
)

export function findBuilderscholarsSlideBySlug(slug: string): Slide | undefined {
  return BUILDERSCHOLARS_DECK.find((s) => s.slug === slug)
}
