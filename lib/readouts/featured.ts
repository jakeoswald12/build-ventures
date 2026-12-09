import type { Featured } from "./types";

/* Other teams shown at the bottom of a readout, with no student names. Jake picks the
   teams for each term; a family never sees the same team twice, or a team their own
   student is on. */
export const FEATURED: Record<string, Featured> = {
  "adoption-is-an-option": {
    slug: "adoption-is-an-option",
    name: "Adoption Is An Option",
    logo: "/images/readouts/adoption-is-logo-light.svg",
    oneLine: "A nonprofit that promotes adoption.",
    built: [
      "A working demo of the ad competition site.",
      "A promo video for the competition, filmed on Oct 31.",
      "A plan presented to the nonprofit’s leaders on Oct 26.",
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
    oneLine: "An AI Bible app that follows along during sermons.",
    built: [
      "About ten short ads, filmed and edited.",
      "Tested the app’s beta release.",
      "An outreach list for the founder, built in November.",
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
    oneLine: "Online courses taught by athletes.",
    built: [
      "132 instructor bios written, 97 of them final.",
      "Tracking so sign-ups can be traced to their source.",
      "The founder asked the team to keep working after the term.",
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
    oneLine: "An outdoor lifestyle brand from Austin, Texas.",
    built: [
      "Apparel for the field and for everyday wear.",
      "The fall project moved to spring 2027.",
      "A student team starts in late January.",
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
    oneLine: "A community bank for people and businesses.",
    built: [
      "Built a hub that gathers the team’s work for the bank’s leaders.",
      "Wrote a 37-page playbook for a campus ambassador program.",
      "Designed interactive mock-ups for the bank’s social stories.",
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
    oneLine: "A summit of investors, founders and business leaders in Austin.",
    built: [
      "Filmed the 2026 summit.",
      "Run its Instagram, Facebook and LinkedIn.",
      "Built a new website.",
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
    oneLine: "Minnesota-made specialty oatmeal and granola.",
    built: [
      "Researched new ways for the brand to grow.",
      "Presented findings to the founders in November.",
      "Delivered a final presentation in December.",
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
    oneLine: "Building sets that bring Bible stories to life.",
    built: [
      "Filmed and edited short videos of the sets being built.",
      "Called a list of warm leads for direct sales.",
      "Reached out to influencers to feature the sets.",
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
    oneLine: "Hybrid and electric construction machines, built in Indiana.",
    built: [
      "Rebuilt the website around 3D models of the machines.",
      "Wrote a market study on hybrid and electric machines.",
      "Planned social media in three stages: awareness, proof, demand.",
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
    oneLine: "Kids five and up build real games by describing them.",
    built: [
      "Students run the brand and the ads.",
      "Ad tests picked four clear winners.",
      "One in eight visitors now tries the app.",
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
    oneLine:
      "About 200 clubs built, with a goal to triple how many it builds each year.",
    built: [
      "Built an AI tool that finds the local building codes for a new club.",
      "Built a tool that compares new drawings to the prototype.",
      "Both cut into the 60 hours each code review takes by hand.",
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
    oneLine: "A human-first job search platform.",
    built: [
      "Ran customer discovery.",
      "Researched the job search market.",
      "Wrote a go-to-market strategy.",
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
    oneLine: "AI performance reviews and feedback for teams.",
    built: [
      "Ran quality checks on the product’s design.",
      "Delivered a go-to-market review.",
      "Researched the market to sharpen positioning.",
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
    oneLine: "A hands-free golf ball dispenser.",
    built: [
      "Ran event launches and Meta ads.",
      "Researched contract manufacturing in China.",
      "Built a voice-to-text lead tool that cut contact time by about 60%.",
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
    oneLine: "Software for churches and nonprofits.",
    built: [
      "One platform for donors, volunteers, grants and website.",
      "Won the $20K Agentic Track at the Gloo Hackathon.",
      "A studio joint venture.",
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
    oneLine: "Free Bible apps and tools for churches.",
    built: [
      "Helps people read the Bible every day.",
      "Free apps and tools for ministries.",
      "A student team starts in spring 2027.",
    ],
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
    oneLine: "A marketplace for student loans.",
    built: [
      "Manages student loan portfolios.",
      "Built to make student lending more transparent.",
      "A student team starts in spring 2027.",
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
    oneLine: "Software for longevity and regenerative medicine clinics.",
    built: [
      "Patients, protocols and memberships in one system.",
      "Helps clinics find and keep patients.",
      "Connects suppliers to verified clinics.",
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
    oneLine: "Field apps for inspections and reporting.",
    built: [
      "Captures field data in one place.",
      "Turns field data into reports.",
      "Built for crews working on site.",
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
    oneLine: "Bracelets that help you memorize a Bible verse each week.",
    built: [
      "A new verse every week.",
      "Memory bracelets and devotionals.",
      "A student team starts in spring 2027.",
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
    oneLine: "A family-owned moving company from Texas.",
    built: [
      "Moves in Texas, Colorado, Tennessee and beyond.",
      "Known as “Movers with Manners.”",
      "Growing through franchise partners.",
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
    oneLine: "AI-powered robots for American defense manufacturing.",
    built: [
      "Trains AI for the robots factories already own.",
      "Starting with wire-harness preparation.",
      "Raised a $30M seed round in November 2026.",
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
