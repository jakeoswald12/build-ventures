import type { Featured } from './types'

/* Other teams shown at the bottom of a readout. Each is a summary of the whole
   project as of the week it is featured, with no student names. Jake picks the
   teams for each term; a family never sees the same team twice, or a team their
   own student is on. */
export const FEATURED: Record<string, Featured> = {
  'adoption-is-an-option': {
    slug: 'adoption-is-an-option',
    name: 'Adoption Is An Option',
    oneLine: 'A nonprofit that promotes adoption. The team is building a TikTok ad competition for its awareness campaign.',
    asOf: 'Nov 20',
    built: [
      'A working demo of the competition site: creators submit ads, supporters fund the ad spend, and a leaderboard ranks daily and weekly winners.',
      'A rebrand proposal with a new name, logo and colors.',
      'A promo video for the competition, filmed on Oct 31.',
      'A plan presented to the nonprofit’s leadership on Oct 26, including a campus event in November.',
    ],
  },
  velora: {
    slug: 'velora',
    name: 'Velora',
    oneLine: 'An AI app for churches that answers questions from the church’s own sermon library.',
    asOf: 'Nov 27',
    built: [
      'About ten short ads, filmed and edited by the students.',
      'Testing of the app’s beta release.',
      'An outreach list for the founder, built in November.',
      'A plan for the team’s final summary of the term.',
    ],
  },
  'athletes-ocean': {
    slug: 'athletes-ocean',
    name: 'Athletes Ocean',
    oneLine: 'Online courses taught by athletes. The team is making the athletes easier to find on Google and in AI search.',
    asOf: 'Dec 4',
    built: [
      '132 instructor bios written, 97 of them final.',
      'A shared research library with a folder for each athlete.',
      'Articles about featured athletes, revised with the founder.',
      'Tracking in Google Analytics, PostHog and Search Console so sign-ups and purchases can be traced to their source.',
    ],
    note: 'The founder has asked the team to keep working with him after the term ends.',
  },
}
