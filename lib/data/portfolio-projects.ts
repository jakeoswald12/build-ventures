// Accelerator portfolio data.
//
// Slides are a discriminated union: the intro/frame slides (opener, context,
// chapter themes, process timeline, CTA) plus the project slides. `.order`
// drives the canonical deck sequence.
//
// This file is the single source of truth for all portfolio slide content.
//
// Adding a project: append an entry, give it a unique slug, set .order.
// Reordering: change .order values. Slug stays stable so shared links survive.
// Image guidance: optimize any source over 1MB before commit. next/image
// handles delivery; we just need reasonable raw sizes.
//
// Field convention for student ventures:
//   title  = the product/venture name (becomes the big slide header)
//   client = a short descriptor / category that reads as eyebrow text
// For real brand-partner engagements, client is the partner brand
// and title is the specific project shipped against that partner.

import type {
  Capability,
  IntroContextSlide,
  IntroCtaSlide,
  IntroOpenerSlide,
  IntroThemeSlide,
  OrgCard,
  Project,
  Testimonial,
} from './portfolio.types'

// ─── Founder testimonials ────────────────────────────────────────────────────
// Keyed so deck variants can pair a voice with its project slide. Four of the
// five founders map to a project (Evergreen, Today Matters, WVR, Turn); Ali
// Llewellyn is a general endorsement with no matching project.

export const TESTIMONIALS = {
  kronlokken: {
    quote:
      'I’ve spent years working in Big Tech in Silicon Valley with the world’s most premiere talent. The profile of the ACU student is unique. The world has a lot of knowledge, but it needs more wisdom. ACU students are showcasing a rigorously intellectual foundation coupled with a moral, Christian fabric — a combo the world desperately needs more of. I wouldn’t hesitate to bring an ACU student on.',
    name: 'John Kronlokken',
    title: 'Founder & CEO, Evergreen / Ex-Corporate Strategy, Google',
    photo: '/images/headshots/john-kronlokken.jpeg',
  },
  gravy: {
    quote:
      'Cole has been outstanding on our startup — smart, technically capable, coachable, hardworking, and a true team player. His contribution reflects not only strong technical skill, but the character, humility, and mission-minded leadership ACU is developing in its students.',
    name: 'Paul Kent Gravy',
    title: 'Founder & CEO, Today Matters',
    photo: '/images/headshots/paul-kent-gravy.jpeg',
  },
  mario: {
    quote:
      'The students have been tremendous contributors to our team. Campbell asks all the right questions and could represent our mission with confidence in any room. Yakira is a self-starter who identifies opportunities and produces real value from day one. I genuinely couldn’t believe they were only freshmen. Their wisdom and understanding are far beyond their years.',
    name: 'Mario Butler-Johnson',
    title: 'Co-Founder & CEO, World Value Revolution',
    photo: '/images/headshots/mario-butler-johnson.jpeg',
  },
  llewellyn: {
    quote:
      'The students at Austin Christian University are curious enough to ask meaningful questions, eloquent enough to lead any room they walk into, and humble enough to serve others. With an exceptional work ethic and a deeply collaborative spirit, they aren’t just preparing for the future — they are equipping themselves to change the world.',
    name: 'Ali Llewellyn',
    title: 'Director of AI Research, Gloo / Ex-Strategy, NASA',
    photo: '/images/headshots/ali-llewellyn.jpeg',
  },
  ruffner: {
    quote:
      'As an entrepreneur, I wish I had the college experience that ACU is creating. ACU provides students the opportunities they need to become excellent, and the students are delivering on that opportunity. Coming into the engagement, I thought it would be predominantly mentorship. I was wrong. The students delivered tangible value to our organization the whole way through. Movements like this will inspire the next generation of leaders to believe God is in all things, including our work.',
    name: 'Anthony Ruffner',
    title: 'Founder & CEO, Turn',
    photo: '/images/headshots/anthony-ruffner.jpeg',
  },
} satisfies Record<string, Testimonial>

// ─── Intro slides ────────────────────────────────────────────────────────────

