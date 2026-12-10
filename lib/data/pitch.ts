/**
 * The 2027 National High School Pitch Competition, as told on build-ventures.com.
 *
 * Adapted from the competition's home on the ACU site (lib/data/pitch-2027.ts
 * in acu-website), where registration, uploads and the How to Win guide still
 * live. When a date, rule or prize changes there, change it here too.
 */
import type { Person } from './build'

export const ACU_PITCH = 'https://www.austinchristianuniversity.org/pitch'
export const REGISTER_URL = `${ACU_PITCH}#register`
export const HOW_TO_WIN_URL = `${ACU_PITCH}#howtowin`
export const UPLOAD_URL = `${ACU_PITCH}/upload`
export const GLOO_HACKATHON_URL = 'https://gloo.com/ai/hackathon'

export const STATS = [
  { big: '$25K', t: 'In awards to schools' },
  { big: '10', t: 'Schools win $2,500 each' },
  { big: '2:00', t: 'One pitch video per team' },
  { big: '1', t: 'Round, judged in April' },
]

export const PRIZES = [
  {
    big: 'Top 10',
    t: '$2,500 to each school',
    d: '$25,000 split across ten schools, paid to the school. Fund the startup, the school’s entrepreneurship program, share it with the team, or (our suggestion) send the team to the Gloo Hackathon this October.',
  },
  {
    big: 'Top 3',
    t: 'Builder Scholars seats',
    d: 'Every student on the three highest-scoring teams is invited into Builder Scholars. Only 100 juniors and seniors are selected nationwide each spring, usually after nomination and interviews. Top 3 students skip the line.',
  },
  {
    big: '#1',
    t: 'Join BUILD Ventures',
    d: 'The winning team joins this year’s studio cohort. Our team helps them refine, build and distribute their product and introduces them to investors and mentors. Free: no fees, no equity, no IP.',
  },
]

export const STEPS = [
  { t: 'Register', d: 'A teacher, coach or administrator registers the school by Sun, Apr 18. Build teams of 1–8 juniors and seniors (we recommend 2–4). Enter as many teams as you like.' },
  { t: 'Workshop', d: 'A free, live online Pitch Workshop on Tue, Apr 6 with founders and investors from our network: how to tell your idea’s story in two minutes.' },
  { t: 'Submit', d: 'Pitch the customer, problem, solution, plan and revenue in two minutes or less. Your school representative uploads it, with the roster, between Apr 1 and Apr 18.' },
  { t: 'Win', d: 'Ten schools win $2,500 each, students on the top three teams become Builder Scholars, and the #1 team joins BUILD Ventures.' },
]

export const TIMELINE = [
  { milestone: 'School registration opens', date: 'Mon, Dec 7, 2026', time: '12:00pm CT' },
  { milestone: 'Video submissions open', date: 'Thu, Apr 1, 2027', time: '12:00pm CT' },
  { milestone: 'Pitch Workshop (live, online, optional)', date: 'Tue, Apr 6, 2027', time: '7:00pm CT' },
  { milestone: 'Pitch videos due', date: 'Sun, Apr 18, 2027', time: '11:59pm CT' },
  { milestone: 'Winners announced', date: 'Thu, Apr 29, 2027', time: '12:00pm CT' },
  { milestone: 'Gloo Hackathon + after party, Boulder, CO', date: 'October 2027', time: 'Dates TBA' },
]

