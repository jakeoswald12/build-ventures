/**
 * Partner Projects on /portfolio: every company Build has done a project for,
 * outside the studio companies (lib/data/portfolio.ts). Drawn from the ACU
 * accelerator directory (Spring 2026 – Spring 2027 trackers), the readouts'
 * team list and the home page wall (Dec 2026). Order is the grid's order, set by
 * Jake; companies with no link to show go last. HeavyTech links to the site
 * our students drafted for it (heavytech-two.vercel.app), not heavytech.ai.
 *
 * `logo` is any transparent logo; the page turns every logo one solid colour
 * (black on light, white on dark) so the grid reads as one set. A company with
 * no logo yet shows its name in the display face.
 */
/** `wordmark`: no logo file; the name is set as a bold sans-serif wordmark. */
export type PartnerProject = { name: string; what: string; href?: string; logo?: string; wordmark?: boolean; /** Logo size relative to the others (default 1). */ scale?: number; /** For a logo whose file is tiny (HeyZoe's SVG is 78px wide): its height as a % of the tile. */ height?: number }

const BV = (f: string) => `/images/build-ventures/logos/${f}.png`
const RO = (f: string) => `/images/readouts/featured/${f}`

export const PARTNER_PROJECTS: PartnerProject[] = [
  { name: 'YouVersion', what: 'The Bible App', href: 'https://www.youversion.com', logo: BV('youversion') },
  { name: 'Life Time', what: 'Health and fitness clubs', href: 'https://www.lifetime.life', logo: BV('lifetime') },
  { name: 'Burlebo', what: 'Outdoor apparel from Austin, Texas', href: 'https://www.burlebo.com', logo: BV('burlebo') },
  { name: 'Gloo', what: 'The technology platform for the faith ecosystem', href: 'https://gloo.com', logo: '/images/build-ventures/logos/gloo.svg' },
  { name: 'Regent Bank', what: 'Community banking', href: 'https://www.regent.bank', logo: BV('regent-bank') },
  { name: 'Overflow', what: 'Generosity platform for churches and nonprofits', href: 'https://www.overflow.co', logo: BV('overflow') },
  { name: 'Stratofied', what: 'A marketplace for student loans', href: 'https://stratofied.io', logo: RO('stratofied-logo.svg') },
  { name: 'HeyZoe', what: 'Software for longevity clinics', href: 'https://heyzoe.com', logo: RO('heyzoe-logo.svg'), height: 32 },
  { name: 'Array', what: 'Field apps for crews on site', href: 'https://array.so', logo: RO('array-logo.svg') },
  { name: 'Tektones', what: 'Building sets that bring Bible stories to life', href: 'https://tektones.com', logo: BV('tektones') },
  { name: 'Baxo', what: 'AI performance reviews', href: 'https://baxo.ai', logo: BV('baxo') },
  { name: 'Waterside by Ulteum', what: 'Lakeside residences on Gull Lake', href: 'https://gull.life', logo: BV('waterside') },
  { name: 'Museum of the Bible', what: 'A museum of the Bible’s history, story and impact in Washington, D.C.', href: 'https://www.museumofthebible.org', logo: BV('museum-of-the-bible') },
  { name: 'Noble Joe Coffee', what: 'A restored 1947 coffee truck in Austin', href: 'https://www.noblejoe.com', logo: BV('noble-joe'), scale: 1.25 },
  { name: 'The Care App', what: 'Care coordination and wellness', href: 'https://thecare.app', logo: BV('care-app') },
  { name: 'Evergreen', what: 'Human-first job search', href: 'https://evergreencareer.ai', logo: BV('evergreen') },
  { name: 'Fundify', what: 'Automated pre-IPO startup investing', href: 'https://www.fundify.com', logo: '/images/build-ventures/logos/fundify.svg' },
  { name: 'Athletes Ocean', what: 'Online courses taught by athletes', href: 'https://athletesocean.com', logo: BV('athletes-ocean') },
  { name: 'Square Cow Movers', what: 'Movers with Manners', href: 'https://squarecowmovers.com', logo: RO('square-cow-logo.png') },
  { name: 'Bible Memory Project', what: 'Memorize a new Bible verse each week', href: 'https://biblememproject.com', logo: RO('bible-memory-project-logo.png'), scale: 1.3 },
  { name: 'Velora', what: 'An AI Bible app that follows along during sermons', href: 'https://velorabible.com', logo: '/images/readouts/velora-logo.svg' },
  { name: 'HeavyTech', what: 'Hybrid and electric construction machines', href: 'https://heavytech-two.vercel.app', logo: BV('heavytech') },
  { name: 'Adoption Is An Option', what: 'Adoption advocacy nonprofit', href: 'https://www.adoption.is', logo: '/images/readouts/adoption-is-logo.svg' },
  { name: 'TourCaddy', what: 'Hands-free golf ball dispenser', href: 'https://tourcaddy.co', logo: BV('tourcaddy') },
  { name: 'The Golf House', what: 'Indoor golf simulators in Midlothian, Texas', href: 'https://www.thegolfhousetx.com', logo: BV('golf-house'), scale: 1.6 },
  { name: 'PermCap', what: 'Permanent capital', href: 'https://www.permcap.com', logo: BV('permcap') },
  { name: 'Venture Forge', what: 'Austin summit of investors and founders', href: 'https://www.ventureforgeaustin.org', logo: RO('venture-forge-logo.png') },
  { name: 'Minneoats', what: 'Minnesota-made oatmeal and granola', href: 'https://www.minneoats.com', logo: BV('minneoats') },
  { name: 'ServeSource', what: 'Disaster communication resources', href: 'https://www.servesource.org', logo: BV('servesource') },
  { name: 'Turn', what: 'Operating system for apartment turnovers', href: 'https://www.turnapts.com', logo: BV('turn') },
  { name: 'Commissioned', what: 'Faith and work', logo: BV('commissioned') },
  { name: 'ShareYourStory', what: 'Story capture platform', logo: BV('shareyourstory') },
  { name: 'Today Matters', what: 'Time-intelligence iOS app', logo: BV('today-matters') },
  { name: 'vDNA', what: 'Digital identity protocol', wordmark: true },
]