/** The eight engagement capabilities. Shown on the Cycle 2 theme slide. */
const CAPABILITIES: Capability[] = [
  { label: 'Research', description: 'Validate problems and uncover opportunities.' },
  { label: 'Strategy', description: 'Define direction and create winning plans.' },
  { label: 'UX/UI', description: 'Design intuitive experiences people love.' },
  { label: 'Software', description: 'Build scalable, reliable, high-quality products.' },
  { label: 'Brand', description: 'Shape an identity people remember and trust.' },
  { label: 'Media', description: 'Produce video and visuals that capture attention.' },
  { label: 'Marketing', description: 'Tell your story and reach the right audience.' },
  { label: 'Sales', description: 'Turn interest into customers and momentum.' },
]

// ─── Venture card wall ───────────────────────────────────────────────────────
// The "portfolio of world-class ventures" wall, shared verbatim by every deck
// that renders it: /startups, /builders, /builderscholars, /seedtree and
// /schoolsunited. Edit here once and all five pick it up.
//
// A giant stack: the Fall 2026 builds, with the Spring 2026 cohort woven in
// between Lecrae Media and Flylance. Images live under
// /public/images/builder-scholars.
//
// A card with no `href` renders as a non-clickable tile (see OrgCardItem) —
// for ventures with no public site to point at.
// Stratofied — a spring client. Shown on /ventures only (inserted after The
// Care App there); still hidden from the shared list below.
export const STRATOFIED_CARD: OrgCard = {
  name: 'Stratofied',
  href: 'https://stratofied.io',
  image: '/images/builder-scholars/cohorts/fall-2026-cohort/stratofied.png',
}

export const VENTURE_CARDS: OrgCard[] = [
  {
    name: 'YouVersion',
    href: 'https://www.youversion.com',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/youversion-final2.png',
  },
  {
    name: 'Lifetime Fitness',
    href: 'https://www.lifetime.life',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/lifetime-fitness.jpg',
    objectPosition: 'center 60%',
  },
  {
    name: 'Burlebo',
    href: 'https://www.burlebo.com',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/burlebo.png',
  },
  {
    name: 'Regent Bank',
    href: 'https://www.regent.bank',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/regent-bank.png',
  },
  {
    name: 'HeavyTech',
    href: 'https://heavytech.ai',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/heavytech.png',
    objectPosition: 'center 65%',
  },
  {
    // No href — the property has no public site to point at.
    name: 'Waterside by Ulteum',
    image: '/images/builder-scholars/gull-lake-mn-by-ulteum.webp',
  },
  {
    name: 'The Care App',
    href: 'https://thecare.app',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/care-app.png',
  },
  {
    name: 'Overflow',
    href: 'https://www.overflow.co/',
    image: '/images/builder-scholars/overflow.webp',
  },
  // Stratofied — hidden for now; restore this entry to bring the card back.
  // {
  //   name: 'Stratofied',
  //   href: 'https://stratofied.io',
  //   image: '/images/builder-scholars/cohorts/fall-2026-cohort/stratofied.png',
  // },
  {
    name: 'Tektones',
    href: 'https://tektones.com',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/techtones.png',
    objectPosition: 'center 85%',
  },
  {
    name: 'Athletes Ocean',
    href: 'https://app.athletesocean.com',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/athletes-ocean.jpg',
  },
  {
    name: 'launch.kids',
    href: 'https://launch.kids',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/launchkids.png',
    objectPosition: 'center 60%',
  },
  {
    name: 'Lecrae Media',
    href: 'https://lecrae.com',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/lecrae.png',
    objectPosition: 'center 30%',
  },
  // ── Spring 2026 cohort, woven in here ──
  {
    name: 'Evergreen',
    href: 'https://evergreencareer.ai',
    image: '/images/builder-scholars/cohorts/spring-2026-cohort/evergreen.png',
    alt: 'Evergreen — human-first job search',
  },
  {
    name: 'Baxo',
    href: 'https://baxo.ai',
    image: '/images/builder-scholars/cohorts/spring-2026-cohort/baxo-ai.webp',
    alt: 'Baxo — AI performance reviews',
    objectPosition: 'center bottom',
  },
  {
    name: 'TourCaddy',
    href: 'https://tourcaddy.co',
    image: '/images/builder-scholars/cohorts/spring-2026-cohort/tour-caddy.png',
    alt: 'TourCaddy — luxury golf hardware',
    objectPosition: 'center 80%',
  },
  {
    name: 'Turn',
    href: 'https://www.turnapts.com',
    image: '/images/builder-scholars/cohorts/spring-2026-cohort/turn-apts.jpeg',
    alt: 'Turn — multifamily turnover OS',
    objectPosition: 'center 20%',
  },
  {
    name: 'Today Matters',
    href: 'https://todaymatters-turbo-landing.vercel.app',
    image: '/images/builder-scholars/cohorts/spring-2026-cohort/today-matters.png',
    alt: 'Today Matters — time-intelligence iOS app',
  },
  {
    name: 'PermCap',
    href: 'https://www.permcap.com',
    image: '/images/builder-scholars/cohorts/spring-2026-cohort/perm-cap.png',
    alt: 'PermCap',
  },
  // ── Back to the Fall 2026 builds ──
  {
    name: 'Flylance',
    href: 'https://flylance.com',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/flylance.avif',
  },
  {
    name: 'ShareYourStory',
    href: 'https://shareyourstory.com',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/share-your-story.webp',
  },
  {
    name: 'Minneoats',
    href: 'https://www.minneoats.com',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/minneoats.webp',
  },
  {
    name: 'Adoption.Is',
    href: 'https://adoption.is',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/adoption-is.png',
    objectPosition: 'center 20%',
  },
  {
    name: 'IndeeHub',
    href: 'https://indeehub.studio',
    image: '/images/builder-scholars/cohorts/fall-2026-cohort/indeehub.png',
    imageScale: 1.25,
  },
]

