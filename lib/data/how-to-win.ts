/**
 * The How to Win guide (/how-to-win), rebuilt for build-ventures.com from the
 * ACU site's /how-to-win page and its two HubSpot handouts (the 22 example
 * business ideas and the pitch video script worksheet), Dec 2026. Dates, rules,
 * rubric and the judges live in lib/data/pitch.ts and are shared with /pitch.
 */

export const EXAMPLE_IDEAS = [
  'Develop an AI-powered tool that summarizes long academic papers for students and researchers.',
  'Create a service that produces high-quality, short-form video content for local businesses’ social media.',
  'Launch a service that uses 3D printing to create custom assistive devices for people with disabilities.',
  'Create a niche dropshipping store focused on eco-friendly home goods for homeschooling moms.',
  'Develop a mobile app that gamifies personal finance education for teenagers.',
  'Provide tech setup and IT support services for residents in senior living communities.',
  'Create an AI platform that offers virtual language tutoring with a focus on conversational fluency.',
  'Launch a specialized social media management service for real estate agents.',
  'Develop an AI-driven tool that helps non-profits optimize their grant applications.',
  'Offer a service that creates professional podcast intro/outro music and provides audio editing.',
  'Curate and sell themed gift boxes that feature products from local businesses for university enrollment teams.',
  'Build a tool that helps fantasy sports players make data-driven decisions using predictive analytics.',
  'Create a service that plans and executes bespoke, surprise travel itineraries for adventurous couples.',
  'Develop a platform that connects skilled trade apprentices with experienced mentors and job opportunities.',
  'Offer a drone-based service for real estate photography and aerial property inspections.',
  'Launch a premium newsletter that provides deep analysis on a specific niche industry (e.g., biotech, fintech).',
  'Create a service that builds elegant websites with AI for local service-based businesses.',
  'Develop a tool that helps content creators repurpose their long-form content into multiple formats.',
  'Start a business that installs and configures smart home security systems for families.',
  'Consult small e-commerce brands to optimize their packaging and shipping logistics with AI agents.',
  'Build a platform that connects busy parents with vetted, reliable college students for babysitting and tutoring.',
  'Create a meal-prep delivery service that caters to specific dietary needs like keto, vegan, or gluten-free.',
]

/** The business idea generator: four steps, each with the questions to work through. */
export const IDEA_STEPS = [
  {
    t: 'Select a customer',
    d: 'Define a subset of people you have proximity to.',
    q: [
      'Who are the people you or your friends and family interact with most often? (e.g., high school students, basketball players, videographers, real estate agents)',
      'What social circles or communities do you or your friends and family belong to? (e.g., youth groups, book clubs, volunteer organizations)',
      'What characteristics, values and goals define these specific groups of people?',
    ],
  },
  {
    t: 'Identify their problems',
    d: 'Find the real pains this group faces.',
    q: [
      'What are the biggest struggles or frustrations this group consistently complains about?',
      'What tasks or activities cost them the most time, money or peace of mind?',
      'What problem, if you could solve it for them, would make their lives significantly better?',
    ],
  },
  {
    t: 'Create a solution',
    d: 'Design a clever way to solve their problem.',
    q: [
      'What are the current ways people try to solve this problem? Why are those solutions not good enough?',
      'Could a new technology (e.g., AI, drones, 3D printing) offer a new way to solve it?',
      'What unique partnerships could you form (with another company, nonprofit or institution) to create and distribute your solution?',
    ],
  },
  {
    t: 'Make a profit',
    d: 'Figure out your pricing model and profitability.',
    q: [
      'How would your customer want to pay for this solution? (e.g., one-time fee, monthly subscription, pay-per-use)',
      'How much would your customer be willing to pay to make their pain go away?',
      'What would it cost you to deliver this solution, and is there room to make a profit while staying competitive?',
    ],
  },
]

/** The ideal pitch video: five elements, each with the example script (Spotify in 2005). */
export const STRUCTURE = [
  {
    t: 'Customer',
    d: 'Who does your idea serve? Be specific about your target customer and their motives.',
    script:
      'Music lovers want instant access to millions of songs but can’t afford expensive CDs. Millennials grew up with digital music but are frustrated by paying $15 for just 12 songs or resorting to illegal downloads. They crave discovery, convenience, and a personalized music experience.',
  },
  {
    t: 'Problem',
    d: 'What acute problem does your customer face? Make it tangible and quantifiable.',
    script:
      'Music piracy costs the industry $12.5 billion annually because people want unlimited music but can’t afford it legally. They want to discover new artists but have no easy way. The problem is clear: music is too expensive and too hard to access legally. People are choosing between expensive CDs or breaking the law.',
  },
  {
    t: 'Solution',
    d: 'How is your idea unique and defensible? Why is it the right solution? What is it called?',
    script:
      'We’re building Spotify—a platform for unlimited, legal music streaming. Our freemium model offers free access with ads, or premium without ads. We’ll license music from major labels, build a discovery algorithm that learns your taste, and create personalized playlists. Unlike iTunes’ pay-per-song model, Spotify will give you everything for one monthly fee.',
  },
  {
    t: 'Plan',
    d: 'How will you build, launch and grow? Be practical and realistic with achievable timelines.',
    script:
      'We’ll launch in Sweden first, then expand across Europe within three years. Our strategy: start free to build a massive user base, convert 20% to paid subscribers, and use data to improve recommendations. We’ll partner with Facebook for viral growth, launch mobile apps, and secure exclusive content. Within five years, we plan to be in 50+ markets with 10+ million premium subscribers.',
  },
  {
    t: 'Revenue',
    d: 'How will you make money? Explain your revenue model and make a rough financial forecast.',
    script:
      'We’ll make money through subscriptions—$10 per month per premium user—and advertising revenue from free users. We’ll pay 70% to rights holders and keep 30%. With 10 million paying subscribers in five years, that’s $100 million monthly revenue. Our goal: reach 100 million users by year ten, with 20% conversion to premium, generating $2.4 billion annually.',
  },
]

/** The 2027 prizes (the format Jake set in Dec 2026). */
export const PRIZES = [
  {
    award: 'Top 10 schools',
    prize: '$2,500 each',
    d: 'Ten schools win a $2,500 award, paid to the school: $25,000 in all. Each school can win one Top 10 award.',
  },
  {
    award: 'Every student on a Top 10 team',
    prize: 'Builder Scholars invitation',
    d: 'Students on all ten winning teams are invited to become Builder Scholars: 100 students nationwide, from high school juniors through college seniors, who build real companies alongside proven founders, earn college credit and receive scholarships.',
  },
  {
    award: 'Every Top 10 team',
    prize: 'Gloo AI Hackathon',
    d: 'Top 10 teams are invited to compete at the 2027 Gloo AI Hackathon in Boulder, Colorado this October, and to the After Party co-hosted by Build Ventures and Austin Christian University.',
  },
]
