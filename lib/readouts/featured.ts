import type { Featured } from "./types";

/* Other teams shown at the bottom of a readout, with no student names. Jake picks the
   teams for each term; a family never sees the same team twice, or a team their own
   student is on. */
export const FEATURED: Record<string, Featured> = {
  "adoption-is-an-option": {
    slug: "adoption-is-an-option",
    name: "Adoption Is An Option",
    logo: "/images/readouts/adoption-is-logo-light.svg",
    about:
      "A nonprofit that promotes adoption. Students built a working demo of a TikTok ad competition for its awareness campaign, filmed a promo video for it and presented the plan to the nonprofit’s leaders in October.",
    people: [
      {
        name: "Debi Tengler",
        role: "Executive Director",
        photo: "/images/readouts/people/debi-tengler.webp",
        linkedin: "https://www.linkedin.com/in/debi-tengler-8102571a5/",
      },
      {
        name: "Jake Oswald",
        role: "Advisor",
        photo: "/images/readouts/jake-oswald.webp",
        linkedin: "https://www.linkedin.com/in/jake-oswald/",
      },
    ],
    links: [{ label: "View the website", url: "https://www.adoption.is" }],
    image: {
      phone: "/images/readouts/adoption-is-phone.webp",
      laptop: "/images/readouts/adoption-is-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/adoption-is-phone-full.webp",
      laptop: "/images/readouts/adoption-is-laptop-full.webp",
    },
  },
  velora: {
    slug: "velora",
    name: "Velora",
    logo: "/images/readouts/velora-logo-light.svg",
    about:
      "An AI Bible app that follows along during sermons. Students filmed and edited about ten short ads, tested the app’s beta release and built an outreach list for the founder.",
    people: [
      {
        name: "Jonathan Hooper",
        role: "Co-Founder",
        photo: "/images/readouts/people/jonathan-hooper.webp",
        linkedin: "https://www.linkedin.com/in/jonathanhooperart/",
      },
      {
        name: "Lars Ostervold",
        role: "Advisor",
        photo: "/images/readouts/people/lars-ostervold.webp",
        linkedin: "https://www.linkedin.com/in/larsostervold/",
      },
    ],
    links: [
      { label: "View the app", url: "https://apps.apple.com/app/id6747405780" },
      { label: "View the website", url: "https://velorabible.com" },
    ],
    embed: "https://velorabible.com",
    image: {
      phone: "/images/readouts/velora-phone.webp",
      laptop: "/images/readouts/velora-laptop.webp",
    },
  },
  "athletes-ocean": {
    slug: "athletes-ocean",
    name: "Athletes Ocean",
    logo: "/images/readouts/athletes-ocean-logo-light.png",
    about:
      "Online courses taught by athletes. Students wrote 132 instructor bios and set up tracking so every sign-up can be traced to its source. The founder has asked the team to keep working after the term.",
    people: [
      {
        name: "Geno Morelli",
        role: "Founder & CEO",
        photo: "/images/readouts/people/geno-morelli.webp",
        linkedin: "https://www.linkedin.com/in/geno-morelli/",
      },
      {
        name: "Jason Nolf",
        role: "Co-Founder",
        photo: "/images/readouts/people/jason-nolf.webp",
        linkedin: "https://www.linkedin.com/in/jason-nolf-281358104/",
      },
      {
        name: "Jake Jadlot",
        role: "Advisor",
        photo: "/images/readouts/jake-jadlot.webp",
        linkedin: "https://www.linkedin.com/in/jakejadlot/",
      },
    ],
    links: [{ label: "View the website", url: "https://athletesocean.com" }],
    embed: "https://app.athletesocean.com/home",
    image: {
      phone: "/images/readouts/athletes-ocean-phone.webp",
      laptop: "/images/readouts/athletes-ocean-laptop.webp",
    },
  },
  burlebo: {
    slug: "burlebo",
    name: "Burlebo",
    logo: "/images/readouts/featured/burlebo-logo.png",
    about:
      "An outdoor lifestyle brand from Austin, Texas, making apparel for the field and for everyday wear. Its student project moved to spring 2027, and a team starts in late January.",
    people: [
      {
        name: "Lars Ostervold",
        role: "Advisor",
        photo: "/images/readouts/people/lars-ostervold.webp",
        linkedin: "https://www.linkedin.com/in/larsostervold/",
      },
    ],
    links: [{ label: "View the website", url: "https://www.burlebo.com" }],
    image: {
      phone: "/images/readouts/featured/burlebo-phone.webp",
      laptop: "/images/readouts/featured/burlebo-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/burlebo-phone.webp",
      laptop: "/images/readouts/featured/burlebo-laptop.webp",
    },
  },
  "regent-bank": {
    slug: "regent-bank",
    name: "Regent Bank",
    logo: "/images/readouts/featured/regent-bank-logo.png",
    about:
      "A community bank for people and businesses. Students built a hub for the bank’s leaders, wrote a 37-page playbook for a campus ambassador program and designed its social stories.",
    people: [
      {
        name: "Jason Porter",
        role: "Company Lead",
        photo: "/images/readouts/people/jason-porter.webp",
        linkedin: "https://www.linkedin.com/in/jason-porter-7799a367/",
      },
      {
        name: "Jake Oswald",
        role: "Advisor",
        photo: "/images/readouts/jake-oswald.webp",
        linkedin: "https://www.linkedin.com/in/jake-oswald/",
      },
    ],
    links: [{ label: "View the website", url: "https://www.regent.bank" }],
    image: {
      phone: "/images/readouts/featured/regent-bank-phone.webp",
      laptop: "/images/readouts/featured/regent-bank-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/regent-bank-phone.webp",
      laptop: "/images/readouts/featured/regent-bank-laptop.webp",
    },
  },
  "venture-forge": {
    slug: "venture-forge",
    name: "Venture Forge",
    logo: "/images/readouts/featured/venture-forge-logo.png",
    about:
      "A summit of investors, founders and business leaders in Austin. Students filmed the 2026 summit, run its Instagram, Facebook and LinkedIn, and built its new website.",
    people: [
      {
        name: "Bogdan Negru",
        role: "Co-Founder",
        photo: "/images/readouts/people/bogdan-negru.webp",
        linkedin: "https://www.linkedin.com/in/bogdanmnegru/",
      },
      {
        name: "Zac Tinney",
        role: "Co-Founder",
        photo: "/images/readouts/people/zac-tinney.webp",
        linkedin: "https://www.linkedin.com/in/zachary-tinney-74058023b/",
      },
      {
        name: "Jake Oswald",
        role: "Advisor",
        photo: "/images/readouts/jake-oswald.webp",
        linkedin: "https://www.linkedin.com/in/jake-oswald/",
      },
    ],
    links: [
      { label: "View the website", url: "https://www.ventureforgeaustin.org" },
    ],
    image: {
      phone: "/images/readouts/featured/venture-forge-phone.webp",
      laptop: "/images/readouts/featured/venture-forge-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/venture-forge-phone.webp",
      laptop: "/images/readouts/featured/venture-forge-laptop.webp",
    },
  },
  minneoats: {
    slug: "minneoats",
    name: "Minneoats",
    logo: "/images/readouts/featured/minneoats-logo.png",
    about:
      "Minnesota-made specialty oatmeal and granola. Students researched new ways for the brand to grow, presented their findings to the founders in November and delivered a final presentation in December.",
    people: [
      {
        name: "Allie Spadaro",
        role: "Co-Founder",
        photo: "/images/readouts/people/allie-spadaro.webp",
        linkedin: "https://www.linkedin.com/in/allie-spadaro/",
      },
      {
        name: "Maria Sharperson",
        role: "Co-Founder",
        photo: "/images/readouts/people/maria-sharperson.webp",
        linkedin: "https://www.linkedin.com/in/maria-sharperson-4a0176b3/",
      },
      {
        name: "Jake Oswald",
        role: "Advisor",
        photo: "/images/readouts/jake-oswald.webp",
        linkedin: "https://www.linkedin.com/in/jake-oswald/",
      },
    ],
    links: [{ label: "View the website", url: "https://www.minneoats.com" }],
    image: {
      phone: "/images/readouts/featured/minneoats-phone.webp",
      laptop: "/images/readouts/featured/minneoats-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/minneoats-phone.webp",
      laptop: "/images/readouts/featured/minneoats-laptop.webp",
    },
  },
  tektones: {
    slug: "tektones",
    name: "Tektones",
    logo: "/images/readouts/featured/tektones-logo.png",
    about:
      "Building sets that bring Bible stories to life. Students filmed and edited short videos of the sets being built, called a list of warm leads and reached out to influencers to feature the sets.",
    people: [
      {
        name: "William Norvell",
        role: "Founder",
        photo: "/images/readouts/people/william-norvell.webp",
        linkedin: "https://www.linkedin.com/in/wnorvell/",
      },
      {
        name: "Jake Oswald",
        role: "Advisor",
        photo: "/images/readouts/jake-oswald.webp",
        linkedin: "https://www.linkedin.com/in/jake-oswald/",
      },
    ],
    links: [{ label: "View the website", url: "https://tektones.com" }],
    image: {
      phone: "/images/readouts/featured/tektones-phone.webp",
      laptop: "/images/readouts/featured/tektones-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/tektones-phone.webp",
      laptop: "/images/readouts/featured/tektones-laptop.webp",
    },
  },
  heavytech: {
    slug: "heavytech",
    name: "HeavyTech",
    logo: "/images/readouts/featured/heavytech-logo.png",
    about:
      "Hybrid and electric construction machines, built in Indiana. Students rebuilt the website around 3D models of the machines, wrote a market study and planned its social media.",
    people: [
      {
        name: "Andrew Johnson",
        role: "Founder",
        photo: "/images/readouts/people/andrew-johnson.webp",
        linkedin:
          "https://www.linkedin.com/in/andrew-johnson-supply-chain-innovator/",
      },
      {
        name: "Jake Oswald",
        role: "Advisor",
        photo: "/images/readouts/jake-oswald.webp",
        linkedin: "https://www.linkedin.com/in/jake-oswald/",
      },
    ],
    links: [{ label: "View the website", url: "https://heavytech.ai" }],
    image: {
      phone: "/images/readouts/featured/heavytech-phone.webp",
      laptop: "/images/readouts/featured/heavytech-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/heavytech-phone.webp",
      laptop: "/images/readouts/featured/heavytech-laptop.webp",
    },
  },
  "launch-kids": {
    slug: "launch-kids",
    name: "Launch",
    logo: "/images/readouts/featured/launch-kids-logo.png",
    about:
      "An app where kids five and up build real games by describing them. Students run the brand and the ads, and their ad tests picked four clear winners. One in eight visitors now tries the app.",
    people: [
      {
        name: "Nick Skytland",
        role: "Co-Founder",
        photo: "/images/readouts/people/nick-skytland.webp",
        linkedin: "https://www.linkedin.com/in/skytland/",
      },
      {
        name: "Ali Llewellyn",
        role: "Co-Founder",
        photo: "/images/readouts/people/ali-llewellyn.webp",
        linkedin: "https://www.linkedin.com/in/adllewellyn/",
      },
      {
        name: "David Lantz",
        role: "Co-Founder",
        photo: "/images/readouts/people/david-lantz.webp",
        linkedin: "https://www.linkedin.com/in/dlantz/",
      },
      {
        name: "Lars Ostervold",
        role: "Advisor",
        photo: "/images/readouts/people/lars-ostervold.webp",
        linkedin: "https://www.linkedin.com/in/larsostervold/",
      },
    ],
    links: [{ label: "View the website", url: "https://launch.kids" }],
    image: {
      phone: "/images/readouts/featured/launch-kids-phone.webp",
      laptop: "/images/readouts/featured/launch-kids-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/launch-kids-phone.webp",
      laptop: "/images/readouts/featured/launch-kids-laptop.webp",
    },
  },
  "lifetime-fitness": {
    slug: "lifetime-fitness",
    name: "Life Time",
    logo: "/images/readouts/featured/lifetime-fitness-logo.png",
    about:
      "Life Time wants to triple how many clubs it builds each year. Students built AI tools that find a new club’s building codes and check new drawings, cutting into 60-hour code reviews.",
    people: [
      {
        name: "Steve Neylon",
        role: "Company Lead",
        photo: "/images/readouts/people/steve-neylon.webp",
        linkedin: "https://www.linkedin.com/in/steve-neylon-pe-67a13491/",
      },
      {
        name: "Lars Ostervold",
        role: "Advisor",
        photo: "/images/readouts/people/lars-ostervold.webp",
        linkedin: "https://www.linkedin.com/in/larsostervold/",
      },
      {
        name: "Jake Oswald",
        role: "Advisor",
        photo: "/images/readouts/jake-oswald.webp",
        linkedin: "https://www.linkedin.com/in/jake-oswald/",
      },
    ],
    links: [{ label: "View the website", url: "https://www.lifetime.life" }],
    image: {
      phone: "/images/readouts/featured/lifetime-fitness-phone.webp",
      laptop: "/images/readouts/featured/lifetime-fitness-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/lifetime-fitness-phone.webp",
      laptop: "/images/readouts/featured/lifetime-fitness-laptop.webp",
    },
  },
  evergreen: {
    slug: "evergreen",
    name: "Evergreen",
    logo: "/images/readouts/featured/evergreen-logo.png",
    about:
      "A human-first job search platform. Students ran customer discovery, researched the job search market and wrote a go-to-market strategy.",
    people: [
      {
        name: "John Kronlokken",
        role: "Founder & CEO",
        photo: "/images/readouts/people/john-kronlokken.webp",
        linkedin: "https://www.linkedin.com/in/johnkronlokken/",
      },
      {
        name: "Jake Oswald",
        role: "Advisor",
        photo: "/images/readouts/jake-oswald.webp",
        linkedin: "https://www.linkedin.com/in/jake-oswald/",
      },
    ],
    links: [{ label: "View the website", url: "https://evergreencareer.ai" }],
    image: {
      phone: "/images/readouts/featured/evergreen-phone.webp",
      laptop: "/images/readouts/featured/evergreen-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/evergreen-phone.webp",
      laptop: "/images/readouts/featured/evergreen-laptop.webp",
    },
  },
  baxo: {
    slug: "baxo",
    name: "Baxo",
    logo: "/images/readouts/featured/baxo-logo.png",
    about:
      "AI performance reviews and feedback for teams. Students ran quality checks on the product’s design, delivered a go-to-market review and researched the market to sharpen its positioning.",
    people: [
      {
        name: "Nate Steele",
        role: "Founder",
        photo: "/images/readouts/people/nate-steele.webp",
        linkedin: "https://www.linkedin.com/in/n8-steele/",
      },
      {
        name: "Jake Oswald",
        role: "Advisor",
        photo: "/images/readouts/jake-oswald.webp",
        linkedin: "https://www.linkedin.com/in/jake-oswald/",
      },
    ],
    links: [{ label: "View the website", url: "https://baxo.ai" }],
    image: {
      phone: "/images/readouts/featured/baxo-phone.webp",
      laptop: "/images/readouts/featured/baxo-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/baxo-phone.webp",
      laptop: "/images/readouts/featured/baxo-laptop.webp",
    },
  },
  tourcaddy: {
    slug: "tourcaddy",
    name: "TourCaddy",
    logo: "/images/readouts/featured/tourcaddy-logo.png",
    about:
      "A hands-free golf ball dispenser. Students ran event launches and Meta ads, researched contract manufacturing in China and built a voice-to-text lead tool that cut contact time by about 60%.",
    people: [
      {
        name: "Chase Maasdorp",
        role: "Founder",
        photo: "/images/readouts/people/chase-maasdorp.webp",
        linkedin: "https://www.linkedin.com/in/chase-maasdorp-a84807188/",
      },
      {
        name: "Jake Oswald",
        role: "Advisor",
        photo: "/images/readouts/jake-oswald.webp",
        linkedin: "https://www.linkedin.com/in/jake-oswald/",
      },
    ],
    links: [{ label: "View the website", url: "https://tourcaddy.co" }],
    image: {
      phone: "/images/readouts/featured/tourcaddy-phone.webp",
      laptop: "/images/readouts/featured/tourcaddy-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/tourcaddy-phone.webp",
      laptop: "/images/readouts/featured/tourcaddy-laptop.webp",
    },
  },
  unify: {
    slug: "unify",
    name: "Unify",
    logo: "/images/readouts/featured/unify-logo.svg",
    about:
      "Software for churches and nonprofits that brings donors, volunteers, grants and the website into one platform. A studio joint venture, it won the $20K Agentic Track at the Gloo Hackathon.",
    people: [
      {
        name: "Braden Peays",
        role: "Founder",
        photo: "/images/readouts/people/braden-peays.webp",
        linkedin: "https://www.linkedin.com/in/braden-peays-9aa8ba323/",
      },
      {
        name: "Lars Ostervold",
        role: "Advisor",
        photo: "/images/readouts/people/lars-ostervold.webp",
        linkedin: "https://www.linkedin.com/in/larsostervold/",
      },
    ],
    links: [
      { label: "View the website", url: "https://unify-production.vercel.app" },
    ],
    image: {
      phone: "/images/readouts/featured/unify-phone.webp",
      laptop: "/images/readouts/featured/unify-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/unify-phone.webp",
      laptop: "/images/readouts/featured/unify-laptop.webp",
    },
  },
  youversion: {
    slug: "youversion",
    name: "YouVersion",
    logo: "/images/readouts/featured/youversion-logo.svg",
    about:
      "Free Bible apps and tools that help people read the Bible every day, with tools for churches and ministries. A student team starts in spring 2027.",
    links: [{ label: "View the website", url: "https://www.youversion.com" }],
    image: {
      phone: "/images/readouts/featured/youversion-phone.webp",
      laptop: "/images/readouts/featured/youversion-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/youversion-phone.webp",
      laptop: "/images/readouts/featured/youversion-laptop.webp",
    },
  },
  stratofied: {
    slug: "stratofied",
    name: "Stratofied",
    logo: "/images/readouts/featured/stratofied-logo.svg",
    about:
      "A marketplace for student loans that manages loan portfolios and aims to make student lending more transparent. A student team starts in spring 2027.",
    people: [
      {
        name: "John Backiel",
        role: "Co-Founder & Co-CEO",
        photo: "/images/readouts/people/john-backiel.webp",
        linkedin: "https://www.linkedin.com/in/john-backiel/",
      },
    ],
    links: [{ label: "View the website", url: "https://stratofied.io" }],
    image: {
      phone: "/images/readouts/featured/stratofied-phone.webp",
      laptop: "/images/readouts/featured/stratofied-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/stratofied-phone.webp",
      laptop: "/images/readouts/featured/stratofied-laptop.webp",
    },
  },
  heyzoe: {
    slug: "heyzoe",
    name: "HeyZoe",
    logo: "/images/readouts/featured/heyzoe-logo.svg",
    about:
      "Software for longevity and regenerative medicine clinics. It keeps patients, protocols and memberships in one system, helps clinics find and keep patients, and connects suppliers to verified clinics.",
    people: [
      {
        name: "Matt Doyle",
        role: "Founder",
        photo: "/images/readouts/people/matt-doyle.webp",
        linkedin: "https://www.linkedin.com/in/matt-doyle-348ab613/",
      },
    ],
    links: [{ label: "View the website", url: "https://heyzoe.com" }],
    image: {
      phone: "/images/readouts/featured/heyzoe-phone.webp",
      laptop: "/images/readouts/featured/heyzoe-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/heyzoe-phone.webp",
      laptop: "/images/readouts/featured/heyzoe-laptop.webp",
    },
  },
  array: {
    slug: "array",
    name: "Array",
    logo: "/images/readouts/featured/array-logo.svg",
    about:
      "Field apps for crews working on site. Array captures inspection data in one place and turns it into reports.",
    people: [
      {
        name: "Matt Doyle",
        role: "Founder",
        photo: "/images/readouts/people/matt-doyle.webp",
        linkedin: "https://www.linkedin.com/in/matt-doyle-348ab613/",
      },
    ],
    links: [{ label: "View the website", url: "https://array.so" }],
    image: {
      phone: "/images/readouts/featured/array-phone.webp",
      laptop: "/images/readouts/featured/array-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/array-phone.webp",
      laptop: "/images/readouts/featured/array-laptop.webp",
    },
  },
  "bible-memory-project": {
    slug: "bible-memory-project",
    name: "Bible Memory Project",
    logo: "/images/readouts/featured/bible-memory-project-logo.png",
    about:
      "Bracelets and devotionals that help you memorize a new Bible verse each week. A student team starts in spring 2027.",
    people: [
      {
        name: "Rainer Erani",
        role: "Founder",
        photo: "/images/readouts/people/rainer-erani.webp",
        linkedin: "https://www.linkedin.com/in/rainer-erani/",
      },
    ],
    links: [{ label: "View the website", url: "https://biblememproject.com" }],
    image: {
      phone: "/images/readouts/featured/bible-memory-project-phone.webp",
      laptop: "/images/readouts/featured/bible-memory-project-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/bible-memory-project-phone.webp",
      laptop: "/images/readouts/featured/bible-memory-project-laptop.webp",
    },
  },
  "square-cow": {
    slug: "square-cow",
    name: "Square Cow Movers",
    logo: "/images/readouts/featured/square-cow-logo.png",
    about:
      "A family-owned moving company from Texas, known as “Movers with Manners.” It moves people in Texas, Colorado, Tennessee and beyond, and is growing through franchise partners.",
    people: [
      {
        name: "Wade Lombard",
        role: "Founder",
        photo: "/images/readouts/people/wade-lombard.webp",
        linkedin: "https://www.linkedin.com/in/wade-lombard-5309b142/",
      },
    ],
    links: [{ label: "View the website", url: "https://squarecowmovers.com" }],
    image: {
      phone: "/images/readouts/featured/square-cow-phone.webp",
      laptop: "/images/readouts/featured/square-cow-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/square-cow-phone.webp",
      laptop: "/images/readouts/featured/square-cow-laptop.webp",
    },
  },
  nidus: {
    slug: "nidus",
    name: "Nidus",
    logo: "/images/readouts/featured/nidus-logo.svg",
    about:
      "AI-powered robots for American defense manufacturing. Nidus trains AI for the robots factories already own, starting with wire-harness preparation, and raised a $30M seed round in November 2026.",
    people: [
      {
        name: "Justin Sealy",
        role: "Founder",
        photo: "/images/readouts/people/justin-sealy.webp",
        linkedin: "https://www.linkedin.com/in/justin-sealy/",
      },
    ],
    links: [{ label: "View the website", url: "https://nidus.tech" }],
    image: {
      phone: "/images/readouts/featured/nidus-phone.webp",
      laptop: "/images/readouts/featured/nidus-laptop.webp",
    },
    fullImage: {
      phone: "/images/readouts/featured/nidus-phone.webp",
      laptop: "/images/readouts/featured/nidus-laptop.webp",
    },
  },
};
