import { BUDGET_LINE_LABELS, FIVE_YEAR_TOTAL, PLAN, TEAM } from '@/lib/data/build-ventures-plan'
import { VENTURE_CARDS } from '@/lib/data/portfolio-projects'
import type { OrgCard } from '@/lib/data/portfolio.types'
import { STARTUPS_DECK } from '@/lib/data/startups-deck'
import { Abroad } from './Abroad'
import { VortexDiagram } from './VortexDiagram'
import { PhotoWall, type WallCell } from './PhotoWall'
import { NetworkMap } from './NetworkMap'
import { PanelScroll } from './PanelScroll'
import { Spotlight } from './Spotlight'
import { StructureDiagram } from './StructureDiagram'
import styles from './build.module.css'

const PHOTO = (slug: string) => `/images/build-ventures/people/${slug}.jpg`
const slugOf = (name: string) => name.toLowerCase().replace(/'/g, '').replace(/[^a-z]+/g, '-')
const HAS_PHOTO = new Set([
  'alex-ammons', 'allie-vaughan', 'anthony-ruffner', 'ben-peays', 'connor-champion', 'elijah-bervik', 'ethan-woo',
  'hyzer-taylor', 'jake-jadlot', 'jake-oswald', 'jake-thomsen', 'jeff-johns', 'landen-enns', 'lars-ostervold',
  'marshall-cunningham', 'mary-brownlee', 'max-gangestad', 'nate-steele', 'nick-daniel', 'riley-simpson', 'ryan-okeefe',
  'sam-lacrosse', 'steve-french', 'stevie-fahle', 'tanner-dobbs', 'taylore-hopkins', 'tommy-denn', 'travis-manderfield',
  'trent-sikute', 'trey-achterhoff', 'adam-richardson', 'renji-bijoy', 'luke-mangan', 'mark-nelson', 'john-wylie',
  'benjamin-jacob', 'jeff-carver', 'justin-earley', 'mark-mcclain', 'aimee-minnich', 'tony-wang', 'tim-popadic', 'scott-beck',
])

const NUM = (n: number) => String(n).padStart(2, '0')

function Avatar({ name }: { name: string }) {
  const slug = slugOf(name)
  if (HAS_PHOTO.has(slug)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={PHOTO(slug)} alt={name} width={52} height={52} />
  }
  const initials = name.split(' ').map((p) => p[0]).join('').slice(0, 2)
  return (
    <span className={styles.initials} aria-hidden="true">
      {initials}
    </span>
  )
}

function Person({ name, role, org, meta, small }: { name: string; role: string; org?: string; meta?: string; small?: boolean }) {
  return (
    <li className={`${styles.person} ${small ? styles.personSmall : ''}`}>
      <Avatar name={name} />
      <span className={styles.personName}>{name}</span>
      {role && <span className={styles.personRole}>{role}</span>}
      {org ? <span className={styles.personRole}>{org}</span> : null}
      {meta ? <span className={styles.personMeta}>{meta}</span> : null}
    </li>
  )
}

function Section({ id, num, label, children, wide }: { id: string; num: string | null; label: string; children: React.ReactNode; wide?: React.ReactNode }) {
  // A slide this page leaves out (see `hide` on BuildVentures).
  if (num === null) return null
  return (
    <section id={id} data-label={label} className={`${styles.wrap} ${styles.section} ${styles.panel}`}>
      <div className={styles.grid}>
        <div className={styles.rail}>
          <span className={styles.num}>{num}</span>
          <span className={styles.eyebrow}>{label}</span>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
      {wide ? <div className={`${styles.full} ${styles.body}`}>{wide}</div> : null}
    </section>
  )
}

/** Slides taken out of the deck for now (their content stays here). Remove an id to bring a slide back. */
const HIDDEN_SLIDES = new Set<string>(['counsel', 'board', 'team'])

const BOARD: { name: string; role: string; org: string }[] = [
  { name: 'Ben Peays', role: 'Chief Executive Officer', org: 'Convene' },
  { name: 'Connor Champion', role: 'President', org: 'ACU' },
  { name: 'Steve French', role: 'President & CEO', org: 'The Signatry' },
  { name: 'Aimee Minnich', role: 'Co-Founder', org: 'Impact Foundation' },
  { name: 'Scott Beck', role: 'Founder & CEO', org: 'Gloo' },
  { name: 'Renji Bijoy', role: 'Founder & CEO', org: 'Immersed' },
  { name: 'Mark McClain', role: 'Founder & CEO', org: 'SailPoint' },
]

/** People advising on the corporation's legal and charitable structure. */
const STRUCTURE_ADVISORS: { name: string; role: string; org: string }[] = [
  { name: 'Aimee Minnich', role: 'Co-Founder', org: 'Impact Foundation' },
  { name: 'Steve French', role: 'President & CEO', org: 'The Signatry' },
  { name: 'John Wylie', role: 'Partner', org: 'Taft' },
  { name: 'Benjamin Jacob', role: 'Attorney', org: 'Fourscore Law' },
  { name: 'Justin Earley', role: 'Founder', org: 'Avodah Legal' },
  { name: 'Tony Wang', role: 'Managing Partner', org: 'Mission Law' },
  { name: 'Jeff Carver', role: 'President', org: 'NCF MN' },
  { name: 'Tim Popadic', role: 'Director', org: 'NCF FL' },
]

const ADVISORS = [
  { name: 'Marshall Cunningham', role: 'VP of People, Faith Driven Movements' },
  { name: 'Nate Steele', role: 'Creative Director, Area 15 Ventures' },
  { name: 'Ethan Woo', role: 'Applied AI Lead, Servant' },
  { name: 'Jake Jadlot', role: 'Former Senior Startup Coach, IDEA Center, Notre Dame' },
  { name: 'Mary Brownlee', role: "Community Manager, Solving the World's Greatest Problems" },
  { name: 'Max Gangestad', role: 'COO & Co-Founder, Gross-Wen Technologies' },
  { name: 'Nick Daniel', role: 'Founder & Director, Exodus Creative Co' },
  { name: 'Trey Achterhoff', role: 'Senior R&D Engineer, Boston Scientific' },
  { name: 'Anthony Ruffner', role: 'Founder & CEO, TURN' },
  { name: 'Hyzer Taylor', role: 'AI Growth Strategist, Servant' },
  { name: 'Alex Ammons', role: 'Director of Data & Analytics, Gloo' },
  { name: 'Trent Sikute', role: 'Director of Assessment, Austin Christian University' },
  { name: 'Elijah Bervik', role: 'Senior Investment Analyst, Federated Insurance' },
  { name: 'Travis Manderfield', role: 'Director of Sales, Safe Step' },
  { name: 'Tommy Denn', role: 'Director, Innovation & Technology, GLM' },
  { name: 'Mark Nelson', role: 'President, Paris Painting' },
  { name: 'Luke Mangan', role: 'Content Strategist, ShareYourStory' },
  { name: "Ryan O'Keefe", role: 'Account Executive, Serval' },
  { name: 'Stevie Fahle', role: 'Acquisitions Project Manager, LaunchPad Home Group' },
  { name: 'Sam LaCrosse', role: 'Account Executive, Data and AI, IBM' },
]

const ORGS: { name: string; href: string; reach: string; desc: string; people: { name: string; org: string }[] }[] = [
  {
    name: 'ACSI',
    href: 'https://www.acsi.org',
    reach: '2,200+ high schools',
    desc: 'The largest association of Christian schools, and home of the ACSI Venture student program.',
    people: [{ name: 'Tammie Mihet', org: 'ACSI' }],
  },
  {
    name: 'Classic Learning Test',
    href: 'https://www.cltexam.com',
    reach: '360+ universities',
    desc: 'The college entrance exam built for classical and Christian schools, accepted nationwide.',
    people: [{ name: 'Taylore Hopkins', org: 'Classic Learning Test' }],
  },
  {
    name: 'Schools United',
    href: 'https://schoolsunited.org',
    reach: '200+ high schools',
    desc: 'The largest peer network for Christian school educators, allied with ACSI.',
    people: [{ name: 'Kevin Macki', org: 'Calvary Christian Academy' }],
  },
  {
    name: 'CCCU',
    href: 'https://www.cccu.org',
    reach: '180+ universities',
    desc: 'The Council for Christian Colleges & Universities, the hub of Christian higher ed.',
    people: [{ name: 'Dr. Jeff Clawson', org: 'CCCU' }],
  },
  {
    name: 'CESA',
    href: 'https://cesaschools.org',
    reach: '70+ high schools',
    desc: 'High-performing Christian schools that hold one another to shared standards.',
    people: [{ name: 'Dr. Katie Wiens', org: 'CESA' }],
  },
  {
    name: 'SeedTree',
    href: 'https://seedtreegroup.com',
    reach: '50+ high schools',
    desc: 'A K-12 school entrepreneurship network already sharing BUILD with its schools.',
    people: [{ name: 'Stephen Carter', org: 'SeedTree' }],
  },
  {
    name: 'Living and Learning',
    href: 'https://landli.org',
    reach: '50+ universities',
    desc: 'Christian study abroad in Quito, Seville, London and Rome, and our partner for summers abroad.',
    people: [{ name: 'Greg Belgum', org: 'Living and Learning International' }],
  },
  {
    name: 'High School Hustle',
    href: 'https://highschoolhustle.org',
    reach: '25+ high schools',
    desc: 'Mentors high school students as they start and grow their own businesses each summer.',
    people: [{ name: 'Hunter Beale', org: 'High School Hustle' }],
  },
]

const STEPS: { n: string; t: string; d: string }[] = [
  { n: '01', t: 'Nominated', d: 'Nominations made by teachers, principals, professors and deans.' },
  { n: '02', t: 'Reviewed', d: 'Nominations reviewed and filtered by AI.' },
  { n: '03', t: 'Interviewed', d: 'Strong applicants complete an async interview.' },
  { n: '04', t: 'Builder Scholar', d: 'Elite high school and college students from across the country.' },
  { n: '05', t: 'Team leader', d: 'On-campus ACU students only, immersed in the culture.' },
  { n: '06', t: 'Fellow', d: "Recent graduates who stay on ACU's campus to build studio companies." },
]

/** The funnel's left face: a parabola from wide at the top to narrow at the bottom. */
const FUNNEL_W = 220
// Concave: the funnel narrows quickly at the top, then more slowly.
const funnelCurve = (t: number) => FUNNEL_W * 0.86 * (1 - (1 - t) ** 2)
const funnelX = (i: number) => Math.round(funnelCurve(i / STEPS.length))
/** Corner radius, matching the logo-wall frame on slide 04. */
const FUNNEL_R = 10
/** The top-left corner is acute (~45°), so its rounded corner meets each edge further out. */
const TL_RUN = 24
const TL_Y = 17
/** The curve for one step's row, so each step can draw in on its own. The
 *  first row starts with the rounded top-left corner and the last row ends
 *  with the rounded bottom-left corner. */
const funnelSegment = (i: number) => {
  const last = i === STEPS.length - 1
  const y0 = i === 0 ? TL_Y : i * 60
  const y1 = last ? STEPS.length * 60 - FUNNEL_R : (i + 1) * 60
  const pts = Array.from({ length: 9 }, (_, k) => {
    const y = y0 + ((y1 - y0) * k) / 8
    return `${funnelCurve(y / (STEPS.length * 60)).toFixed(1)} ${y.toFixed(1)}`
  })
  const head = i === 0 ? `M ${TL_RUN} 0 Q 0 0 ${pts[0]}` : `M ${pts[0]}`
  const bottom = STEPS.length * 60
  const tail = last ? ` Q ${funnelX(STEPS.length)} ${bottom} ${funnelX(STEPS.length) + FUNNEL_R} ${bottom}` : ''
  return `${head} ${pts.slice(1).map((p) => `L ${p}`).join(' ')}${tail}`
}
/** Everything left of one step's curve, painted over the row's grey fill. */
const funnelLeft = (i: number) => `${funnelSegment(i)} L 0 ${(i + 1) * 60} L 0 ${i * 60} Z`

/** Companies shown on the portfolio slide, in this order, with their portfolio images. */
const PORTFOLIO_NAMES = [
  'Lifetime Fitness', 'Burlebo', 'Overflow', 'YouVersion',
  'Regent Bank', 'The Care App', 'HeavyTech', 'Tektones',
  'Athletes Ocean', 'launch.kids', 'Unify', 'Waterside by Ulteum',
  'Evergreen', 'Baxo', 'TourCaddy', 'Today Matters',
  'PermCap', 'Turn', 'ShareYourStory', 'Minneoats',
]
/** Companies without a portfolio-page card yet. */
const EXTRA_CARDS: OrgCard[] = [{ name: 'Unify', image: '/images/build-ventures/unify.jpg', objectPosition: 'center 40%' }]
/** Shorter names for this grid. */
const PORTFOLIO_LABEL: Record<string, string> = { 'launch.kids': 'Launch' }
/** Crop tweaks for this grid, where the cards are wider than on the portfolio page. */
const PORTFOLIO_POSITION: Record<string, string> = { 'Regent Bank': '22% center' }
const PORTFOLIO = PORTFOLIO_NAMES.map((n) => [...VENTURE_CARDS, ...EXTRA_CARDS].find((c) => c.name === n) ?? { name: n })

/** Venture firms and entrepreneurial organizations, closest partners first. Images match the /startups ecosystem slide. */
const ECOSYSTEM_ORDER = [
  "Sovereign's Capital",
  'Praxis',
  'Faith Driven Entrepreneur',
  "Solving the World's Greatest Problems",
  'Mission 3A',
  'Fireroad',
  'Wave Ventures',
  '11 Tribes',
  'Keystone Capital',
  'Eagle Venture Fund',
  'Waterstone Impact Fund',
  'Missional Labs',
  'Stackhouse Ventures',
  "The Lion's Den",
  'Convene',
  'C12',
  'Christian Economic Forum',
  'Our Appologies',
  'Startup Garage',
  'Commissioned',
]
const ECOSYSTEM_IMAGES: Record<string, string> = { Convene: '/images/build-ventures/convene.jpg', Fireroad: '/images/build-ventures/fireroad.jpg' }
const ECOSYSTEM_CARDS = (STARTUPS_DECK.find((s) => s.slug === 'networking') as { cards: OrgCard[] } | undefined)?.cards ?? []
const ECOSYSTEM: OrgCard[] = ECOSYSTEM_ORDER.map((n) => {
  const card = ECOSYSTEM_CARDS.find((c) => c.name === n) ?? { name: n }
  return ECOSYSTEM_IMAGES[n] ? { ...card, image: ECOSYSTEM_IMAGES[n], objectPosition: 'center 65%' } : card
})

/** One-colour logos for slides 03 and 04, in /images/build-ventures/logos. */
const LOGO: Record<string, string> = {
  YouVersion: 'youversion',
  'Lifetime Fitness': 'lifetime',
  'Regent Bank': 'regent-bank',
  Burlebo: 'burlebo',
  Overflow: 'overflow',
  'The Care App': 'care-app',
  HeavyTech: 'heavytech',
  Tektones: 'tektones',
  'Athletes Ocean': 'athletes-ocean',
  'launch.kids': 'launch-kids',
  Unify: 'unify',
  'Waterside by Ulteum': 'waterside',
  Evergreen: 'evergreen',
  Baxo: 'baxo',
  TourCaddy: 'tourcaddy',
  'Today Matters': 'today-matters',
  PermCap: 'permcap',
  Turn: 'turn',
  ShareYourStory: 'shareyourstory',
  Minneoats: 'minneoats',
  "Sovereign's Capital": 'sovereigns-capital',
  'Eagle Venture Fund': 'eagle-venture-fund',
  Praxis: 'praxis',
  'Faith Driven Entrepreneur': 'faith-driven-entrepreneur',
  "Solving the World's Greatest Problems": 'solving',
  'Wave Ventures': 'wave-ventures',
  'Mission 3A': 'mission-3a',
  'Waterstone Impact Fund': 'waterstone',
  '11 Tribes': '11-tribes',
  'Keystone Capital': 'keystone',
  'Missional Labs': 'missional-labs',
  Convene: 'convene',
  C12: 'c12',
  'Christian Economic Forum': 'cef',
  "The Lion's Den": 'lions-den',
  'Stackhouse Ventures': 'stackhouse',
  'Our Appologies': 'our-appologies',
  'Startup Garage': 'startup-garage',
  Fireroad: 'fireroad',
  Commissioned: 'commissioned',
}
const wall = (cards: OrgCard[], position: Record<string, string> = {}): WallCell[] =>
  cards.map((c) => {
    const name = PORTFOLIO_LABEL[c.name] ?? c.name
    const logo = `/images/build-ventures/logos/${LOGO[c.name]}.png`
    return {
      key: c.name,
      label: name,
      image: c.image,
      objectPosition: position[c.name] ?? c.objectPosition,
      node: <span className={styles.logoMark} style={{ WebkitMaskImage: `url(${logo})`, maskImage: `url(${logo})` }} role="img" aria-label={name} />,
    }
  })
const PORTFOLIO_WALL = wall(PORTFOLIO, PORTFOLIO_POSITION)
const ECOSYSTEM_WALL = wall(ECOSYSTEM)

/** Slide 07: twelve campuses, each with a photo that shows on hover. */
const CAMPUSES: { name: string; key: string; position?: string }[] = [
  { name: 'Wheaton', key: 'wheaton' },
  { name: 'GCU', key: 'gcu' },
  { name: 'Liberty', key: 'liberty' },
  { name: 'IWU', key: 'iwu' },
  { name: 'Pepperdine', key: 'pepperdine' },
  { name: 'Biola', key: 'biola' },
  { name: 'Abilene Christian', key: 'abilene' },
  { name: 'Taylor', key: 'taylor' },
  { name: 'Grove City', key: 'grovecity' },
  { name: 'Bethel', key: 'bethel' },
  { name: 'Cedarville', key: 'cedarville' },
  { name: 'Southeastern', key: 'southeastern' },
]
/** Each logo's width over height, so they can be sized to look equally big. */
const UNI_ASPECT: Record<string, number> = {
  wheaton: 3.72, gcu: 5, liberty: 1.16, iwu: 2.12, pepperdine: 3.95, biola: 3.65,
  abilene: 2.25, taylor: 3.42, grovecity: 3.62, bethel: 3.62, cedarville: 4.92, southeastern: 5.2,
}
/** Equal area for every logo (wide ones get shorter), capped in height. */
const uniWidth = (ar: number) => (0.85 * Math.min(Math.sqrt(19 * ar), 2.5 * ar)).toFixed(2)

const CAMPUS_WALL: WallCell[] = CAMPUSES.map((c) => ({
  key: c.key,
  label: `BUILD at ${c.name}`,
  image: `/images/build-ventures/campus/${c.key}.jpg`,
  objectPosition: c.position,
  node: (
    <span className={styles.campusCell}>
      <span className={styles.chipBrand}>BUILD</span>
      <span className={styles.campusAt}>@</span>
      <span
        className={styles.campusLogo}
        role="img"
        aria-label={c.name}
        style={{ WebkitMaskImage: `url(/images/build-ventures/unis/${c.key}.png)`, maskImage: `url(/images/build-ventures/unis/${c.key}.png)`, width: `${uniWidth(UNI_ASPECT[c.key])}em`, aspectRatio: UNI_ASPECT[c.key] }}
      />
    </span>
  ),
}))

const linkedInSearch = (name: string, org: string) =>
  `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(`${name.replace(/^Dr\. /, '')} ${org}`)}`

const LINKEDIN = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z" />
  </svg>
)


