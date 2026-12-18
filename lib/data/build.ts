/**
 * Every word and list on build-ventures.com that is not a page's own prose.
 * The pages and components arrange these; the copy lives here.
 */
import { VENTURE_CARDS } from './portfolio-projects'
import type { OrgCard } from './portfolio.types'
import { STARTUPS_DECK } from './startups-deck'
import { FEATURED } from '@/lib/readouts/featured'

/* ─── People ────────────────────────────────────────────────────────────── */

const slugOf = (name: string) => name.toLowerCase().replace(/^dr\. /, '').replace(/'/g, '').replace(/[^a-z]+/g, '-')
const HAS_PHOTO = new Set([
  'alex-ammons', 'allie-vaughan', 'anthony-ruffner', 'ben-peays', 'connor-champion', 'elijah-bervik', 'ethan-woo',
  'hyzer-taylor', 'jake-jadlot', 'jake-oswald', 'jake-thomsen', 'jeff-johns', 'landen-enns', 'lars-ostervold',
  'marshall-cunningham', 'mary-brownlee', 'max-gangestad', 'nate-steele', 'nick-daniel', 'riley-simpson', 'ryan-okeefe',
  'sam-lacrosse', 'steve-french', 'stevie-fahle', 'tanner-dobbs', 'taylore-hopkins', 'tommy-denn', 'travis-manderfield',
  'trent-sikute', 'trey-achterhoff', 'adam-richardson', 'renji-bijoy', 'luke-mangan', 'mark-nelson', 'john-wylie',
  'benjamin-jacob', 'jeff-carver', 'justin-earley', 'mark-mcclain', 'aimee-minnich', 'tony-wang', 'tim-popadic', 'scott-beck', 'noah-nugent', 'yakira-cardoso', 'heather-trumpfheller', 'hank-bowen', 'dana-roefer', 'tevin-lucas', 'pat-gelsinger', 'michael-seifert', 'morgan-potts-gamble',
])
/** A person's headshot, if we have one. */
export const photoOf = (name: string) => (HAS_PHOTO.has(slugOf(name)) ? `/images/build-ventures/people/${slugOf(name)}.jpg` : undefined)

export const linkedInSearch = (name: string, org: string) =>
  `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(`${name.replace(/^Dr\. /, '')} ${org}`)}`

export type Person = { name: string; role: string; org?: string }

/** LinkedIn profiles for the people shown on the site (anyone missing here just shows no badge). */
export const LINKEDIN: Record<string, string> = {
  "Ryan O'Keefe": 'https://www.linkedin.com/in/ryanpatrickokeefe/',
  "Adam Richardson": 'https://www.linkedin.com/in/adam-richardson-jcs/',
  "Aimee Minnich": 'https://www.linkedin.com/in/aimeeminnich/',
  "Alex Ammons": 'https://www.linkedin.com/in/alex-ammons-54bb872b/',
  "Anthony Ruffner": 'https://www.linkedin.com/in/anthony-ruffner-161786118/',
  "Braden Peays": 'https://www.linkedin.com/in/braden-peays-9aa8ba323/',
  "Connor Champion": 'https://www.linkedin.com/in/connor-champion-563756212/',
  "Connor Dore": 'https://www.linkedin.com/in/connor-dore-9205b23a9/',
  "Elijah Bervik": 'https://www.linkedin.com/in/elijah-bervik-cfa-66281614a/',
  "Ethan Woo": 'https://www.linkedin.com/in/ethan-woo/',
  "Hyzer Taylor": 'https://www.linkedin.com/in/hyzer-taylor-79587569/',
  "Jack Swanston": 'https://www.linkedin.com/in/jack-swanston-1a1486418/',
  "Jake Jadlot": 'https://www.linkedin.com/in/jakejadlot/',
  "Jake Oswald": 'https://www.linkedin.com/in/jake-oswald/',
  "Jonah Elliott": 'https://www.linkedin.com/in/jonah-elliott-87771024a/',
  "Landen Enns": 'https://www.linkedin.com/in/landenenns/',
  "Heather Trumpfheller": 'https://www.linkedin.com/in/heathertrumpfheller/',
  "Dana Roefer": 'https://www.linkedin.com/in/danaroefer/',
  "Hank Bowen": 'https://www.linkedin.com/in/hank-bowen-823490105/',
  "Tevin Lucas": 'https://www.linkedin.com/in/tevin-lucas-71a08310a/',
  "Lars Ostervold": 'https://www.linkedin.com/in/larsostervold/',
  "Luke Mangan": 'https://www.linkedin.com/in/luke-mangan-788a68289/',
  "Maebry Magilkey": 'https://www.linkedin.com/in/maebrymagilke/',
  "Mark Nelson": 'https://www.linkedin.com/in/mark-nelson-27b44227/',
  "Marshall Cunningham": 'https://www.linkedin.com/in/marshallcunningham/',
  "Mary Brownlee": 'https://www.linkedin.com/in/mary-brownlee-033b08208/',
  "Max Gangestad": 'https://www.linkedin.com/in/max-gangestad/',
  "Morgan Potts Gamble": 'https://www.linkedin.com/in/morganapotts/',
  "Michael Seifert": 'https://www.linkedin.com/in/michael-seifert-b70b6017b/',
  "Morgan Elder": 'https://www.linkedin.com/in/morgan-elder-398932349/',
  "Nate Steele": 'https://www.linkedin.com/in/n8-steele/',
  "Nick Daniel": 'https://www.linkedin.com/in/nick-daniel-5a0689368/',
  "Noah Nugent": 'https://www.linkedin.com/in/noah-nugent-131119291/',
  "Pat Gelsinger": 'https://www.linkedin.com/in/patgelsinger/',
  "Sam LaCrosse": 'https://www.linkedin.com/in/realsamlax/',
  "Scott Beck": 'https://www.linkedin.com/in/scott-beck-63096912/',
  "Steve French": 'https://www.linkedin.com/in/frenchstephen/',
  "Stevie Fahle": 'https://www.linkedin.com/in/stevie-fahle/',
  "Tanner Dobbs": 'https://www.linkedin.com/in/tanner-dobbs-1129149a/',
  "Taylore Hopkins": 'https://www.linkedin.com/in/taylore-hopkins-a91aa5245/',
  "Tommy Denn": 'https://www.linkedin.com/in/tommy-denn-b91149187/',
  "Travis Manderfield": 'https://www.linkedin.com/in/travis-manderfield-b8b799a4/',
  "Trent Sikute": 'https://www.linkedin.com/in/trenton-sikute/',
  "Trey Achterhoff": 'https://www.linkedin.com/in/trey-achterhoff/',
  "Yakira Cardoso": 'https://www.linkedin.com/in/yakira-cardoso-334047381/',
}

export const BOARD: Person[] = [
  { name: 'Connor Champion', role: 'President', org: 'ACU' },
  { name: 'Ben Peays', role: 'Chief Executive Officer', org: 'Convene' },
  { name: 'Pat Gelsinger', role: 'Former CEO', org: 'Intel' },
  { name: 'Michael Seifert', role: 'Founder & CEO', org: 'PublicSq.' },
  { name: 'Aimee Minnich', role: 'Co-Founder', org: 'Impact Foundation' },
  { name: 'Scott Beck', role: 'Founder & CEO', org: 'Gloo' },
  { name: 'Steve French', role: 'President & CEO', org: 'The Signatry' },
]

/** The studio team (the deck's team slide, without start dates or pay). */
export const STUDIO_TEAM: Person[] = [
  { name: 'Jake Oswald', role: 'Managing Partner' },
  { name: 'Lars Ostervold', role: 'Managing Partner' },
  { name: 'Marshall Cunningham', role: 'Head of Operations' },
  { name: 'Nate Steele', role: 'Head of Design' },
  { name: 'Adam Richardson', role: 'Head of Partnerships, High Schools' },
  { name: 'Taylore Hopkins', role: 'Head of Partnerships, Universities' },
  { name: 'Landen Enns', role: 'Head of Investor Relations' },
]

/** Student Fellows. */
export const FELLOWS: Person[] = [
  'Yakira Cardoso', 'Noah Nugent', 'Morgan Elder', 'Braden Peays', 'Michael Peays', 'Connor Dore',
  'Jonah Elliott', 'Maebry Magilkey', 'Merci Wymore', 'Cooper Rich', 'Jack Swanston', 'Mackenzie Kendall',
].map((name) => ({ name, role: 'Student Fellow' }))

/** Firm advisors: names only, alphabetical by last name. People shown elsewhere on the People page are left out. */
export const FIRM_ADVISORS: string[] = [
  'Corey Alderin', 'Chris Allen', 'Isaac Arnold', 'Kurian Babykutty', 'Tom Baldwin', 'Mike Barker', 'Marshall Bex', 'Renji Bijoy',
  'Steele Billings', 'Shannon Bland', 'Hank Bowen', 'Trey Bowles', 'Connor Carew', 'Jake Carlson', 'Stephen Carter', 'Joel Chakra',
  'Josh Chodniewicz', 'Brad Clark', 'Michael Clifford', 'Chris Coggin', 'John Coleman', 'Clay Davis', 'Alex Demczak', 'Grant Demeter',
  'Michael Denton', 'Duane Donner', 'Matt Doyle', 'Scott Elequin', 'Ben Elmore', 'Patrick Farrell', 'Andrew Feng', 'Justin Forman',
  'Luke Frazier', 'David Friedman', 'Morgan Gamble', 'Mart Green', 'Bobby Gruenewald', 'Brett Hagler', 'Matt Harrison', 'Daryl Heald',
  'Brad Hill', 'Kay Hiramine', 'Drew Hiss', 'Rob Hoskins', 'Matt Hostetler', 'Christy Johnson', 'Matt Johnson', 'Henry Kaestner',
  'Dane Kenney', 'John Kronlokken', 'Kyle Kutter', 'Alec Lewis', 'Ali Llewellyn', 'Brad Lomenick', 'Evan Loomis', 'Adora Lovestrand',
  'Tevin Lucas', 'Michael Lukaszewski', 'Gabe Lyons', 'Chase Maasdorp', 'Kevin Macki', 'Jason Malec', 'John Manning', 'Paul Martin',
  'Tommy Martin', 'Mark McClain', 'Mike Meiser', 'Tim Metzner', 'Preston Morter', 'Wade Myers', 'Kyle Negrete', 'Bogdan Negru', 'Rob Neville',
  'Steve Neylon', 'Joe Nicolette', 'William Norvell', 'Ben Nussbaum', 'Bryce Oldham', 'Melissa Peak', 'Hudson Phillips', 'Mark Phillips',
  'James Poulter', 'Tyler Prieb', 'Jason Rachels', 'Anthony Remensnyder', 'Sean Riley', 'Dana Roefer', 'Luke Roush', 'Vance Roush',
  'Tristan Schaeffer', 'Will Severns', 'Mike Sharrow', 'Zach Sicher', 'Nick Skytland', 'Brett Smith', 'Nick Spiller', 'Tim Tebow',
  'Debi Tengler', 'Eric Theisen', 'Ranjy Thomas', 'Zac Tinney', 'Clay Vaughan', 'Harrison Vinnett', 'Josh Wade', 'Michael Whittle',
  'Addison Williams', 'Drew Williams', 'Douglas Williamson', 'Brian Woods', 'Ryan Wuerch',
]

/** People advising on the corporation's legal and charitable structure. */
export const STRUCTURE_ADVISORS: Person[] = [
  { name: 'Aimee Minnich', role: 'Co-Founder', org: 'Impact Foundation' },
  { name: 'Steve French', role: 'President & CEO', org: 'The Signatry' },
  { name: 'John Wylie', role: 'Partner', org: 'Taft' },
  { name: 'Benjamin Jacob', role: 'Attorney', org: 'Fourscore Law' },
  { name: 'Justin Earley', role: 'Founder', org: 'Avodah Legal' },
  { name: 'Tony Wang', role: 'Managing Partner', org: 'Mission Law' },
  { name: 'Jeff Carver', role: 'President', org: 'NCF MN' },
  { name: 'Tim Popadic', role: 'Director', org: 'NCF FL' },
]

export const ADVISORS: Person[] = [
  { name: 'Marshall Cunningham', role: 'VP of People', org: 'Faith Driven Movements' },
  { name: 'Nate Steele', role: 'Creative Director', org: 'Area 15 Ventures' },
  { name: 'Ethan Woo', role: 'Applied AI Lead', org: 'Servant' },
  { name: 'Jake Jadlot', role: 'Former Senior Startup Coach', org: 'IDEA Center, Notre Dame' },
  { name: 'Mary Brownlee', role: 'Community Manager', org: 'Solving.com' },
  { name: 'Max Gangestad', role: 'COO & Co-Founder', org: 'Gross-Wen Technologies' },
  { name: 'Nick Daniel', role: 'Founder & Director', org: 'Exodus Creative Co' },
  { name: 'Trey Achterhoff', role: 'Senior R&D Engineer', org: 'Boston Scientific' },
  { name: 'Morgan Potts Gamble', role: 'Director', org: 'Faith Driven Entrepreneur' },
  { name: 'Anthony Ruffner', role: 'Founder & CEO', org: 'TURN' },
  { name: 'Hyzer Taylor', role: 'AI Growth Strategist', org: 'Servant' },
  { name: 'Alex Ammons', role: 'Director of Data & Analytics', org: 'Gloo' },
  { name: 'Trent Sikute', role: 'Director of Assessment', org: 'Austin Christian University' },
  { name: 'Elijah Bervik', role: 'Senior Investment Analyst', org: 'Federated Insurance' },
  { name: 'Travis Manderfield', role: 'Director of Sales', org: 'Safe Step' },
  { name: 'Tommy Denn', role: 'Director, Innovation & Technology', org: 'GLM' },
  { name: 'Mark Nelson', role: 'President', org: 'Paris Painting' },
  { name: 'Luke Mangan', role: 'Content Strategist', org: 'ShareYourStory' },
  { name: "Ryan O'Keefe", role: 'Account Executive', org: 'Serval' },
  { name: 'Stevie Fahle', role: 'Acquisitions Project Manager', org: 'LaunchPad Home Group' },
  { name: 'Sam LaCrosse', role: 'Account Executive, Data and AI', org: 'IBM' },
]

/** The founders' direct lines: only on the unlisted /partners brief. */
export const FOUNDERS = [
  { name: 'Jake Oswald', email: 'jake@austinchristianu.org', tel: '+16127035157', telText: '612-703-5157', li: 'https://www.linkedin.com/in/jake-oswald/' },
  { name: 'Lars Ostervold', email: 'lars@austinchristianu.org', tel: '+19188453010', telText: '918-845-3010', li: 'https://www.linkedin.com/in/larsostervold/' },
]
export const BOOK_URL = 'https://cortex.austinchristianu.org/book/jake/lars'

/* ─── The idea ──────────────────────────────────────────────────────────── */

export const NEEDS: { who: string; what: string }[] = [
  { who: 'Students', what: 'A world-class portfolio and network' },
  { who: 'Founders', what: 'Cutting-edge help, products and R&D' },
  { who: 'Employers', what: 'Godly young talent with real-world experience' },
  { who: 'Investors', what: 'Early-stage, disruptive deal flow' },
  { who: 'Acquirers', what: 'Proven businesses to buy and scale' },
]

export const MODEL: { own: string; pct: number; t: string; d: string }[] = [
  { own: 'No ownership', pct: 0, t: 'Free projects for founders', d: 'No equity, no IP, no cash. Students get college credit.' },
  { own: 'Partial ownership', pct: 50, t: 'Joint ventures', d: 'We build a company together with a founder and share ownership.' },
  { own: 'Full ownership', pct: 100, t: 'Studio companies', d: 'We identify an opportunity and build it ourselves.' },
]
export const FREEMIUM = 'The “freemium” offer drives network growth and deal flow for the ventures we own.'

/** The same three ways to build, told to founders and students (home page). */
export const HOME_MODEL: typeof MODEL = [
  { own: 'No ownership', pct: 0, t: 'Free projects for founders', d: 'Bring us your idea. A student team helps you build it at zero cost, and you keep 100% of the equity and IP.' },
  { own: 'Partial ownership', pct: 50, t: 'Joint ventures', d: 'When an idea is ready to become a company, we can build it with you and share ownership.' },
  { own: 'Full ownership', pct: 100, t: 'Studio companies', d: 'We spot an opportunity and build the company ourselves, with our strongest students on the team.' },
]
export const HOME_MODEL_NOTE = 'What’s in it for us? Students build skills, develop character and earn college credit working on real businesses.'

/* ─── Students ──────────────────────────────────────────────────────────── */

/** The pathway, ground floor first. */
export const STEPS: { t: string; d: string }[] = [
  { t: 'Nominated', d: 'Nominations made by teachers, principals, professors and deans.' },
  { t: 'Reviewed', d: 'Nominations reviewed and filtered by AI.' },
  { t: 'Interviewed', d: 'Strong applicants complete an async interview.' },
  { t: 'Builder Scholar', d: 'Elite high school and college students from across the country.' },
  { t: 'Team leader', d: 'On-campus ACU students only, immersed in the culture.' },
  { t: 'Fellow', d: "Recent graduates who stay on ACU's campus to build studio companies." },
]

/** The pathway on the home page: open to students anywhere, at every level. */
export const HOME_STEPS: { t: string; d: string }[] = [
  { t: 'Nominated', d: 'Nominations made by teachers, principals, professors and deans.' },
  { t: 'Reviewed', d: 'Every nomination is reviewed and scored for potential.' },
  { t: 'Interviewed', d: 'Strong applicants complete a short async interview.' },
  { t: 'Builder Scholar', d: 'Elite high school and college students from across the country.' },
  { t: 'Team leader', d: 'Proven builders who lead a project team alongside its founder.' },
  { t: 'Fellow', d: 'Recent graduates who build studio companies full time.' },
]

/** Student spotlight: one real story, start to finish. */
export const STORY: { t: string; d: string }[] = [
  { t: 'Nominated', d: 'Connor Dore is nominated as a Builder Scholar at Jupiter Christian High School in Florida.' },
  { t: 'Builder Scholar', d: 'Connor is selected and begins working on elite Build Ventures projects.' },
  { t: 'Gloo Hackathon', d: "A standout, he's invited to join the Unify Hackathon team, which wins the Agentic Track for $20k." },
  { t: 'Paired with a founder', d: "Connor builds HALLEE, an agentic AI interface that revolutionizes a venture-backed startup, CARE." },
  { t: 'On stage', d: 'The CARE founder, Tevin Lucas, brings Connor on stage to help give a product launch keynote.' },
  { t: 'Equity', d: 'Tevin surprises Connor with 100k shares in his startup and a full-time offer as Head of AI.' },
]
export const STORY_PHOTOS: { src: string; alt: string; pos?: string }[] = [
  { src: '/images/build-ventures/spotlight/connor-6.jpg', alt: 'The Build team at the Gloo AI Hackathon' },
  { src: '/images/build-ventures/spotlight/connor-1.jpg', alt: 'Building at the hackathon', pos: '40% 40%' },
  { src: '/images/build-ventures/spotlight/connor-2.jpg', alt: 'The team huddles before the Gloo AI Hackathon' },
  { src: '/images/build-ventures/spotlight/connor-4.jpg', alt: 'The team at work around a table' },
  { src: '/images/build-ventures/spotlight/connor-3.jpg', alt: 'Working late at the hackathon' },
]

/* ─── Portfolio ─────────────────────────────────────────────────────────── */

export type Venture = { name: string; label: string; href?: string; image?: string; pos?: string; logo?: string; gallery?: string[] }

const LOGO: Record<string, string> = {
  YouVersion: 'youversion', 'Lifetime Fitness': 'lifetime', 'Regent Bank': 'regent-bank', Burlebo: 'burlebo', Overflow: 'overflow',
  'The Care App': 'care-app', HeavyTech: 'heavytech', Tektones: 'tektones', 'Athletes Ocean': 'athletes-ocean', 'launch.kids': 'launch-kids',
  Unify: 'unify', 'Waterside by Ulteum': 'waterside', Evergreen: 'evergreen', Baxo: 'baxo', TourCaddy: 'tourcaddy',
  'Today Matters': 'today-matters', PermCap: 'permcap', Turn: 'turn', ShareYourStory: 'shareyourstory', Minneoats: 'minneoats',
  "Sovereign's Capital": 'sovereigns-capital', 'Eagle Venture Fund': 'eagle-venture-fund', Praxis: 'praxis',
  'Faith Driven Entrepreneur': 'faith-driven-entrepreneur', "Solving the World's Greatest Problems": 'solving', 'Wave Ventures': 'wave-ventures',
  'Mission 3A': 'mission-3a', 'Waterstone Impact Fund': 'waterstone', '11 Tribes': '11-tribes', 'Keystone Capital': 'keystone',
  'Missional Labs': 'missional-labs', Convene: 'convene', C12: 'c12', 'Christian Economic Forum': 'cef', "The Lion's Den": 'lions-den',
  'Stackhouse Ventures': 'stackhouse', 'Our Appologies': 'our-appologies', 'Startup Garage': 'startup-garage', Fireroad: 'fireroad',
  Commissioned: 'commissioned',
}
const logo = (name: string) => (LOGO[name] ? `/images/build-ventures/logos/${LOGO[name]}.png` : undefined)

const PORTFOLIO_NAMES = [
  'Lifetime Fitness', 'Burlebo', 'Overflow', 'YouVersion', 'Regent Bank', 'The Care App', 'HeavyTech', 'Tektones', 'Athletes Ocean',
  'launch.kids', 'Unify', 'Waterside by Ulteum', 'Evergreen', 'Baxo', 'TourCaddy', 'Today Matters', 'PermCap', 'Turn', 'ShareYourStory', 'Minneoats',
]
const EXTRA: OrgCard[] = [{ name: 'Unify', image: '/images/build-ventures/unify.jpg', objectPosition: 'center 40%' }]
const LABEL: Record<string, string> = { 'launch.kids': 'Launch', 'Waterside by Ulteum': 'Waterside', 'The Care App': 'CARE' }

/** More pictures from a project, for the home page's hover preview. */
const W = (dir: string, files: string[]) => files.map((f) => `/images/build-ventures/work/${dir}/${f}.jpg`)
const GALLERY: Record<string, string[]> = {
  'Lifetime Fitness': W('lifetime-fitness', ['leap', 'court', 'coach', 'pool', 'spa', 'pilates']),
  'The Care App': W('the-care-app', ['screens', 'run', 'journal', 'living-room', 'phone', 'community']),
  HeavyTech: W('heavytech', ['expo', 'ctl-access', 'shop', 'powertrain', 'arlo', 'drivetrain']),
  'Athletes Ocean': W('athletes-ocean', ['finals', 'takedown', 'scramble']),
  Unify: W('unify', ['lake', 'meadow']),
  'Waterside by Ulteum': W('waterside-by-ulteum', ['aerial', 'dock', 'kitchen', 'boat', 'courts', 'exterior']),
  // From each company's own site (Dec 2026), for the home page's hover preview.
  Overflow: ['overflow-1', 'overflow-2', 'overflow-3'].map((f) => `/images/build-ventures/wall/${f}.jpg`),
  ShareYourStory: ['shareyourstory-1', 'shareyourstory-2'].map((f) => `/images/build-ventures/wall/${f}.jpg`),
  PermCap: ['permcap-1'].map((f) => `/images/build-ventures/wall/${f}.jpg`),
  Turn: ['turn-1'].map((f) => `/images/build-ventures/wall/${f}.jpg`),
}

export const PORTFOLIO: Venture[] = PORTFOLIO_NAMES.map((n) => {
  const c = [...VENTURE_CARDS, ...EXTRA].find((x) => x.name === n) ?? { name: n }
  return { name: n, label: LABEL[n] ?? n, href: c.href, image: c.image, pos: c.objectPosition, logo: logo(n), gallery: GALLERY[n] }
})

/** Readout slugs whose portfolio entry has a different name. */
const PORTFOLIO_NAME: Record<string, string> = { 'lifetime-fitness': 'Lifetime Fitness', 'launch-kids': 'launch.kids' }
const VF = (f: string) => `/images/build-ventures/work/venture-forge/${f}.jpg`
const EXTRA_GALLERY: Record<string, string[]> = { 'venture-forge': [VF('sparks'), VF('floor'), VF('skyline')] }
/** More product photographs, added after a team's own. */
const MORE = (f: string) => `/images/build-ventures/work/more/${f}.jpg`
const WALLPIC = (name: string) => `/images/build-ventures/wall/${name}.jpg`
const MORE_PHOTOS: Record<string, string[]> = {
  // Taken from each team's own website (Dec 2026).
  'adoption-is-an-option': [WALLPIC('adoption-is-an-option-1'), WALLPIC('adoption-is-an-option-2'), WALLPIC('adoption-is-an-option-3')],
  burlebo: [WALLPIC('burlebo-1'), WALLPIC('burlebo-2'), WALLPIC('burlebo-3')],
  minneoats: [WALLPIC('minneoats-1'), WALLPIC('minneoats-2'), WALLPIC('minneoats-3')],
  'launch-kids': [WALLPIC('launch-1'), WALLPIC('launch-2'), WALLPIC('launch-3')],
  evergreen: [WALLPIC('evergreen-1'), WALLPIC('evergreen-2')],
  youversion: [WALLPIC('youversion-1'), WALLPIC('youversion-2'), WALLPIC('youversion-3')],
  velora: [WALLPIC('velora-1'), WALLPIC('velora-2'), WALLPIC('velora-3')],
  stratofied: [WALLPIC('stratofied-1'), WALLPIC('stratofied-2'), WALLPIC('stratofied-3')],
  heyzoe: [WALLPIC('heyzoe-1'), WALLPIC('heyzoe-2'), WALLPIC('heyzoe-3')],
  array: [WALLPIC('array-1'), WALLPIC('array-2'), WALLPIC('array-3'), WALLPIC('array-4')],
  'bible-memory-project': [WALLPIC('bible-memory-project-1'), WALLPIC('bible-memory-project-2'), WALLPIC('bible-memory-project-3'), WALLPIC('bible-memory-project-4')],
  'square-cow': [WALLPIC('square-cow-1'), WALLPIC('square-cow-2'), WALLPIC('square-cow-3'), WALLPIC('square-cow-4')],
  nidus: [WALLPIC('nidus-1'), WALLPIC('nidus-2'), WALLPIC('nidus-3')],
  tourcaddy: [MORE('tourcaddy-course'), WALLPIC('tourcaddy-1'), WALLPIC('tourcaddy-2')],
  tektones: [MORE('tektones-box'), WALLPIC('tektones-1'), WALLPIC('tektones-2')],
  baxo: [MORE('baxo-desk'), WALLPIC('baxo-1'), WALLPIC('baxo-2')],
  'regent-bank': [MORE('regent-bank-building'), WALLPIC('regent-bank-1'), WALLPIC('regent-bank-2')],
}

/**
 * The home page wall: the teams in the readouts' rotating "Other projects"
 * card, in that order, shown only through photographs of the product. Website
 * and app captures are never used; a team with no photographs yet stays off
 * the wall until it has some (see WALL_NEEDS_PHOTOS).
 */
const isPhoto = (src?: string): src is string => !!src && !src.includes('/readouts/')
const WALL_ALL: Venture[] = Object.values(FEATURED).map((f) => {
  const p = PORTFOLIO.find((v) => v.name === (PORTFOLIO_NAME[f.slug] ?? f.name))
  const extra = EXTRA_GALLERY[f.slug]
  const photos = [...(extra ?? [p?.image]), ...(extra ? [] : p?.gallery ?? []), ...(MORE_PHOTOS[f.slug] ?? [])].filter(isPhoto)
  return { name: f.name, label: f.name, href: f.links[0]?.url ?? p?.href, image: photos[0], pos: p?.image === photos[0] ? p?.pos : undefined, gallery: photos.slice(1) }
})
/** Portfolio companies that aren't in the readouts' project list but belong on the wall too. */
const WALL_PORTFOLIO = ['Overflow', 'The Care App', 'Waterside by Ulteum', 'PermCap', 'Turn', 'ShareYourStory']
const WALL_FROM_PORTFOLIO: Venture[] = WALL_PORTFOLIO.map((n) => PORTFOLIO.find((v) => v.name === n))
  .filter((v): v is Venture => !!v)
  .map((v) => {
    const photos = [v.image, ...(v.gallery ?? [])].filter(isPhoto)
    return { ...v, image: photos[0], gallery: photos.slice(1) }
  })
/** Studio projects added to the wall directly, with photos from each company's own site (Dec 2026). */
const WP = (n: string, k: number) => Array.from({ length: k }, (_, i) => WALLPIC(`${n}-${i + 1}`))
const WALL_EXTRA: Venture[] = [
  { name: 'Noble Joe Coffee', href: 'https://www.noblejoe.com', photos: WP('noble-joe', 3) },
  { name: 'Fundify', href: 'https://www.fundify.com', photos: WP('fundify', 3) },
  { name: 'Gloo', href: 'https://gloo.com', photos: ['/images/build-ventures/spotlight/connor-6.jpg', ...WP('gloo', 2)] },
  { name: 'Importal', href: 'https://importal.ai', photos: WP('importal', 3) },
  { name: 'Poetic', href: 'https://poetic.com', photos: WP('poetic', 3) },
  // Museum of the Bible took vDNA's place on the wall (Dec 2026): same slot, so it lands on the same card.
  { name: 'Museum of the Bible', href: 'https://www.museumofthebible.org', photos: WP('museum-of-the-bible', 1) },
  { name: 'The Golf House', href: 'https://www.thegolfhousetx.com', photos: WP('golf-house', 3) },
  { name: 'Crowdi', href: '/portfolio', photos: WP('crowdi', 3) },
  { name: 'Redlin', href: '/portfolio', photos: WP('redline', 3) },
].map(({ name, href, photos }) => ({ name, label: name, href, image: photos[0], gallery: photos.slice(1) }))
/** Projects Jake took off the wall. */
const WALL_HIDDEN = new Set(['PermCap', 'Turn', 'Venture Forge'])
export const WALL: Venture[] = [...WALL_ALL, ...WALL_FROM_PORTFOLIO, ...WALL_EXTRA].filter((v) => v.image && !WALL_HIDDEN.has(v.name))
/** Teams in the Other Projects card that still need product photographs before they can join the wall. */
export const WALL_NEEDS_PHOTOS = WALL_ALL.filter((v) => !v.image).map((v) => v.name)

const ECOSYSTEM_ORDER = [
  "Sovereign's Capital", 'Praxis', 'Faith Driven Entrepreneur', "Solving the World's Greatest Problems", 'Fireroad', 'Wave Ventures',
  'Mission 3A', '11 Tribes', 'Keystone Capital', 'Waterstone Impact Fund', 'Missional Labs', 'Convene', 'C12',
  'Stackhouse Ventures', "The Lion's Den", 'Christian Economic Forum', 'Our Appologies', 'Startup Garage', 'Commissioned',
  'Whop', 'Verso Jobs',
]
/** Shorter names for the home page list. */
const ECOSYSTEM_LABELS: Record<string, string> = { "Solving the World's Greatest Problems": 'Solving.com', 'Faith Driven Entrepreneur': 'FDE' }
const ECOSYSTEM_IMAGES: Record<string, string> = { Convene: '/images/build-ventures/convene.jpg', Fireroad: '/images/build-ventures/fireroad.jpg' }
/** Partners that aren't on the startups-deck wall. */
const ECOSYSTEM_EXTRA: OrgCard[] = [
  { name: 'Whop', href: 'https://edu.whop.com', image: '/images/build-ventures/whop.jpg', objectPosition: 'center 55%' },
  { name: 'Verso Jobs', href: 'https://www.versojobs.com', image: '/images/build-ventures/verso-jobs.jpg', objectPosition: 'center 40%' },
]
const ECOSYSTEM_CARDS = [...((STARTUPS_DECK.find((s) => s.slug === 'networking') as { cards: OrgCard[] } | undefined)?.cards ?? []), ...ECOSYSTEM_EXTRA]
export const ECOSYSTEM: Venture[] = ECOSYSTEM_ORDER.map((n) => {
  const c = ECOSYSTEM_CARDS.find((x) => x.name === n) ?? { name: n }
  const label = ECOSYSTEM_LABELS[n] ?? n
  return { name: label, label, href: c.href, image: ECOSYSTEM_IMAGES[n] ?? c.image, pos: c.objectPosition, logo: logo(n) }
})

/* ─── Reach ─────────────────────────────────────────────────────────────── */

export const CAMPUSES: { name: string; key: string; aspect: number }[] = [
  { name: 'Wheaton', key: 'wheaton', aspect: 3.72 },
  { name: 'GCU', key: 'gcu', aspect: 5 },
  { name: 'Liberty', key: 'liberty', aspect: 1.16 },
  { name: 'IWU', key: 'iwu', aspect: 2.12 },
  { name: 'Pepperdine', key: 'pepperdine', aspect: 3.95 },
  { name: 'Biola', key: 'biola', aspect: 3.65 },
  { name: 'Abilene Christian', key: 'abilene', aspect: 2.25 },
  { name: 'Taylor', key: 'taylor', aspect: 3.42 },
  { name: 'Grove City', key: 'grovecity', aspect: 3.62 },
  { name: 'Bethel', key: 'bethel', aspect: 3.62 },
  { name: 'Cedarville', key: 'cedarville', aspect: 4.92 },
  { name: 'Southeastern', key: 'southeastern', aspect: 5.2 },
]

export const GATEKEEPERS: { name: string; href: string; reach: string; desc: string; people: { name: string; org: string }[] }[] = [
  { name: 'ACSI', href: 'https://www.acsi.org', reach: '2,200+ high schools', desc: 'The largest association of Christian schools, and home of the ACSI Venture student program.', people: [{ name: 'Tammie Mihet', org: 'ACSI' }] },
  { name: 'Classic Learning Test', href: 'https://www.cltexam.com', reach: '360+ universities', desc: 'The college entrance exam built for classical and Christian schools, accepted nationwide.', people: [{ name: 'Taylore Hopkins', org: 'Classic Learning Test' }] },
  { name: 'Schools United', href: 'https://schoolsunited.org', reach: '200+ high schools', desc: 'The largest peer network for Christian school educators, allied with ACSI.', people: [{ name: 'Kevin Macki', org: 'Calvary Christian Academy' }] },
  { name: 'CCCU', href: 'https://www.cccu.org', reach: '180+ universities', desc: 'The Council for Christian Colleges & Universities, the hub of Christian higher ed.', people: [{ name: 'Dr. Jeff Clawson', org: 'CCCU' }] },
  { name: 'CESA', href: 'https://cesaschools.org', reach: '70+ high schools', desc: 'High-performing Christian schools that hold one another to shared standards.', people: [{ name: 'Dr. Katie Wiens', org: 'CESA' }] },
  { name: 'SeedTree', href: 'https://seedtreegroup.com', reach: '50+ high schools', desc: 'A K-12 school entrepreneurship network already sharing Build with its schools.', people: [{ name: 'Stephen Carter', org: 'SeedTree' }] },
  { name: 'Living and Learning', href: 'https://landli.org', reach: '50+ universities', desc: 'Christian study abroad in Quito, Seville, London and Rome, and our partner for summers abroad.', people: [{ name: 'Greg Belgum', org: 'Living and Learning International' }] },
  { name: 'High School Hustle', href: 'https://highschoolhustle.org', reach: '25+ high schools', desc: 'Mentors high school students as they start and grow their own businesses each summer.', people: [{ name: 'Hunter Beale', org: 'High School Hustle' }] },
]

export const PLACES: { key: string; city: string; country: string; note?: string }[] = [
  { key: 'Quito', city: 'Quito', country: 'Ecuador', note: 'First pilot, summer 2027' },
  { key: 'Seville', city: 'Seville', country: 'Spain' },
  { key: 'London', city: 'London', country: 'England' },
  { key: 'Rome', city: 'Rome', country: 'Italy' },
]
export const ABROAD_NOTES = [
  'Living and Learning International already runs Christian study abroad in all four cities: housing, staff, programs and safety are in place. They are prepared to host a pilot with us of around 10 students in summer 2027.',
  'Christian colleges already send students with them, including Liberty, Azusa Pacific, Concordia University Irvine, George Fox, Messiah, Missouri Baptist and Seattle Pacific.',
]

/** Summers abroad, told to students and parents (home page). */
export const HOME_ABROAD_NOTES = [
  'Spend a summer building real companies abroad alongside other Christian builders. Housing, staff, programming and safety are all handled so you can focus on building and exploring.',
]

/* ─── Structure (investor brief only) ───────────────────────────────────── */

export const STRUCTURE_POINTS: { t: string; d: string }[] = [
  { t: 'Partners', d: 'Other universities and elite high schools will likely partner with a venture studio more readily than with an unaccredited, competing university.' },
  { t: 'Commercialization', d: 'Give ACU a clean way to commercialize the ideas and opportunities coming out of its network.' },
  { t: 'Protection', d: 'Holding equity and running companies in a separate entity keeps lawsuits, UBIT and threats to its tax-exempt status away from ACU.' },
]

/**
 * Restyled advisor headshots (muted trees, matched framing), saved beside the
 * originals as -v2. Used on the "2" pages through People's `photos` prop; the
 * live pages keep the originals.
 */
export const ADVISOR_PHOTOS_V2: Record<string, string> = Object.fromEntries(
  ['Nate Steele', 'Ethan Woo', 'Marshall Cunningham', 'Mary Brownlee', 'Max Gangestad', 'Trey Achterhoff'].map((n) => [
    n,
    `/images/build-ventures/people/${n.toLowerCase().replace(/[^a-z]+/g, '-')}-v2.jpg`,
  ]),
)

/**
 * Connor Dore's story film for the home page spotlight, streamed as HLS
 * (1080p/720p/480p, 4-second fMP4 chunks) from public/videos, so Vercel's CDN
 * serves it. A new cut goes in a new folder (-v2 …) so cached chunks never mix.
 */
export const CONNOR_VIDEO = {
  src: '/videos/connor-dore-v1/master.m3u8',
  poster: '/images/build-ventures/spotlight/connor-video-poster-2.jpg',
  title: 'Connor Dore: from nominee to Builder Scholar',
}
