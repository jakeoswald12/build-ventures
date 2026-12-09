import type { Featured } from './types'

/* Other teams shown at the bottom of a readout, with no student names. Jake picks the
   teams for each term; a family never sees the same team twice, or a team their own
   student is on. */
export const FEATURED: Record<string, Featured> = {
  'adoption-is-an-option': {
    slug: 'adoption-is-an-option',
    name: 'Adoption Is An Option',
    logo: '/images/readouts/adoption-is-logo-light.svg',
    oneLine: 'A nonprofit that promotes adoption. The team is building a TikTok ad competition for its awareness campaign.',
    built: [
      'A working demo of the competition site: creators submit ads, supporters fund the ad spend, and a leaderboard ranks daily and weekly winners.',
      'A rebrand proposal with a new name, logo and colors.',
      'A promo video for the competition, filmed on Oct 31.',
      'A plan presented to the nonprofit’s leadership on Oct 26, including a campus event in November.',
    ],
    links: [{ label: 'View the website', url: 'https://www.adoption.is' }],
    image: { phone: '/images/readouts/adoption-is-phone.webp', laptop: '/images/readouts/adoption-is-laptop.webp' },
    fullImage: { phone: '/images/readouts/adoption-is-phone-full.webp', laptop: '/images/readouts/adoption-is-laptop-full.webp' },
  },
  velora: {
    slug: 'velora',
    name: 'Velora',
    logo: '/images/readouts/velora-logo-light.svg',
    oneLine: 'An AI Bible app that follows along during sermons and answers questions from the church’s own teaching.',
    built: [
      'About ten short ads, filmed and edited by the students.',
      'Testing of the app’s beta release.',
      'An outreach list for the founder, built in November.',
      'A plan for the team’s final summary of the term.',
    ],
    links: [
      { label: 'View the app', url: 'https://apps.apple.com/app/id6747405780' },
      { label: 'View the website', url: 'https://velorabible.com' },
    ],
    embed: 'https://velorabible.com',
    image: { phone: '/images/readouts/velora-phone.webp', laptop: '/images/readouts/velora-laptop.webp' },
  },
  'athletes-ocean': {
    slug: 'athletes-ocean',
    name: 'Athletes Ocean',
    logo: '/images/readouts/athletes-ocean-logo-light.png',
    oneLine: 'Online courses taught by athletes. The team is making the athletes easier to find on Google and in AI search.',
    built: [
      '132 instructor bios written, 97 of them final.',
      'Tracking in Google Analytics, PostHog and Search Console so sign-ups can be traced to their source.',
      'The founder has asked the team to keep working with him after the term ends.',
    ],
    links: [{ label: 'View the website', url: 'https://athletesocean.com' }],
    embed: 'https://app.athletesocean.com/home',
    image: { phone: '/images/readouts/athletes-ocean-phone.webp', laptop: '/images/readouts/athletes-ocean-laptop.webp' },
  },
}