/** Budget figures: $750K, $1.45M, $22M. */
const money = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2).replace(/0+$/, '').replace(/\.$/, '')}M` : `$${Math.round(n / 1000).toLocaleString('en-US')}K`

/**
 * The BUILD deck. `hide` leaves slides out by id ('top', 'goal', 'model',
 * 'portfolio', 'ecosystem', 'students', 'spotlight', 'chapters', 'network',
 * 'partners', 'abroad', 'structure', 'advisors', 'budget', 'contact'); the rest
 * renumber in order. The full deck is the investor brief at /partners.
 */
export function BuildVentures({ hide = [] }: { hide?: string[] } = {}) {
  const hidden = new Set([...HIDDEN_SLIDES, ...hide])
  const show = (id: string) => !hidden.has(id)
  let n = 0
  const nx = (id: string) => (show(id) ? NUM(++n) : null)

  return (
    <main className={styles.page}>
      <PanelScroll />
      {/* Title */}
      {show('top') && (
      <section className={`${styles.wrap} ${styles.hero} ${styles.panel}`} id="top" data-label="BUILD">
        <h1>
          <span className={`${styles.heroMain} ${styles.heroBit}`} style={{ '--k': 0 } as React.CSSProperties}>
            BUILD
          </span>{' '}
          <span className={`${styles.heroUnder} ${styles.heroBit}`} style={{ '--k': 0.4 } as React.CSSProperties}>
            ventures
          </span>
        </h1>
        <p className={styles.heroSub}>
          <span className={`${styles.heroBit}`} style={{ '--k': 1.1 } as React.CSSProperties}>Proven founders</span> <span className={`${styles.heroBit} ${styles.heroOp}`} style={{ '--k': 1.6 } as React.CSSProperties}>+</span> <span className={`${styles.heroBit}`} style={{ '--k': 1.6 } as React.CSSProperties}>brilliant students</span> <span className={`${styles.heroBit} ${styles.heroOp}`} style={{ '--k': 2.1 } as React.CSSProperties}>=</span> <span className={`${styles.heroBit}`} style={{ '--k': 2.1 } as React.CSSProperties}>great companies</span>
        </p>
        {/* Phones: the same line set as a sum. */}
        <div className={styles.heroEq} aria-hidden="true">
          <span className={`${styles.eqA} ${styles.heroBit}`} style={{ '--k': 1.1 } as React.CSSProperties}>
            Proven founders
          </span>
          <span className={`${styles.eqPlus} ${styles.heroBit}`} style={{ '--k': 1.6 } as React.CSSProperties}>
            +
          </span>
          <span className={`${styles.eqB} ${styles.heroBit}`} style={{ '--k': 1.6 } as React.CSSProperties}>
            Brilliant students
          </span>
          <span className={`${styles.eqRule} ${styles.heroBit}`} style={{ '--k': 2.1 } as React.CSSProperties} />
          <span className={`${styles.eqSum} ${styles.heroBit}`} style={{ '--k': 2.1 } as React.CSSProperties}>
            Great companies
          </span>
        </div>
        <a className={styles.cue} href="#goal" aria-label="Go to the goal">
          <span>Swipe</span>
          <span className={styles.cueArrowSide} aria-hidden="true">
            &rarr;
          </span>
        </a>
      </section>
      )}

      {/* 01: BUILD as a factory of opportunities for the Kingdom economy. */}
      <Section
        id="goal"
        num={nx('goal')}
        label="The goal"
        wide={
          <div className={styles.goal}>
            <div className={styles.goalWheel}>
              <VortexDiagram />
            </div>
            <div className={styles.goalText}>
              <ul className={styles.needs}>
                <li><span className={styles.needWho}>For investors:</span><span className={styles.needWhat}>Early-stage, disruptive deal flow</span></li>
                <li><span className={styles.needWho}>For founders:</span><span className={styles.needWhat}>Cutting-edge help, products and R&amp;D</span></li>
                <li><span className={styles.needWho}>For employers:</span><span className={styles.needWhat}>Godly young talent with real-world experience</span></li>
                <li><span className={styles.needWho}>For acquirers:</span><span className={styles.needWhat}>Proven businesses to buy and scale</span></li>
                <li><span className={styles.needWho}>For students:</span><span className={styles.needWhat}>A world-class portfolio and network</span></li>
              </ul>
            </div>
          </div>
        }
      >
        <h2>A <span className={styles.hl}>factory of opportunities</span> for the Kingdom economy.</h2>
      </Section>

      <Section
        id="model"
        num={nx('model')}
        label="The model"
        wide={
          <>
            <div className={styles.trioWrap}>
              <div className={styles.trio}>
                <div className={styles.card}>
                  <span className={styles.tag}>No ownership</span>
                  <h3>Free projects for founders</h3>
                  <p>No equity, no IP, no cash. Students get college credit.</p>
                </div>
                <div className={`${styles.card} ${styles.cardGold}`}>
                  <span className={styles.tag}>Partial ownership</span>
                  <h3>Joint ventures</h3>
                  <p>We build a company together with a founder and share ownership.</p>
                </div>
                <div className={`${styles.card} ${styles.cardGold}`}>
                  <span className={styles.tag}>Full ownership</span>
                  <h3>Studio companies</h3>
                  <p>We identify an opportunity and build it ourselves.</p>
                </div>
              </div>
              {/* Phones: the free offer feeds the two owned kinds, drawn down the right edge. */}
              <svg className={styles.flowSide} aria-hidden="true">
                <defs>
                  <marker id="build-flow-arrow-side" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
                    <path d="M0 0 L10 5 L0 10 z" fill="#976230" />
                  </marker>
                </defs>
                <line x1="0" y1="16%" x2="18" y2="16%" />
                <line x1="18" y1="16%" x2="18" y2="84%" />
                <line x1="18" y1="50%" x2="5" y2="50%" markerEnd="url(#build-flow-arrow-side)" />
                <line x1="18" y1="84%" x2="5" y2="84%" markerEnd="url(#build-flow-arrow-side)" />
              </svg>
            </div>
            <div className={styles.flow} aria-hidden="true">
              <svg className={styles.flowSvg}>
                <defs>
                  <marker id="build-flow-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
                    <path d="M0 0 L10 5 L0 10 z" fill="#976230" />
                  </marker>
                </defs>
                <line x1="16.6%" y1="2" x2="16.6%" y2="30" />
                <line x1="16.6%" y1="30" x2="83.4%" y2="30" />
                <line x1="50%" y1="30" x2="50%" y2="6" markerEnd="url(#build-flow-arrow)" />
                <line x1="83.4%" y1="30" x2="83.4%" y2="6" markerEnd="url(#build-flow-arrow)" />
              </svg>
              <p className={styles.flowLabel}>The &ldquo;freemium&rdquo; offer drives network growth and deal flow for the ventures we own.</p>
            </div>
          </>
        }
      >
        <h2>If you build it, <span className={styles.hl}>they will come</span>.</h2>
      </Section>

      <Section
        id="portfolio"
        num={nx('portfolio')}
        label="Portfolio"
        wide={
          <>
            <PhotoWall cells={PORTFOLIO_WALL} label="Portfolio companies" />
            <p className={styles.portMore}>+ Dozens more</p>
          </>
        }
      >
        <h2><span className={styles.hl}>Already building</span> great work with great founders.</h2>
      </Section>

      <Section
        id="ecosystem"
        num={nx('ecosystem')}
        label="Ecosystem"
        wide={
          <PhotoWall cells={ECOSYSTEM_WALL} label="Partner organizations" />
        }
      >
        <h2><span className={styles.hl}>Expanding our network</span> with Christian entrepreneurship organizations.</h2>
      </Section>

      <Section
        id="students"
        num={nx('students')}
        label="Students"
        wide={
            <div className={styles.funnel}>
              <svg className={styles.funnelSvg} aria-hidden="true">
                {STEPS.map((_, i) => (
                  <g key={`fill-${i}`} className={styles.fFill} style={{ '--s': i } as React.CSSProperties}>
                    <rect x={0} y={i * 60} width="100%" height={60} fill="rgba(31, 48, 62, 0.045)" />
                    <path d={funnelLeft(i)} fill="#faf9f2" />
                  </g>
                ))}
                <line className={styles.fEdge} x1="100%" y1={0} x2="100%" y2={STEPS.length * 60} stroke="rgba(31, 48, 62, 0.16)" strokeWidth={1} pathLength={1} transform="translate(-0.5 0)" />
                <line className={styles.fTop} x1={TL_RUN} y1={0.5} x2="100%" y2={0.5} stroke="rgba(31, 48, 62, 0.16)" strokeWidth={1} pathLength={1} />
                {STEPS.map((_, i) => (
                  <g key={i} className={styles.fStep} style={{ '--s': i } as React.CSSProperties}>
                    <path d={funnelSegment(i)} fill="none" stroke="rgba(31, 48, 62, 0.16)" strokeWidth={1} pathLength={1} />
                    <line
                      x1={funnelX(i + 1) + (i === STEPS.length - 1 ? FUNNEL_R : 0)}
                      y1={(i + 1) * 60 - 0.5}
                      x2="100%"
                      y2={(i + 1) * 60 - 0.5}
                      stroke="rgba(31, 48, 62, 0.16)"
                      strokeWidth={1}
                      pathLength={1}
                    />
                  </g>
                ))}
              </svg>
              <span className={styles.fCornerTop} aria-hidden="true" />
              <span className={styles.fCornerBottom} aria-hidden="true" />
              <ol className={styles.stepsTable}>
                {STEPS.map((s, i) => (
                  <li key={s.n} className={styles.stepRow} style={{ '--s': i } as React.CSSProperties}>
                    <span className={styles.stepN}>{s.n}</span>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </li>
                ))}
              </ol>
            </div>
        }
      >
        <h2>
          <span className={styles.hl}>High school and college students</span> are nominated nationwide;
          <br />
          the very best are formed at ACU.
        </h2>
      </Section>

      <Section id="spotlight" num={nx('spotlight')} label="Student spotlight" wide={<Spotlight />}>
        <h2>
          <span className={styles.hl}>One example</span> of the magic of Build Ventures.
        </h2>
      </Section>

      <Section id="chapters" num={nx('chapters')} label="BUILD at your school" wide={<PhotoWall cells={CAMPUS_WALL} label="BUILD campuses" className={styles.campusWall} />}>
        <h2>
          University partners become a <span className={styles.hl}>network of satellite locations</span>.
        </h2>
      </Section>

      {show('network') && (
      <section id="network" data-label="The network" className={`${styles.wrap} ${styles.section} ${styles.panel}`}>
        <div className={styles.grid}>
          <div className={styles.rail}>
            <span className={styles.num}>{nx('network')}</span>
            <span className={styles.eyebrow}>The network</span>
          </div>
          <div className={styles.body}>
            <h2>Partnerships with <span className={styles.hl}>500 schools</span> by 2030.</h2>
          </div>
        </div>
        <div className={`${styles.full} ${styles.body}`}>
          <NetworkMap />
        </div>
      </section>
      )}

      <Section
        id="partners"
        num={nx('partners')}
        label="Strategic partners"
        wide={
          <ul className={styles.orgs}>
            {ORGS.map((o) => (
              <li key={o.name} className={styles.org}>
                <h3>
                  <a href={o.href} target="_blank" rel="noopener noreferrer">
                    {o.name}
                  </a>
                </h3>
                <p className={styles.reach}>{o.reach}</p>
                <p className={styles.orgDesc}>{o.desc}</p>
                {o.people.length ? (
                  <ul className={styles.contacts}>
                    {o.people.map((p) => (
                      <li key={p.name}>
                        <span className={styles.contactName}>{p.name}</span>
                        <a className={styles.liSmall} href={linkedInSearch(p.name, p.org)} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on LinkedIn`}>
                          {LINKEDIN}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        }
      >
        <h2>Reach every school in the country with <span className={styles.hl}>key gatekeepers</span>.</h2>
      </Section>

      <Section
        id="abroad"
        num={nx('abroad')}
        label="Summers abroad"
        wide={
          <Abroad>
            <ul className={styles.points}>
              <li>
                Living and Learning International already runs Christian study abroad in all four cities: housing, staff, programs and safety are in place. They are prepared to host a pilot with us of around 10 students in summer 2027.
              </li>
              <li>Christian colleges already send students with them, including Liberty, Azusa Pacific, Concordia University Irvine, George Fox, Messiah, Missouri Baptist and Seattle Pacific.</li>
            </ul>
          </Abroad>
        }
      >
        <h2>Build companies for <span className={styles.hl}>3 months abroad</span> with other Christian builders.</h2>
      </Section>

      {show('counsel') && (
      <Section
        id="counsel"
        num={nx('counsel')}
        label="Advisors"
        wide={
          <ul className={`${styles.people} ${styles.peopleWide}`}>
            {STRUCTURE_ADVISORS.map((a) => (
              <Person key={a.name} name={a.name} role={a.role} org={a.org} />
            ))}
          </ul>
        }
      >
        <h2>The <span className={styles.hl}>attorneys and advisors</span> helping us establish BUILD.</h2>
      </Section>
      )}

      <Section
        id="structure"
        num={nx('structure')}
        label="The structure"
        wide={
          <div className={styles.structSplit}>
            <StructureDiagram />
            <ul className={styles.points}>
              <li>
                <strong>Partners.</strong> Other universities and elite high schools will likely partner with a venture studio more readily than with an unaccredited, competing university.
              </li>
              <li>
                <strong>Commercialization.</strong> Give ACU a clean way to commercialize the ideas and opportunities coming out of its network.
              </li>
              <li>
                <strong>Protection.</strong> Holding equity and running companies in a separate entity keeps lawsuits, UBIT and threats to its tax-exempt status away from ACU.
              </li>
            </ul>
          </div>
        }
      >
        <h2><span className={styles.hl}>A for-profit corporation</span>, separate from the nonprofit university.</h2>
      </Section>

      {show('board') && (
      <Section
        id="board"
        num={nx('board')}
        label="The board"
        wide={
          <ul className={`${styles.people} ${styles.peopleWide}`}>
            {BOARD.map((b) => (
              <Person key={b.name} name={b.name} role={b.role} org={b.org} />
            ))}
          </ul>
        }
      >
        <h2><span className={styles.hl}>7 strategic experts</span> on the board.</h2>
      </Section>
      )}

      {show('team') && (
      <Section
        id="team"
        num={nx('team')}
        label="The team"
        wide={
          <ul className={`${styles.people} ${styles.peopleWide}`}>
            {TEAM.map((r) => (
              <Person key={r.person} name={r.person} role={r.role} meta={r.start} />
            ))}
          </ul>
        }
      >
        <h2><span className={styles.hl}>An all-star team</span>, built out as runway allows.</h2>
      </Section>
      )}

      <Section
        id="advisors"
        num={nx('advisors')}
        label="Project advisors"
        wide={
          <ul className={styles.peopleDense}>
            {ADVISORS.map((a) => (
              <Person key={a.name} name={a.name} role={a.role} small />
            ))}
          </ul>
        }
      >
        <h2><span className={styles.hl}>20+</span> volunteer project advisors committed for spring 2027.</h2>
        <p className={styles.muted}>
          Each advisor oversees one project, allowing the studio to scale quickly. All advisors are professionally excellent, missionally aligned and deeply trusted by the team.
        </p>
      </Section>

      <Section
        id="budget"
        num={nx('budget')}
        label="Budget"
        wide={
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Line</th>
                  {PLAN.map((r) => (
                    <th key={r.year} scope="col">
                      {r.year}
                    </th>
                  ))}
                  <th scope="col" className={styles.colTotal}>
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {BUDGET_LINE_LABELS.map((l) => (
                  <tr key={l.key}>
                    <td>{l.label}</td>
                    {PLAN.map((r) => (
                      <td key={r.year}>{r.lines[l.key] ? money(r.lines[l.key]) : '—'}</td>
                    ))}
                    <td className={styles.colTotal}>{money(PLAN.reduce((a, r) => a + r.lines[l.key], 0))}</td>
                  </tr>
                ))}
                <tr className={styles.sub}>
                  <td>Paid team (core + venture leads)</td>
                  {PLAN.map((r) => (
                    <td key={r.year}>{r.paidTeam + r.ventureLeads}</td>
                  ))}
                  <td className={styles.colTotal} />
                </tr>
                <tr className={styles.sub}>
                  <td>Student Fellows, each fall</td>
                  {PLAN.map((r) => (
                    <td key={r.year}>{r.fellows}</td>
                  ))}
                  <td className={styles.colTotal} />
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td>Total</td>
                  {PLAN.map((r) => (
                    <td key={r.year}>{money(r.total)}</td>
                  ))}
                  <td className={styles.colTotal}>{money(FIVE_YEAR_TOTAL)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        }
      >
        <h2><span className={styles.hl}>{money(FIVE_YEAR_TOTAL)}</span> to run the studio through {PLAN[PLAN.length - 1].year}.</h2>
      </Section>

      {show('contact') && (
      <footer className={`${styles.wrap} ${styles.panel} ${styles.closingPanel}`} id="contact" data-label="Contact">
        <div className={styles.closing}>
          <div>
            <p className={styles.eyebrow}>Get involved</p>
            <h2>
              Help us <span className={styles.brandWord}>BUILD</span> it.
            </h2>
          </div>
          <div>
            <div className={styles.contactCards}>
              {[
                { name: 'Jake Oswald', email: 'jake@austinchristianu.org', tel: '+16127035157', telText: '612-703-5157', li: 'https://www.linkedin.com/in/jake-oswald/' },
                { name: 'Lars Ostervold', email: 'lars@austinchristianu.org', tel: '+19188453010', telText: '918-845-3010', li: 'https://www.linkedin.com/in/larsostervold/' },
              ].map((c) => (
                <article key={c.name} className={styles.contactCard}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={PHOTO(slugOf(c.name))} alt={c.name} width={48} height={48} />
                  <h3>{c.name}</h3>
                  <a className={styles.line} href={`mailto:${c.email}`}>
                    {c.email}
                  </a>
                  <a className={styles.line} href={`tel:${c.tel}`}>
                    {c.telText}
                  </a>
                  <a className={styles.li} href={c.li} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} on LinkedIn`}>
                    {LINKEDIN}
                  </a>
                </article>
              ))}
            </div>
          </div>
          <a className={styles.book} href="https://cortex.austinchristianu.org/book/jake/lars">
            Meet with Jake and Lars <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </footer>
      )}
    </main>
  )
}