export const OPENER_SLIDE: IntroOpenerSlide = {
  kind: 'intro-opener',
  slug: 'program',
  order: 1,
  eyebrow: 'ACU Startup Accelerator',
  title: 'Innovative Projects\n+\nElite Talent Pipeline',
  blurb: 'Experienced operators and student teams building real ventures.',
  capabilities: CAPABILITIES,
}

export const CONTEXT_SLIDE_INNOVATION: IntroContextSlide = {
  kind: 'intro-context',
  slug: 'innovation',
  // Sits between the opener (order 1) and the talent-context slide (order 2)
  // without renumbering the projects/themes that follow.
  order: 1.5,
  eyebrow: 'The problem',
  title: 'Innovation is\nhard to prioritize.',
  blurb:
    "Strategic, innovative projects routinely lose to today's urgencies — the future quietly gets postponed.",
  stats: [
    {
      value: '84%',
      caption:
        'of executives say innovation is **critical** to their growth strategy.',
      source: 'McKinsey, 2010',
    },
    {
      value: '94%',
      caption:
        'of executives are **dissatisfied** with their innovation progress.',
      // 94% is the inverse of the widely-cited 6% satisfaction figure from
      // the same 2010 McKinsey survey.
      source: 'McKinsey, 2010',
    },
  ],
}

export const CONTEXT_SLIDE: IntroContextSlide = {
  kind: 'intro-context',
  slug: 'context',
  // Sits between the chapter 1 projects (orders 4–7) and theme 2 (order 8)
  // so the talent-problem slide leads directly into the chapter that
  // addresses it.
  order: 7.5,
  eyebrow: 'The problem',
  title: 'Great people\nare hard to find.',
  blurb:
    'The talent shortage is real — and the best hires are whole people, not résumés.',
  stats: [
    {
      value: '72%',
      caption:
        'of U.S. employers say the best hires are **wholistic** — skills coupled with character.',
      // TK: confirm exact citation before publish (TestGorilla, State of
      // Skills-Based Hiring 2025).
      source: 'TestGorilla, 2025',
    },
    {
      value: '71%',
      caption: 'say they can’t find the **great talent** they need.',
      source: 'Manpower Group, 2025',
    },
  ],
}