export const RULES: { title: string; items: (string | { lead: string; sub: string[] })[] }[] = [
  {
    title: 'Who can compete',
    items: [
      'Teams compete on behalf of a Christian high school in the United States. Christian homeschool communities and co-ops count as schools.',
      'Each team has 1–8 students, all juniors or seniors (grades 11–12). We recommend 2–4.',
      'A school can enter as many teams as it likes. Each student can be on one team only.',
      'An adult at the school (a teacher, coach, counselor or administrator) registers the school once and is our contact for all of its teams. Award checks are paid to the school.',
      'Each school can win one Top 10 award. If two teams from the same school place in the top 10, the higher-scoring team takes the spot and the next school moves up.',
    ],
  },
  {
    title: 'Registration',
    items: [
      'The school representative registers the school with their name, title, work email, phone, and the school’s name and website. Registration stays open until the video deadline, so a school can register and submit on the same day.',
      'Teams are named, with each student’s name and grade, when their video is uploaded. Rosters can change until then.',
      'Each video must be submitted by the same representative, from the same work email and with the same school website used at registration, so we can match it to the school.',
    ],
  },
  {
    title: 'Pitch video',
    items: [
      'Each team submits one video, 2 minutes or shorter. Judges stop watching at 2:00.',
      'Students present the pitch. Adults can coach, but the idea, the script and the presenting are the team’s own work.',
      'Every student on the roster should appear on camera or be credited in the video.',
      'Slides, demos and B-roll are welcome. Shoot it on a phone if you like: we judge the idea and the pitch, not the production budget.',
      {
        lead: 'The video must cover these five things:',
        sub: [
          'Customer: who your idea serves. Be specific.',
          'Problem: the acute problem they face. Make it tangible.',
          'Solution: what you are building, what it is called, and why it is the right answer.',
          'Plan: how you will build, launch and grow it. Keep it practical.',
          'Revenue: how it makes money, with a realistic first-year forecast.',
        ],
      },
      'The school representative uploads the video (MP4 or MOV, up to 2 GB) before the deadline, with the team roster, the venture’s name, a one-sentence summary and any prototype link.',
    ],
  },
  {
    title: 'Fine print',
    items: [
      'Submissions that miss a deadline or break a rule are disqualified.',
      'By entering, schools allow ACU and its partners to feature submitted videos on their websites and social media.',
      'ACU’s decisions on eligibility, judging and awards are final.',
    ],
  },
]

/** Six criteria, 0–10 each; a team's score is the average across judges. */
export const RUBRIC: { name: string; sub: string; s0: string; s5: string; s10: string }[] = [
  { name: 'Overall pitch', sub: 'Clarity & persuasiveness', s0: 'Unclear & unconvincing', s5: 'Somewhat clear', s10: 'Very clear & compelling' },
  { name: 'Problem', sub: 'Significance & acuity', s0: 'Nonexistent', s5: 'Trivial or general', s10: 'Acute and significant' },
  { name: 'Solution', sub: 'Novelty & effectiveness', s0: 'Nonexistent', s5: 'Functional but unoriginal', s10: 'Effective and novel' },
  { name: 'Plan', sub: 'Clarity & achievability', s0: 'Nonexistent', s5: 'Somewhat clear & achievable', s10: 'Clear & achievable' },
  { name: 'Potential', sub: 'Profitability & scalability', s0: 'No commercial potential', s5: 'Somewhat profitable & scalable', s10: 'Highly profitable & scalable' },
  { name: 'Progress', sub: 'Research, prototypes & revenue', s0: 'None made', s5: 'Solution mocked up', s10: 'MVP launched' },
]

export const RUBRIC_NOTES = [
  'A panel of founders, investors and educators from our partner network scores every video against the rubric.',
  'Ties are broken by the Problem score, then the Solution score.',
]

export const JUDGES: Person[] = [
  { name: 'Dana Roefer', role: 'Vice President, FDE for Teens', org: 'Faith Driven Entrepreneur' },
  { name: 'Hank Bowen', role: 'VP of Investor Relations', org: "Sovereign's Capital" },
  { name: 'Landen Enns', role: 'Fund Manager', org: 'Solving.com' },
  { name: 'Tevin Lucas', role: 'Founder', org: 'CARE' },
  { name: 'Heather Trumpfheller', role: 'Chief Growth Officer', org: 'Switchboard' },
]

const S3 = 'https://acu-site-assets.s3.us-east-1.amazonaws.com/2026+Pitch+Competition+Winners'

