/**
 * The home page's "Who it's for" rows: what each kind of person gets, and the
 * fuller story that opens when a row is clicked. The founder and student copy
 * comes from the ACU /startups deck (the-offer, learning-by-doing slides),
 * retold for BUILD Ventures.
 */

export type Persona = {
  who: string
  what: string
  /** The opened row: a headline, a paragraph, a short list, maybe a quote, and one button. */
  title: string
  body: string
  listLabel?: string
  list?: { t: string; d: string }[]
  quote?: { text: string; name: string; role: string; photo?: string }
  cta: { label: string; href: string }
}

export const PERSONAS: Persona[] = [
  {
    who: 'Students',
    what: 'A world-class portfolio and network',
    title: 'Less time in lectures. More time in the field.',
    body: 'Students learn the way founders do: by getting their hands dirty. Real projects, real mentors, and the freedom to launch something of their own, for college credit.',
    listLabel: 'What students get',
    list: [
      { t: 'Elite portfolio', d: 'Real projects, real companies, real results. A portfolio that sets students apart before their careers even begin.' },
      { t: 'Powerful network', d: 'Direct access to founders, investors and mentors: the kind of relationships that open doors for decades.' },
      { t: 'Deep community', d: 'Build cool things alongside peers and mentors who share your worldview, and your drive to turn ideas into real companies.' },
      { t: 'Fun curriculum', d: 'No more boring lectures, busywork or cram-and-forget exams. Learn by doing, the way school was always supposed to be.' },
    ],
    cta: { label: 'Nominate a student', href: '/builder-scholars#nominate' },
  },
  {
    who: 'Founders',
    what: 'Cutting-edge help, products and R&D',
    title: 'Bring your idea to life at zero cost.',
    body: 'What business idea would you launch if you had the time? Partner with BUILD Ventures to bring it to life at zero cost, and keep 100% of the equity and IP. What’s in it for us? Students build skills, develop character and earn college credit working on real businesses.',
    listLabel: 'Studio disciplines',
    list: [
      { t: 'Research', d: 'Validate problems and uncover opportunities.' },
      { t: 'Strategy', d: 'Define direction and create winning plans.' },
      { t: 'Agentic AI', d: 'Build beautiful, reliable digital products.' },
      { t: 'Branding', d: 'Shape an identity people remember and trust.' },
      { t: 'Media', d: 'Produce video and visuals that capture attention.' },
      { t: 'Marketing', d: 'Tell your story and reach the right audience.' },
      { t: 'Sales', d: 'Turn interest into customers and momentum.' },
    ],
    quote: {
      text: 'I’ve spent years working in Big Tech in Silicon Valley with the world’s most premiere talent. The profile of these students is unique. The world has a lot of knowledge, but it needs more wisdom. They are showcasing a rigorously intellectual foundation coupled with a moral, Christian fabric, a combo the world desperately needs more of.',
      name: 'John Kronlokken',
      role: 'Founder & CEO, Evergreen · Ex-Corporate Strategy, Google',
      photo: '/images/readouts/people/john-kronlokken.webp',
    },
    cta: { label: 'Apply now', href: '/contact' },
  },
  {
    who: 'Employers',
    what: 'Godly young talent with real-world experience',
    title: 'Hire builders who ship great work.',
    body: 'Builder Scholars spend their terms on real companies, working beside proven founders and advisors. By the time they graduate they have a portfolio of real work, and the character to match.',
    listLabel: 'What you get',
    list: [
      { t: 'Godly character', d: 'Missionally aligned, mature and trustworthy.' },
      { t: 'Highly skilled', d: 'Real craft, practiced and proven on real companies.' },
      { t: 'Intangibles', d: 'Likable, articulate and comfortable in any room.' },
      { t: 'Work ethic', d: 'Zero entitlement and eager to serve with a smile.' },
    ],
    cta: { label: 'Meet our students', href: '/contact' },
  },
  {
    who: 'Investors',
    what: 'Early-stage, disruptive deal flow',
    title: 'A first look at what we build.',
    body: 'Free student projects bring founders and their ideas through the studio every term. The strongest become joint ventures and companies the studio builds itself, with its best students on the team.',
    listLabel: 'Three ways we build',
    list: [
      { t: 'Free projects', d: 'Founders bring an idea; a student team helps build it at zero cost, and the founder keeps all of it.' },
      { t: 'Joint ventures', d: 'When an idea is ready to become a company, we build it with the founder and share ownership.' },
      { t: 'Studio companies', d: 'We spot an opportunity and build the company ourselves.' },
    ],
    cta: { label: 'Talk with us', href: '/contact' },
  },
  {
    who: 'Acquirers',
    what: 'Proven businesses to buy and scale',
    title: 'Companies built to be owned and grown.',
    body: 'Every studio company is built by a team of proven operators and brilliant students, with real customers and real revenue as the goal. When one is ready for its next chapter, we look for owners who share the mission and can take it further.',
    listLabel: 'The companies we build',
    list: [
      { t: 'Christian-led', d: 'Teams of trustworthy people with high character, every time.' },
      { t: 'Modern and scalable', d: 'Built on the most current technology, ready for rapid growth.' },
      { t: 'Vertical-agnostic', d: 'A wide range of industries, so whatever your thesis, there is likely a company that fits your interests and expertise.' },
    ],
    cta: { label: 'Get in touch', href: '/contact' },
  },
]