export const CONTEXT_SLIDE_DISCIPLESHIP: IntroContextSlide = {
  kind: 'intro-context',
  slug: 'discipleship',
  // Slots between the chapter 2 projects (orders 9–11) and theme 3 (order 13)
  // so the discipleship-problem slide leads directly into the chapter about
  // investing in the next generation.
  order: 12,
  eyebrow: 'The problem',
  title: 'The church is always one generation\naway from extinction.',
  cite: 'Billy Graham',
  blurb:
    'Every generation either receives the faith or loses it — and the next generation is taking the wheel of the global economy soon.',
  stats: [
    {
      value: '30%',
      caption:
        'of the global workforce will be **Gen Z by 2030**.',
      source: 'World Economic Forum, 2026',
    },
    {
      value: '4%',
      caption:
        'of Gen Z hold a biblical worldview — the **lowest** of any American generation.',
      source: 'Barna, 2021',
    },
  ],
}

export const THEME_CYCLE_1: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'chapter-talent',
  order: 3,
  eyebrow: 'Austin Christian University is',
  title: 'ACU is your dedicated innovation lab.',
  blurb: 'How ACU forms a calibre of talent the market can’t supply.',
  capabilities: CAPABILITIES,
  pullQuotes: [TESTIMONIALS.gravy],
}

export const THEME_CYCLE_2: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'chapter-team',
  order: 8,
  eyebrow: 'Austin Christian University is',
  title: 'ACU is your pipeline to world-class talent.',
  blurb: 'Eight disciplines, one engagement — what an ACU team delivers.',
  pullQuotes: [TESTIMONIALS.kronlokken, TESTIMONIALS.mario],
}

export const THEME_CYCLE_3: IntroThemeSlide = {
  kind: 'intro-theme',
  slug: 'chapter-individual',
  order: 13,
  eyebrow: 'Austin Christian University is',
  title: 'ACU is your investment in the next generation.',
  blurb: 'Why founders fall in love with the individuals they work with.',
  pullQuotes: [TESTIMONIALS.llewellyn, TESTIMONIALS.ruffner],
}

export const CTA_SLIDE: IntroCtaSlide = {
  kind: 'intro-cta',
  slug: 'start',
  order: 19,
  eyebrow: 'Start a project',
  title: 'You dream it. We’ll build it.',
  // TK: confirm closing copy + contact route with Connor.
  blurb:
    'Accelerate your growth by investing in\nthe next generation of technology and talent.',
}

