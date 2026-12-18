/**
 * Partner Projects on /portfolio: every company Build has done a project for,
 * outside the studio companies (lib/data/portfolio.ts). Drawn from the ACU
 * accelerator directory (Spring 2026 – Spring 2027 trackers), the readouts'
 * team list and the home page wall (Dec 2026). Order is the grid's order.
 *
 * `logo` is any transparent logo; the page turns every logo one solid colour
 * (black on light, white on dark) so the grid reads as one set. A company with
 * no logo yet shows its name in the display face.
 */
export type PartnerProject = { name: string; what: string; href?: string; logo?: string }

const BV = (f: string) => `/images/build-ventures/logos/${f}.png`
const RO = (f: string) => `/images/readouts/featured/${f}`

export const PARTNER_PROJECTS: PartnerProject[] = [
  { name: 'YouVersion', what: 'The Bible App', href: 'https://www.youversion.com', logo: BV('youversion') },
  { name: 'Life Time', what: 'Health and fitness clubs', href: 'https://www.lifetime.life', logo: BV('lifetime') },
  { name: 'Waterside by Ulteum', what: 'Lakeside residences on Gull Lake', href: 'https://gull.life', logo: BV('waterside') },
  { name: 'Overflow', what: 'Generosity platform for churches and nonprofits', href: 'https://www.overflow.co', logo: BV('overflow') },
  { name: 'Regent Bank', what: 'Community banking', href: 'https://www.regent.bank', logo: BV('regent-bank') },
  { name: 'Burlebo', what: 'Outdoor apparel from Austin, Texas', href: 'https://www.burlebo.com', logo: BV('burlebo') },
  { name: 'The Care App', what: 'Care coordination and wellness', href: 'https://thecare.app', logo: BV('care-app') },
  { name: 'Athletes Ocean', what: 'Online courses taught by athletes', href: 'https://athletesocean.com', logo: BV('athletes-ocean') },
  { name: 'HeavyTech', what: 'Hybrid and electric construction machines', href: 'https://heavytech.ai', logo: BV('heavytech') },
  { name: 'PermCap', what: 'Permanent capital', href: 'https://www.permcap.com', logo: BV('permcap') },
  { name: 'Tektones', what: 'Building sets that bring Bible stories to life', href: 'https://tektones.com', logo: BV('tektones') },
  { name: 'Adoption Is An Option', what: 'Adoption advocacy nonprofit', href: 'https://www.adoption.is', logo: '/images/readouts/adoption-is-logo.svg' },
  { name: 'Venture Forge', what: 'Austin summit of investors and founders', href: 'https://www.ventureforgeaustin.org', logo: RO('venture-forge-logo.png') },
  { name: 'Commissioned', what: 'Faith and work', logo: BV('commissioned') },
  { name: 'ShareYourStory', what: 'Story capture platform', logo: BV('shareyourstory') },
  { name: 'Minneoats', what: 'Minnesota-made oatmeal and granola', href: 'https://www.minneoats.com', logo: BV('minneoats') },
  { name: 'Velora', what: 'An AI Bible app that follows along during sermons', href: 'https://apps.apple.com/app/id6747405780', logo: '/images/readouts/velora-logo.svg' },
  { name: 'Evergreen', what: 'Human-first job search', href: 'https://evergreencareer.ai', logo: BV('evergreen') },
  { name: 'Baxo', what: 'AI performance reviews', href: 'https://baxo.ai', logo: BV('baxo') },
  { name: 'TourCaddy', what: 'Hands-free golf ball dispenser', href: 'https://tourcaddy.co', logo: BV('tourcaddy') },
  { name: 'Today Matters', what: 'Time-intelligence iOS app', logo: BV('today-matters') },
  { name: 'ServeSource', what: 'Service marketplace' },
  { name: 'Turn', what: 'Operating system for apartment turnovers', href: 'https://www.turnapts.com', logo: BV('turn') },
  { name: 'Bible Memory Project', what: 'Memorize a new Bible verse each week', href: 'https://biblememproject.com', logo: RO('bible-memory-project-logo.png') },
  { name: 'Stratofied', what: 'A marketplace for student loans', href: 'https://stratofied.io', logo: RO('stratofied-logo.svg') },
  { name: 'HeyZoe', what: 'Software for longevity clinics', href: 'https://heyzoe.com', logo: RO('heyzoe-logo.svg') },
  { name: 'Array', what: 'Field apps for crews on site', href: 'https://array.so', logo: RO('array-logo.svg') },
  { name: 'Square Cow Movers', what: 'Movers with Manners', href: 'https://squarecowmovers.com', logo: RO('square-cow-logo.png') },
  { name: 'Gloo', what: 'The technology platform for the faith ecosystem', href: 'https://gloo.com' },
  { name: 'Noble Joe Coffee', what: 'A restored 1947 coffee truck in Austin', href: 'https://www.noblejoe.com' },
  { name: 'Fundify', what: 'Automated pre-IPO startup investing', href: 'https://www.fundify.com' },
  { name: 'The Golf House', what: 'Indoor golf simulators in Midlothian, Texas', href: 'https://www.thegolfhousetx.com' },
  { name: 'vDNA', what: 'Digital identity protocol' },
]