/** Last year's seven pitch winners plus the school with the deepest bench. */
export const WINNERS_2026: { name: string; award: string; d: string; video?: string; href?: string }[] = [
  { name: 'Dermi', award: 'Most Impactful · $10,000', d: 'The grand prize: the greatest potential to solve a real-world problem at scale, in a novel way.', video: `${S3}/Dermi+-+ACU+Pitch+Round+2+(3).mp4` },
  { name: 'BioCurcuit', award: 'Best Tech · $5,000', d: 'The most innovative technical solution.', video: `${S3}/BioCurcuitFinal.mp4` },
  { name: 'SafeLock', award: 'Best Pitch · $5,000', d: 'The most clearly and persuasively presented pitch.', video: `${S3}/SafeLock+ACU+Pitch+Submission+Video+(1).mov` },
  { name: 'CallSheet', award: 'Honorable Mention', d: 'Pitched by Jonah Elliott and Evan Pursley.', video: `${S3}/Callsheet+-+Jonah+Elliott+and+Evan+Pursley+(1).mp4` },
  { name: 'Leo AI', award: 'Honorable Mention', d: 'An Honorable Mention in 2026.', video: `${S3}/Leo+Pitch+Deck+(1).mp4` },
  { name: 'Milestone', award: 'Honorable Mention', d: 'An Honorable Mention in 2026.', video: `${S3}/Milestone_FINAL+(2).mp4` },
  { name: 'Driver Trainer', award: 'Honorable Mention', d: 'An Honorable Mention in 2026.', video: `${S3}/Driver+Trainer+pro+Pitch+(4)+(1).mp4` },
  {
    name: 'Jupiter Christian',
    award: 'Deepest Bench · $500',
    d: 'More students competed from Jupiter Christian School in Florida than from any other school. One of them, Connor Dore, went on to the Gloo Hackathon and to build HALLEE for the CARE app.',
    href: 'https://www.jupiterchristian.org/',
  },
]

const BS = '/images/builder-scholars/partners'
const yt = (id: string) => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`

/** Competition partners: three flagships first, then the wider network. */
export const PARTNERS: { name: string; href: string; image?: string; pos?: string }[] = [
  { name: 'ACSI', href: 'https://www.acsi.org' },
  { name: 'SeedTree Group', href: 'https://www.seedtreegroup.com/', image: `${BS}/seedtree-hero.jpg`, pos: 'center 18%' },
  { name: 'Faith Driven Entrepreneur', href: 'https://faithdrivenentrepreneurforteens.org/', image: `${BS}/faith-driven-entrepreneur-hero.jpg`, pos: 'center 30%' },
  { name: "Solving the World's Greatest Problems", href: 'https://solvingtheworldsgreatestproblems.org/', image: `${BS}/swgp-hero.jpg`, pos: 'center 42%' },
  { name: 'Gloo', href: GLOO_HACKATHON_URL, image: '/images/pitch/gloo.png' },
  { name: "Sovereign's Capital", href: 'https://sovereignscapital.com', image: `${BS}/sovereigns-capital-2.png` },
  { name: 'Fireroad', href: 'https://www.fireroad.io', image: '/images/build-ventures/fireroad.jpg', pos: 'center 65%' },
  { name: 'Keystone Investing', href: 'https://keystone-investing.com', image: `${BS}/keystone-2.webp`, pos: 'center 30%' },
  { name: 'Eagle Venture Fund', href: 'https://www.eagleventurefund.com', image: `${BS}/eagle-venture-fund.jpg`, pos: 'center 25%' },
  { name: 'Stackhouse Ventures', href: 'https://stackhouseventures.com/', image: `${BS}/stackhouse-hero.jpg` },
  { name: 'Praxis', href: 'https://www.praxis.co/', image: `${BS}/praxis-2.png`, pos: 'center 62%' },
  { name: "The Lion's Den", href: 'https://www.thelionsden.us', image: `${BS}/lions-den-hero.jpg` },
  { name: 'Convene', href: 'https://convenenow.com', image: '/images/build-ventures/convene.jpg', pos: 'center 65%' },
  { name: 'C12', href: 'https://www.joinc12.com', image: `${BS}/c12-2.jpg`, pos: 'center 38%' },
  { name: 'Builders + Backers', href: 'https://www.buildersandbackers.com/', image: `${BS}/builders-backers-hero.png`, pos: 'center 28%' },
  { name: 'Missional Labs', href: 'https://missionallabs.co/', image: `${BS}/missional-labs-2.webp` },
  { name: 'Classic Learning Test', href: 'https://www.cltexam.com/', image: yt('XO8T6jqtzMM') },
  { name: 'Classical Conversations', href: 'https://classicalconversations.com/', image: yt('KPanAhy95Js') },
]