// Student rosters. The first name on each project is the verified submitter
// from the accelerator submission archive; remaining names are accelerator
// students drawn from the blueprint roster (not yet verified per-project).
const RAW_PROJECTS: Project[] = [
  {
    kind: 'project',
    slug: 'today-matters',
    client: 'Time Intelligence iOS App',
    title: 'Today Matters',
    year: 2026,
    blurb:
      'A production iOS app that fuses GPS, Apple Health, Screen Time, and Google Calendar to automatically infer how each block of your day was actually spent. A dual-column calendar shows planned vs. actual side-by-side, with an AI coach and a daily faithfulness score turning passive data into a feedback loop for intentional living.',
    disciplines: ['Software Dev', 'UX/UI', 'Research'],
    caseStudyHref: 'https://todaymatters-turbo-landing.vercel.app/',
    artifact: {
      kind: 'image',
      src: '/images/portfolio/today-matters.webp',
      width: 1200,
      height: 750,
      alt: 'Today Matters marketing site hero — TM rounded-square monogram and bold blue Today Matters wordmark over a clouds-and-mountains landscape with iOS and Android download CTAs',
    },
    order: 14,
    students: ['Cole Elzerman', 'Maddox Bloodworth'],
  },
  {
    kind: 'project',
    slug: 'prism',
    client: 'Embeddable AI Tutor',
    title: 'PRISM',
    year: 2026,
    blurb:
      'PRISM (Platform for Responsive, Interactive Smart Media) closes the 1:1 tutoring gap with a voice-driven AI tutor trained in the creator’s own voice. Delivered as an embeddable widget that drops into existing content for creators, publishers, and course operators. Pivoted from a standalone app to widget-first distribution after structured opportunity analysis.',
    disciplines: ['Software Dev', 'UX/UI', 'Strategy'],
    caseStudyHref: 'https://www.prism-ops.tech/',
    artifact: {
      kind: 'image',
      src: '/images/portfolio/prism.webp',
      width: 1200,
      height: 750,
      alt: 'PRISM marketing site hero — "Premium education for all." in cream Instrument Serif italic over midnight navy, with a strip of speaker portrait tiles below',
    },
    order: 5,
    students: ['Cole Elzerman', 'Acacia Burnett'],
  },
  {
    kind: 'project',
    slug: 'vdna',
    client: 'Digital Identity Protocol',
    title: 'vDNA',
    year: 2026,
    blurb:
      'Constitutional infrastructure for digital identity — capturing a 3D face mesh and voice acoustics on-device, hashing them locally, and anchoring the signature to a blockchain registry. Four pillars (Truth Registry, Rights Ownership, AI Attribution, Rights Exchange) detect when registered likeness appears in AI training data and trigger automatic, proportional smart-contract compensation. Positioned as the SSN of the AI era.',
    disciplines: ['Research', 'Strategy', 'Software Dev'],
    artifact: {
      kind: 'image',
      src: '/images/portfolio/vdna.webp',
      width: 1200,
      height: 800,
      alt: 'vDNA biometric identity dashboard — 3D face mesh on navy with four pillar cards',
    },
    order: 6,
    students: ['Sam Self', 'Weston Chambers'],
  },
  {
    kind: 'project',
    slug: 'turn',
    client: 'Multifamily Turnover OS',
    title: 'TURN',
    year: 2026,
    blurb:
      'A SaaS operating system that automates the apartment unit turnover process — coordinating cleaning, painting, flooring, and inspections between vacancy and move-in. Replaces the whiteboards and texts that mid-size operators rely on, saving an average of 900+ staff hours per property annually.',
    disciplines: ['Software Dev', 'UX/UI', 'Branding'],
    caseStudyHref: 'https://www.turnapts.com/',
    artifact: {
      kind: 'image',
      src: '/images/portfolio/turn.webp',
      width: 1200,
      height: 750,
      alt: 'TURN marketing site hero — monoline TURN wordmark with upward-arrow N, "Faster turns. Less chaos. Real data." headline, terracotta Get Demo CTA, and a terracotta-to-sky gradient dashboard mockup with a color-coded turn-status grid',
    },
    order: 9,
    students: ['Brynn Elzerman', 'Justis Zachary'],
  },
  {
    kind: 'project',
    slug: 'safesnap',
    client: 'AI Media Consent Platform',
    title: 'SafeSnap',
    year: 2026,
    blurb:
      'An AI-driven media privacy and consent automation platform that builds a FERPA/GDPR-auditable chain of custody linking who consented to what was filmed. Replaces four fragmented tools with one workflow for K-12 districts, event organizers, and enterprise brands. Positioning and pricing shaped by primary survey data from a real school district.',
    disciplines: ['Research', 'Strategy', 'UX/UI'],
    artifact: {
      kind: 'image',
      src: '/images/portfolio/safesnap.webp',
      width: 1200,
      height: 800,
      alt: 'SafeSnap consent dashboard — photo grid with per-face consent badges and FERPA audit trail',
    },
    order: 16,
    students: ['Sebastian Posada', 'Rylee Copeland'],
    hidden: true,
  },
  {
    kind: 'project',
    slug: 'tourcaddy',
    client: 'Luxury Golf Hardware GTM',
    title: 'TourCaddy',
    year: 2026,
    blurb:
      'A luxury, motion-activated electronic golf ball dispenser in a premium bag-shaped form factor. Student teams drove cross-functional work spanning event-based GTM, Meta ad strategy across discovery and conversion, Chinese contract manufacturing and supply-chain research, USB-C electronics diagnostics that fed the V2 roadmap, and SAFE-round investor documentation. Co-developed a voice-to-text lead capture tool that cut on-site contact time by an estimated 60%.',
    disciplines: ['Strategy', 'Marketing', 'Research'],
    caseStudyHref: 'https://tourcaddy.co/',
    artifact: {
      kind: 'image',
      src: '/images/portfolio/tourcaddy.webp',
      width: 1200,
      height: 750,
      alt: 'TourCaddy marketing site hero — cream nav with stacked tour/caddy wordmark, terracotta announcement bar, and "Master Your Swing. One Wave at a Time." headline over a golfer-and-bag lifestyle photo',
    },
    order: 10,
    students: ['Justis Zachary', 'Zach Dean'],
  },
  {
    kind: 'project',
    slug: 'up-and-up',
    client: 'Rooftop Venue Marketplace',
    title: 'UP & UP',
    year: 2026,
    blurb:
      'A curated two-sided marketplace for rooftop event venues across LA, Austin, and Atlanta, pairing a Trust-First Onboarding Suite for property owners with a Curated Discovery Engine for planners. Defined the venture concept, brand direction, and low-fi prototype across listing, search, booking, and a referral flywheel — with a modular path toward future drone-delivery expansion.',
    disciplines: ['Strategy', 'Research', 'UX/UI'],
    artifact: {
      kind: 'image',
      src: '/images/portfolio/up-and-up.webp',
      width: 1200,
      height: 800,
      alt: 'UP & UP marketing site hero — "Extraordinary Rooftops. Elevated Events." headline over a Manhattan rooftop bar at sunset, with a search bar, brand strip (Vogue, Google, Dior, Meta, Cartier), an UP & UP Concierge card, and a venue grid featuring The Crown, The Edition Rooftop, The Miami Estate, and The Summit',
    },
    order: 17,
    students: ['Jaydin Vasquez', 'Kayla Duffin'],
  },
  {
    kind: 'project',
    slug: 'wvr',
    client: 'Values-Based Giving Platform',
    title: 'WVR',
    year: 2026,
    blurb:
      'A two-sided matching platform pairing foundations with verified nonprofits through an intelligent, quantitative performance evaluation engine — closing the gap between a static directory and a high-touch consulting service. In-app communication, verification, and impact tracking give both sides ongoing value instead of a one-time transaction. Students conducted market research, customer discovery, and end-to-end sales cycles with early adopters.',
    disciplines: ['Research', 'Marketing', 'Sales'],
    artifact: {
      kind: 'image',
      src: '/images/portfolio/wvr.webp',
      width: 1200,
      height: 800,
      alt: 'World Value Revolution dashboard — donor profile with values tags and verified nonprofit matches',
    },
    order: 15,
    students: ['Campbell Hairston', 'Yakira Cardoso'],
    hidden: true,
  },
  {
    kind: 'project',
    slug: 'clear-roofing',
    client: 'In-Market Buyer Targeting Platform',
    title: 'Clear Roofing',
    year: 2026,
    blurb:
      'A custom GIS mapping platform for roofers and siders, paired with aggregated household data so they can dial in outreach to strictly in-market buyers — replacing scattershot direct mail and door-knocking with targeted, signal-driven prospecting.',
    disciplines: ['Software Dev', 'Research', 'Strategy'],
    artifact: {
      kind: 'image',
      src: '/images/portfolio/clear-roofing.webp',
      width: 1200,
      height: 800,
      alt: 'Clear Roofing platform interface — Saint Louis Park map with color-coded in-market score house markers, a property detail panel showing roof age, last storm, claim history, and a recommended Storm Damage hail-follow-up campaign',
    },
    // Moved out of chapter 2 (was order 12) into chapter 3 so each chapter
    // shows three projects after the three hidden projects below.
    order: 14.5,
    students: ['Jensen Eichenauer', 'Jesse Crisman'],
  },
  {
    kind: 'project',
    slug: 'evergreen',
    client: 'Career Strategy Whitepaper',
    title: 'Evergreen',
    year: 2026,
    blurb:
      'A cutting-edge, human-first job search platform. Students conducted thorough customer discovery and market research to inform a comprehensive go-to-market strategy.',
    disciplines: ['Research', 'Marketing', 'Strategy'],
    caseStudyHref: 'https://evergreencareer.ai/',
    artifact: {
      kind: 'image',
      src: '/images/portfolio/evergreen.webp',
      width: 1200,
      height: 750,
      alt: 'Evergreen career marketing site hero — three-arc Evergreen logo, "Job search that honors you" bold sans headline, sage Get Started CTA, and a "Perfect match found" headshot match card on warm off-white',
    },
    order: 4,
    students: ['Noah Nugent', 'Hannah Garcia'],
  },
  {
    kind: 'project',
    slug: 'schoolfinder',
    client: 'Parent Decision Tool',
    title: 'SchoolFinder',
    year: 2026,
    blurb:
      'Turns the messy, high-stakes school-selection process into a guided decision flow — surfacing the schools that fit each family’s priorities instead of asking parents to do the research themselves. Profiles, filters, and side-by-side comparisons produce a confident shortlist in minutes.',
    disciplines: ['Software Dev', 'Research', 'Strategy'],
    caseStudyHref: 'https://texa-school-finder.vercel.app/',
    artifact: {
      kind: 'image',
      src: '/images/portfolio/schoolfinder.webp',
      width: 1200,
      height: 750,
      alt: 'TexaSchoolFinder web app — burnt-orange School Choice Finder logo, voucher coverage calculator, school result cards with green coverage-% badges, and a Texas map with burnt-orange cluster pins',
    },
    order: 7,
    students: ['Israel Williams', 'Grace King'],
    hidden: true,
  },
  {
    kind: 'project',
    slug: 'baxo',
    client: 'AI Performance Reviews',
    title: 'Baxo',
    year: 2026,
    blurb:
      'An AI-powered platform that turns performance reviews into a continuous, data-driven feedback loop — surfacing self, peer, and manager signals into a single growth picture for each team member. Students ran UX/UI quality-assurance cycles, delivered a GTM strategic review, and conducted supporting market research to sharpen Baxo’s positioning and product polish.',
    disciplines: ['UX/UI', 'Strategy', 'Research'],
    caseStudyHref: 'https://baxo.ai/',
    artifact: {
      kind: 'image',
      src: '/images/portfolio/baxo.webp',
      width: 1200,
      height: 750,
      alt: 'Baxo marketing site hero — "AI-Powered Team Performance" headline with a waitlist signup over a dashboard preview showing Self, Peer, and Manager scores for a team member',
    },
    order: 11,
    students: ['Josh Siemens', 'Mia Lozoria'],
  },
]

/** Project entries keyed by slug. Exported so variant decks (e.g. the
 *  schools partnership deck) can reuse the same source of truth without
 *  duplicating copy. */
export const RAW_PROJECTS_BY_SLUG: Record<string, Project> = RAW_PROJECTS.reduce(
  (acc, p) => {
    acc[p.slug] = p
    return acc
  },
  {} as Record<string, Project>,
)

// All non-project slides, in no particular order — `.order` drives the deck.
const DECK_FRAME_SLIDES = [
  OPENER_SLIDE,
  CONTEXT_SLIDE_INNOVATION,
  CONTEXT_SLIDE,
  CONTEXT_SLIDE_DISCIPLESHIP,
  THEME_CYCLE_1,
  THEME_CYCLE_2,
  THEME_CYCLE_3,
  CTA_SLIDE,
]

// The canonical deck for /startups/portfolio. Element type is inferred as a
// union of the concrete slide kinds (never TestimonialSlide), which keeps
// `.order` / `.blurb` access type-safe for callers of this array. Projects
// flagged with `hidden: true` are dropped from the deck (data is retained
// so they can be brought back by removing the flag).
export const PORTFOLIO_PROJECTS = [
  ...DECK_FRAME_SLIDES,
  ...RAW_PROJECTS.filter((p) => !p.hidden),
].sort((a, b) => a.order - b.order)

export function findProjectBySlug(slug: string) {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug)
}

export function findProjectIndex(slug: string): number {
  return PORTFOLIO_PROJECTS.findIndex((p) => p.slug === slug)
}
