import type { Project, StudentWeek } from "../../types";

/* Pilot: The CARE App, fall 2026, backdated from the team's Slack channels
   (#the-care-app, #the-care-app-ext and one DM with Jake Oswald).
   Fall calls ran in Microsoft Teams and were not recorded, and tasks were not
   tracked, so this pilot only knows what was posted in Slack. */

const q = (did: string[], rest: Partial<StudentWeek> = {}): StudentWeek => ({
  status: "active",
  did,
  messages: did.length,
  ...rest,
});
const none = (rest: Partial<StudentWeek> = {}): StudentWeek => ({
  status: "quiet",
  did: [],
  messages: 0,
  ...rest,
});

const SLACK = "https://acuniversity.slack.com/archives";

export const careApp: Project = {
  slug: "the-care-app",
  term: "2026-fall",
  termLabel: "Fall 2026",
  name: "The CARE App",
  founder: { name: "Tevin Lucas", title: "Founder", company: "CARE" },
  advisors: ["Jake Jadlot", "Jake Oswald"],
  team: [
    {
      name: "Tevin Lucas",
      role: "Founder",
      title: "Founder",
      org: "CARE",
      orgUrl: "https://thecare.app",
      city: "Orlando",
      state: "Florida",
      photo: "/images/readouts/tevin-lucas.webp",
      linkedin: "https://www.linkedin.com/in/tevin-lucas-71a08310a/",
    },
    {
      name: "Jake Oswald",
      role: "Advisor",
      title: "Managing Partner",
      org: "Build Ventures",
      orgUrl: "https://www.build-ventures.com",
      city: "Minneapolis",
      state: "Minnesota",
      photo: "/images/readouts/jake-oswald.webp",
      linkedin: "https://www.linkedin.com/in/jake-oswald",
    },
  ],
  oneLine:
    "CARE is an all-in-one wellness app. Students work inside the company on marketing, sales to churches and AI features.",
  scope:
    "Three workstreams in priority order: AI marketing systems and creative content, sales to organizations, and data analysis for preventive care.",
  termWeeks: 14,
  flagRule:
    "A student is flagged after more than 3 weeks without a work update. Flags started in week 7 this term, when weekly check-ins began.",
  pilotNotes: [
    "Built from Slack only. Most of this team worked inside CARE’s Microsoft Teams, which this pilot cannot see, so flags may undercount work.",
    "Fall calls were not recorded, so there are no call clips.",
    "Fall tasks were not tracked, so “Assigned” only shows tasks someone posted in Slack.",
    "Fall had no signed scope with checkpoints or deliverables. Both were drafted from the team’s Slack for this pilot.",
    "CARE did not share user or sales numbers with the team, so there is no numbers section.",
  ],
  product: {
    name: "The CARE App",
    logo: "/images/readouts/care-logo.svg",
    darkenLogo: true,
    oneLine:
      "CARE is an all-in-one wellness app. Students work inside the company on marketing, sales to churches and AI features.",
    links: [
      {
        label: "View the app",
        url: "https://apps.apple.com/us/app/care-all-in-one-wellness/id6752722848",
      },
      { label: "View the website", url: "https://thecare.app" },
    ],
    embed: "https://thecare.app",
    image: {
      phone: "/images/readouts/care-phone.webp",
      laptop: "/images/readouts/care-laptop.webp",
    },
  },
  students: [
    {
      id: "addy",
      photo: "/images/readouts/addy-jeffers.webp",
      name: "Addy Jeffers",
      first: "Addy",
      line: "Junior, Austin Christian University",
      schoolId: "acu",
      role: "Team leader",
      joinedWeek: 1,
      state: "Texas",
      linkedin:
        "https://www.linkedin.com/search/results/people/?keywords=Adylyn%20Jeffers",
    },
    {
      id: "connor",
      photo: "/images/readouts/connor-dore.webp",
      name: "Connor Dore",
      first: "Connor",
      line: "Senior, Jupiter Christian School",
      schoolId: "jupiter-christian",
      role: "Builder Scholar",
      joinedWeek: 1,
      state: "Florida",
      linkedin: "https://www.linkedin.com/in/connor-dore-9205b23a9/",
      otherProjects: ["launch-kids"],
    },
    {
      id: "merci",
      photo: "/images/readouts/merci-wymore.webp",
      name: "Merci Wymore",
      first: "Merci",
      line: "Senior, San Marcos High School",
      schoolId: "san-marcos",
      role: "Builder Scholar",
      joinedWeek: 1,
      state: "California",
      linkedin:
        "https://www.linkedin.com/search/results/people/?keywords=Merci%20Wymore",
    },
    {
      id: "iva",
      photo: "/images/readouts/iva-garza.webp",
      name: "Iva Garza",
      first: "Iva",
      line: "Senior, Midland Christian School",
      schoolId: "midland-christian",
      role: "Builder Scholar",
      joinedWeek: 1,
      state: "Texas",
      linkedin:
        "https://www.linkedin.com/search/results/people/?keywords=Iva%20Garza",
    },
    {
      id: "mackenzie",
      photo: "/images/readouts/mackenzie-kendall.webp",
      name: "Mackenzie Kendall",
      first: "Mackenzie",
      line: "Senior, Jupiter Christian School",
      schoolId: "jupiter-christian",
      role: "Builder Scholar",
      joinedWeek: 6,
      state: "Florida",
      linkedin:
        "https://www.linkedin.com/search/results/people/?keywords=Mackenzie%20Kendall",
    },
    {
      id: "gavin",
      name: "Gavin Bebee",
      first: "Gavin",
      line: "Freshman, Austin Christian University",
      schoolId: "acu",
      role: "Contributor",
      joinedWeek: 1,
      state: "Texas",
      linkedin:
        "https://www.linkedin.com/search/results/people/?keywords=Gavin%20Bebee",
      leftWeek: 6,
      leftNote: "Stepped down from the team on Oct 19.",
    },
  ],
  milestones: [
    {
      id: "team",
      title: "Team Kick-off",
      detail: "Met the founder, who placed each student on his team.",
      doneWeek: 3,
    },
    {
      id: "marketing",
      title: "AI Marketing System",
      detail: "A tool that drafts CARE’s social media posts.",
      startedWeek: 6,
      doneWeek: 7,
    },
    {
      id: "church-research",
      title: "Church Research",
      detail: "Met lead pastors and gave the founder their feedback.",
      startedWeek: 7,
      doneWeek: 9,
    },
    {
      id: "ambassadors",
      title: "Ambassador Outreach",
      detail: "Recruiting health and wellness creators to represent CARE.",
      startedWeek: 7,
    },
    {
      id: "hallee",
      title: "HALLEE in Beta",
      detail: "CARE’s AI assistant, released to the team for testing.",
      startedWeek: 9,
      doneWeek: 12,
    },
    {
      id: "final",
      title: "Final Summary",
      detail: "A record of everything the team built this term.",
    },
  ],
  deliverables: [
    {
      id: "marketing-dashboard",
      progress: { 6: 60 },
      title: "Marketing dashboard",
      detail: "An internal CARE tool that drafts social media posts.",
      by: ["connor"],
      startedWeek: 6,
      doneWeek: 7,
      note: "Internal to CARE. Screenshots will be added once CARE shares them.",
    },
    {
      id: "atlas",
      progress: { 6: 50 },
      title: "Atlas",
      detail:
        "One connection that gives the team access to all of CARE’s internal tools.",
      by: ["connor"],
      startedWeek: 6,
      doneWeek: 7,
      note: "Internal to CARE.",
    },
    {
      id: "pastor-video",
      title: "Intro video for church staff",
      detail:
        "Sent to pastors before a first sales call. Introduces CARE for church staff.",
      by: ["merci"],
      startedWeek: 7,
      doneWeek: 7,
      note: "The video file is in Slack and will play here once it is uploaded.",
    },
    {
      id: "church-research",
      progress: { 7: 30, 8: 65 },
      title: "Church research for the founder",
      detail: "Findings and feedback from Merci’s meetings with lead pastors.",
      by: ["merci"],
      startedWeek: 7,
      doneWeek: 9,
    },
    {
      id: "ambassadors",
      progress: { 7: 10, 8: 20 },
      title: "Ambassador program",
      detail:
        "Recruit health and wellness creators to represent CARE on Instagram and TikTok.",
      by: ["iva"],
      startedWeek: 7,
    },
    {
      id: "fitness-plans",
      progress: { 7: 10, 8: 30 },
      title: "Workouts and AI fitness plans",
      detail: "Add workouts and AI-generated fitness plans to the CARE app.",
      by: ["connor"],
      startedWeek: 7,
    },
    {
      id: "hallee",
      progress: { 9: 25, 10: 50, 11: 75 },
      title: "HALLEE",
      detail:
        "CARE’s AI assistant. Users ask it questions about their health and the CARE app.",
      by: ["connor"],
      startedWeek: 11,
      doneWeek: 12,
      note: "Private beta on Apple TestFlight. Not public yet.",
    },
    {
      id: "final-summary",
      title: "Final Summary",
      detail:
        "A record of everything the team built this term, handed to Tevin in the last week.",
    },
  ],
  weeks: [
    {
      n: 1,
      start: "2026-09-12",
      end: "2026-09-18",
      published: "2026-09-18",
      status: "published",
      summary:
        "The team formed and met the founder in Slack. No project work yet.",
      done: [
        "Five students joined: two ACU students and three high school Builder Scholars.",
        "Founder Tevin Lucas joined the team’s Slack channel. The kickoff call is set for Tuesday, Sep 22.",
        "Jake Jadlot joined as project advisor.",
      ],
      wins: [
        "ACU President Connor Champion recognized the project and its founder in ACU’s staff chat.",
      ],
      problems: [],
      concerns: [],
      next: ["Kickoff call with the founder on Tuesday, Sep 22."],
      founderNote: {
        quote:
          "So excited to have y’all on board and can’t wait to get started.",
        by: "Tevin Lucas",
        source: "Slack, Sep 16",
      },
      questions: [
        "Your team met Tevin, the founder, in Slack this week. What was your first impression?",
        "The kickoff call is set for Sept 22. What do you want to ask Tevin?",
        "What do you know about CARE so far?",
      ],
      students: {
        addy: q(
          [
            "Welcomed the team and led introductions.",
            "Set the kickoff call time with the founder.",
          ],
          { messages: 9, lastUpdate: "Sep 16" },
        ),
        connor: q(["Posted his introduction and portfolio."], {
          lastUpdate: "Sep 14",
          messages: 3,
        }),
        merci: q(["Posted her introduction."], {
          lastUpdate: "Sep 14",
          messages: 2,
        }),
        iva: q(["Posted her introduction."], {
          lastUpdate: "Sep 14",
          messages: 3,
        }),
        gavin: q(["Posted his introduction."], {
          lastUpdate: "Sep 13",
          messages: 3,
        }),
      },
      sources: [
        {
          channel: "#the-care-app-ext",
          date: "Sep 13–14",
          by: "Team",
          note: "Introductions",
        },
        {
          channel: "#the-care-app-ext",
          date: "Sep 15–16",
          by: "Jake Oswald, Tevin Lucas",
          note: "Founder welcomed; kickoff set for Sep 22",
        },
        {
          channel: "#the-care-app",
          date: "Sep 16",
          by: "Jake Oswald",
          note: "Shout-out from ACU staff chat",
        },
        {
          channel: "#the-care-app",
          date: "Sep 17",
          by: "Jake Jadlot",
          note: "Advisor introduction",
          url: `${SLACK}/C0BSN5416JE/p1789670700645429`,
        },
      ],
    },
    {
      n: 2,
      start: "2026-09-19",
      end: "2026-09-25",
      published: "2026-09-25",
      status: "published",
      summary:
        "The team held its kickoff call with the founder and received the project scope.",
      done: [
        "Kickoff call with Tevin Lucas on Tuesday, Sep 22.",
        "The team received the project scope: AI marketing and content first, sales to organizations second, data analysis for preventive care third.",
        "Each student shared strengths, interests and weekly hours. The team leader sent one combined summary to the founder.",
        "The founder invited the team to use the CARE app before its public launch.",
      ],
      wins: [
        "The founder chose to place each student inside his own team instead of meeting with them only once a week.",
      ],
      problems: [],
      concerns: [],
      next: [
        "One-on-one calls between the founder and each student, Sep 28–30.",
      ],
      founderNote: {
        quote:
          "Great to meet you yesterday! Wanted to invite y’all to join the app before we launch next week!",
        by: "Tevin Lucas",
        source: "Slack, Sep 23",
      },
      questions: [
        "How did the kickoff call with Tevin go?",
        "What does Tevin want your team to get done this fall?",
        "Which of the three areas of the project fits you best?",
      ],
      students: {
        addy: q(
          [
            "Shared the project scope before the kickoff call.",
            "Sent the founder one summary of everyone’s strengths and availability.",
          ],
          { messages: 8, lastUpdate: "Sep 25" },
        ),
        connor: q(
          [
            "Shared his strengths (AI engineering, product design) and 8–10 hours a week of availability.",
          ],
          { lastUpdate: "Sep 22", messages: 1 },
        ),
        merci: q(
          [
            "Shared her strengths (communications, marketing) and 6–8 hours a week of availability.",
          ],
          { lastUpdate: "Sep 23", messages: 1 },
        ),
        iva: q(
          [
            "Shared her strengths (organization, marketing) and 5–9 hours a week of availability.",
          ],
          { lastUpdate: "Sep 22", messages: 2 },
        ),
        gavin: q(
          [
            "Shared his strengths (research, sales) and 8–13 hours a week of availability.",
          ],
          { lastUpdate: "Sep 22", messages: 1 },
        ),
      },
      sources: [
        {
          channel: "#the-care-app",
          date: "Sep 21",
          by: "Addy Jeffers",
          note: "Project scope shared",
        },
        {
          channel: "#the-care-app",
          date: "Sep 22",
          by: "Jake Jadlot, Jake Oswald",
          note: "Kickoff recap and team structure",
          url: `${SLACK}/C0BSN5416JE/p1790113966755389`,
        },
        {
          channel: "#the-care-app-ext",
          date: "Sep 23",
          by: "Tevin Lucas",
          note: "App invite before launch",
        },
        {
          channel: "#the-care-app-ext",
          date: "Sep 25",
          by: "Addy Jeffers",
          note: "Team summary sent to founder",
        },
      ],
    },
    {
      n: 3,
      start: "2026-09-26",
      end: "2026-10-02",
      published: "2026-10-02",
      status: "published",
      summary: "Students began one-on-one calls with the founder.",
      done: [
        "The founder set a one-on-one schedule with each student for Sep 28–30.",
        "Iva and Merci had their one-on-ones on Monday, Sep 28. Connor’s was moved so he could have the full 30 minutes.",
        "The team started choosing a weekly meeting time.",
      ],
      wins: [],
      problems: [
        "Microsoft Teams settings kept the founder and students in the waiting room, which delayed the Sep 28 calls.",
      ],
      concerns: [],
      next: ["Set a recurring weekly team meeting."],
      questions: [
        "How was your first one-on-one with Tevin?",
        "What role do you think you’ll have on his team?",
        "How many hours a week are you planning to give the project?",
      ],
      students: {
        addy: q(
          [
            "Scheduled the founder’s one-on-ones.",
            "Fixed the meeting invites after a time-zone mix-up.",
          ],
          { messages: 9, lastUpdate: "Oct 2" },
        ),
        connor: q(
          [
            "Started his one-on-one with the founder; it was moved to give it the full 30 minutes.",
          ],
          {
            lastUpdate: "Oct 2",
            messages: 2,
            questions: [
              "Did you get to finish your one-on-one with Tevin?",
              "What role do you think you’ll have on his team?",
              "How many hours a week are you planning to give the project?",
            ],
          },
        ),
        merci: q(
          [
            "Had her one-on-one with the founder.",
            "Caught a time-zone error in the meeting schedule.",
          ],
          { lastUpdate: "Sep 28", messages: 1 },
        ),
        iva: q(["Had her one-on-one with the founder."], {
          lastUpdate: "Sep 28",
          messages: 0,
        }),
        gavin: q(
          [
            "One-on-one with the founder scheduled for Sep 30.",
            "Shared his availability for the weekly meeting.",
          ],
          { lastUpdate: "Oct 2", messages: 1 },
        ),
      },
      sources: [
        {
          channel: "#the-care-app-ext",
          date: "Sep 27",
          by: "Tevin Lucas",
          note: "One-on-one schedule",
        },
        {
          channel: "#the-care-app-ext",
          date: "Sep 28",
          by: "Addy Jeffers, Tevin Lucas, Merci Wymore",
          note: "One-on-ones and Teams waiting room problem",
        },
        {
          channel: "#the-care-app",
          date: "Oct 2",
          by: "Team",
          note: "Weekly meeting time",
        },
      ],
    },
    {
      n: 4,
      start: "2026-10-03",
      end: "2026-10-09",
      published: "2026-10-09",
      status: "published",
      noChange: true,
      summary:
        "No new project work was reported in Slack this week. The team set its weekly meeting for Tuesdays at 4 pm CT.",
      done: [
        "Weekly team meeting set for Tuesdays at 4 pm CT. The recurring invite went out Oct 6.",
      ],
      wins: [],
      problems: [],
      concerns: ["No new project work was reported in Slack this week."],
      next: ["First weekly team meeting on Tuesday, Oct 13."],
      questions: [
        "Your team set its weekly meeting for Tuesdays at 4 pm. Does that time work for you?",
        "Have you heard from Tevin since your one-on-one?",
        "What are you working on for CARE right now?",
      ],
      students: {
        addy: q(["Sent the recurring weekly meeting invite."], {
          messages: 3,
          lastUpdate: "Oct 6",
        }),
        connor: none({ lastUpdate: "Oct 2" }),
        merci: none({ lastUpdate: "Sep 28", messages: 1 }),
        iva: none({ lastUpdate: "Sep 28", messages: 1 }),
        gavin: none({ lastUpdate: "Oct 2" }),
      },
      sources: [
        {
          channel: "#the-care-app",
          date: "Oct 4–6",
          by: "Addy Jeffers, Jake Oswald",
          note: "Weekly meeting set",
        },
      ],
    },
    {
      n: 5,
      start: "2026-10-10",
      end: "2026-10-16",
      published: "2026-10-16",
      status: "published",
      noChange: true,
      summary:
        "No new project work was reported in Slack this week. The weekly meeting was held on Tuesday, Oct 13.",
      done: ["The weekly team meeting was held on Tuesday, Oct 13."],
      wins: [],
      problems: [],
      concerns: [
        "No new project work was reported in Slack this week.",
        "Three weeks have passed without a work update in Slack. Students work with CARE in Microsoft Teams, which this report cannot see.",
      ],
      next: [],
      questions: [
        "How did your first Tuesday team meeting go?",
        "Addy ran the meeting while traveling. What did the team decide to work on?",
        "Who do you go to when you get stuck?",
      ],
      students: {
        addy: q(["Ran the Oct 13 team meeting while traveling."], {
          messages: 2,
          lastUpdate: "Oct 13",
        }),
        connor: none({ lastUpdate: "Oct 2" }),
        merci: none({ lastUpdate: "Sep 28" }),
        iva: none({ lastUpdate: "Sep 28" }),
        gavin: none({ lastUpdate: "Oct 2" }),
      },
      sources: [
        {
          channel: "#the-care-app-ext",
          date: "Oct 13",
          by: "Addy Jeffers",
          note: "Meeting reminder",
        },
      ],
    },
    {
      n: 6,
      start: "2026-10-17",
      end: "2026-10-23",
      published: "2026-10-23",
      status: "published",
      summary:
        "One student left the team and a new Builder Scholar joined. The founder gave the team shared company accounts.",
      done: [
        "Mackenzie Kendall, a senior at Jupiter Christian School, joined on Oct 20 after her first project was moved to spring.",
        "The founder set up a shared CARE account so the team can use CARE’s Microsoft Teams, Outlook, Figma and Dropbox.",
      ],
      wins: [],
      problems: [
        "Gavin Bebee stepped down from the team on Oct 19.",
        "The shared account needs a code sent to one phone to sign in. Merci is working out how everyone can get in.",
      ],
      concerns: [],
      next: ["Everyone signs in to the shared CARE account."],
      questions: [
        "Have you been able to sign in to CARE’s company accounts?",
        "Who on CARE’s staff are you working with?",
        "How is the team doing with the change in members?",
      ],
      students: {
        addy: q(
          [
            "Checked in with the team.",
            "Asked everyone to sign in to the shared CARE account.",
          ],
          { messages: 5, lastUpdate: "Oct 23" },
        ),
        connor: none({ lastUpdate: "Oct 2" }),
        merci: q(
          [
            "Tested the shared account sign-in and proposed a way for everyone to get the code.",
          ],
          { lastUpdate: "Oct 21", messages: 2 },
        ),
        iva: q(["Planned to sign in to the shared account."], {
          lastUpdate: "Oct 21",
          messages: 1,
        }),
        mackenzie: none({
          lastUpdate: "Oct 20",
          messages: 1,
          did: ["Joined the team and introduced herself."],
          status: "active",
          missed: ["Oct 20 meeting (practice; told the team that day)"],
        }),
        gavin: { status: "left", did: [], messages: 0 },
      },
      sources: [
        {
          channel: "#the-care-app",
          date: "Oct 20",
          by: "Jake Oswald",
          note: "Team change",
          url: `${SLACK}/C0BSN5416JE`,
        },
        {
          channel: "#the-care-app-ext",
          date: "Oct 20",
          by: "Tevin Lucas",
          note: "Shared CARE account",
        },
        {
          channel: "#the-care-app",
          date: "Oct 21–23",
          by: "Addy Jeffers, Merci Wymore, Iva Garza",
          note: "Sign-in problem",
        },
      ],
    },
    {
      n: 7,
      start: "2026-10-24",
      end: "2026-10-30",
      published: "2026-10-30",
      status: "published",
      summary:
        "The first full round of updates. Connor finished a tool that drafts CARE’s social media posts. Merci started meeting with pastors and made an intro video for church staff. Iva started contacting possible ambassadors.",
      done: [
        "Connor finished CARE’s marketing dashboard, which creates social media posts, and built Atlas, one connection to all of CARE’s internal tools.",
        "Merci met with the founder and was connected to his list of pastors. She set up meetings with several lead pastors.",
        "Merci made the intro video CARE sends to pastors before a sales call.",
        "Iva began contacting possible social media ambassadors and studying what works for other brands.",
        "Addy started a weekly written check-in: what each student did, what is blocking them, and what they will do next.",
      ],
      wins: [],
      problems: [
        "Many possible ambassadors do not list an email address, which slows outreach.",
        "Merci does not yet have all the sales materials she needs for pastor meetings.",
      ],
      concerns: [],
      next: [
        "Connor: add workouts and AI fitness plans to CARE.",
        "Merci: more intro calls with pastors.",
      ],
      questions: [
        "What did pastors say when they first heard about CARE?",
        "Have you seen the tool Connor built that writes CARE’s social posts?",
        "What has surprised you most about working inside a startup?",
      ],
      students: {
        addy: q(
          [
            "Started a weekly written check-in for the team.",
            "Collected everyone’s updates before the Tuesday meeting.",
          ],
          { messages: 3, lastUpdate: "Oct 27" },
        ),
        connor: {
          status: "standout",
          did: [
            "Finished CARE’s marketing dashboard, which creates social media posts.",
            "Built Atlas, one connection to all of CARE’s internal tools.",
          ],
          assigned: [
            {
              task: "Next: add workouts and AI fitness plans to CARE",
              done: null,
            },
          ],
          standout: "Shipped two internal tools for CARE this week.",
          lastUpdate: "Oct 27",
          messages: 1,
          questions: [
            "How does your marketing dashboard work, and who at CARE uses it?",
            "What is Atlas, and why does the team need it?",
            "How is adding workouts and AI fitness plans going?",
          ],
        },
        merci: {
          status: "standout",
          did: [
            "Met with the founder and was connected to his list of pastors.",
            "Set up meetings with several lead pastors.",
            "Made the intro video CARE sends to pastors.",
          ],
          standout: "Opened CARE’s first conversations with churches.",
          lastUpdate: "Oct 29",
          messages: 3,
          questions: [
            "How did your first meetings with pastors go?",
            "How do you start a sales call with a pastor?",
            "How did you make the intro video for church staff?",
          ],
        },
        iva: q(
          [
            "Contacted possible social media ambassadors.",
            "Researched social media content that works for other brands.",
          ],
          {
            lastUpdate: "Oct 27",
            messages: 1,
            questions: [
              "How are you choosing which creators to reach out to?",
              "Has any creator written back yet?",
              "How are you finding contact info for creators who don’t list an email?",
            ],
          },
        ),
        mackenzie: none({
          lastUpdate: "Oct 20",
          questions: [
            "How are your first two weeks on the CARE team going?",
            "What part of CARE’s work have you been given?",
            "Who on the team have you talked with so far?",
          ],
        }),
      },
      sources: [
        {
          channel: "#the-care-app",
          date: "Oct 27",
          by: "Addy Jeffers",
          note: "Check-in format",
        },
        {
          channel: "#the-care-app",
          date: "Oct 27",
          by: "Connor Dore",
          note: "Marketing dashboard, Atlas",
        },
        {
          channel: "#the-care-app",
          date: "Oct 27",
          by: "Merci Wymore, Iva Garza",
          note: "Pastor meetings; ambassador outreach",
        },
        {
          channel: "DM with Jake Oswald",
          date: "Oct 26, Oct 29",
          by: "Merci Wymore",
          note: "Founder call; pastor intro video",
          url: `${SLACK}/D0CCD2Z3789/p1793298028107009`,
        },
      ],
    },
    {
      n: 8,
      start: "2026-10-31",
      end: "2026-11-06",
      published: "2026-11-06",
      status: "published",
      summary:
        "A light week. Jake Oswald shared an influencer outreach guide for the ambassador program. Connor missed the Tuesday meeting and told the team ahead of time.",
      done: [
        "Jake Oswald shared an influencer outreach guide for the ambassador program.",
        "Connor offered to walk Iva through the marketing dashboard and Atlas.",
      ],
      wins: [],
      problems: [],
      concerns: ["Little new work was posted this week."],
      next: ["Iva uses the outreach guide to contact creators."],
      questions: [
        "Jake sent the team a guide for reaching influencers. Have you looked at it?",
        "Has anyone on the team started using Connor’s marketing dashboard?",
        "What is the team focused on next?",
      ],
      students: {
        addy: none({ lastUpdate: "Oct 27" }),
        connor: q(
          ["Offered to train Iva on the marketing dashboard and Atlas."],
          {
            lastUpdate: "Nov 3",
            messages: 1,
            missed: ["Nov 3 meeting (told the team ahead of time)"],
          },
        ),
        merci: none({ lastUpdate: "Oct 29" }),
        iva: none({
          lastUpdate: "Oct 27",
          assigned: [
            {
              task: "Use the influencer outreach guide for ambassador outreach",
              done: null,
            },
          ],
          questions: [
            "Have you had a chance to use the influencer outreach guide Jake sent?",
            "Has any creator written back yet?",
            "What kind of creator would be the best fit for CARE?",
          ],
        }),
        mackenzie: none({ lastUpdate: "Oct 20" }),
      },
      sources: [
        {
          channel: "#the-care-app",
          date: "Nov 3",
          by: "Connor Dore, Jake Oswald",
          note: "Absence; outreach guide",
        },
      ],
    },
    {
      n: 9,
      start: "2026-11-07",
      end: "2026-11-13",
      published: "2026-11-13",
      status: "published",
      summary:
        "Merci gave the founder her findings from pastor meetings. Churches are pushing back, and her role is now to help shape a version of CARE for church staff. Connor is recruiting testers for new CARE features.",
      done: [
        "Merci met with the founder on Nov 9 and delivered research and feedback from her pastor meetings.",
        "Connor asked the team for their CARE sign-in emails so they can test new features before release.",
        "Addy asked every student to download the CARE app.",
      ],
      wins: [
        "The founder is using the team’s church research to decide what to build for church staff.",
      ],
      problems: ["Churches pushed back on CARE as it is offered today."],
      concerns: [],
      next: [
        "Merci: work with the founder on a version of CARE for church staff.",
        "Team: test new CARE features.",
      ],
      questions: [
        "What did pastors push back on about CARE?",
        "Have you downloaded the CARE app yet? What do you think of it?",
        "What are you learning about how a startup makes decisions?",
      ],
      students: {
        addy: q(
          ["Asked every student to download the CARE app and shared the link."],
          { lastUpdate: "Nov 10", messages: 3 },
        ),
        connor: q(
          ["Recruited teammates to test new CARE features before release."],
          {
            lastUpdate: "Nov 8",
            messages: 1,
            questions: [
              "Which new CARE features are you testing?",
              "How many teammates signed up to test?",
              "What are you building for CARE next?",
            ],
          },
        ),
        merci: {
          status: "standout",
          did: [
            "Delivered research and feedback from her pastor meetings to the founder.",
            "Took on a new role: shaping a version of CARE for church staff.",
          ],
          standout: "Her research is shaping what CARE builds for churches.",
          lastUpdate: "Nov 10",
          messages: 1,
          missed: ["Nov 10 meeting (travel; told the team that day)"],
          questions: [
            "How did it go when you shared your pastor research with Tevin?",
            "What did pastors push back on?",
            "I saw you missed Tuesday’s team meeting while traveling. Did you catch up with the team?",
          ],
        },
        iva: none({ lastUpdate: "Oct 27" }),
        mackenzie: {
          status: "flag",
          did: [],
          messages: 0,
          lastUpdate: "Oct 20",
          flag: "No work update since joining on Oct 20 (3 weeks). Needs to be re-engaged.",
          questions: [
            "How’s your project going? I noticed you haven’t posted an update to your team since you joined.",
            "What have you been asked to work on for CARE?",
            "Is anything getting in the way?",
          ],
        },
      },
      sources: [
        {
          channel: "#the-care-app",
          date: "Nov 8",
          by: "Connor Dore",
          note: "Tester recruitment",
        },
        {
          channel: "#the-care-app",
          date: "Nov 10",
          by: "Merci Wymore",
          note: "Pastor research delivered; new role",
          url: `${SLACK}/C0BSN5416JE/p1794336177229589`,
        },
        {
          channel: "#the-care-app",
          date: "Nov 10",
          by: "Addy Jeffers, Jake Oswald",
          note: "App download",
        },
      ],
    },
    {
      n: 10,
      start: "2026-11-14",
      end: "2026-11-20",
      published: "2026-11-20",
      status: "published",
      noChange: true,
      summary:
        "No new project work was reported in Slack this week. The Tuesday meeting was held on Nov 17.",
      done: ["The weekly team meeting was held on Tuesday, Nov 17."],
      wins: [],
      problems: ["The team leader had trouble joining the Nov 17 call."],
      concerns: ["No new project work was reported in Slack this week."],
      next: [],
      questions: [
        "Addy had trouble getting onto Tuesday’s call. Did the meeting still happen?",
        "Have you tried the new CARE features Connor asked the team to test?",
        "What’s your next task for CARE?",
      ],
      students: {
        addy: none({ lastUpdate: "Nov 10", messages: 1 }),
        connor: none({ lastUpdate: "Nov 8" }),
        merci: none({ lastUpdate: "Nov 10" }),
        iva: {
          status: "flag",
          did: [],
          messages: 0,
          lastUpdate: "Oct 27",
          flag: "No work update since Oct 27 (3 weeks). Needs to be re-engaged.",
          questions: [
            "How’s ambassador outreach going? I noticed you haven’t posted an update to your team since Oct 27.",
            "Has any creator agreed to be an ambassador?",
            "Is anything getting in the way?",
          ],
        },
        mackenzie: {
          status: "flag",
          did: [],
          messages: 0,
          lastUpdate: "Oct 20",
          flag: "No work update since joining on Oct 20 (4 weeks). Needs to be re-engaged.",
        },
      },
      featured: "adoption-is-an-option",
      sources: [
        {
          channel: "#the-care-app-ext",
          date: "Nov 17",
          by: "Addy Jeffers",
          note: "Trouble joining",
        },
      ],
    },
    {
      n: 11,
      start: "2026-11-21",
      end: "2026-11-27",
      published: "2026-11-27",
      status: "published",
      summary:
        "Thanksgiving week. No team meeting. Every student was asked to test HALLEE, Connor’s AI assistant for CARE, over the break.",
      done: [],
      wins: [],
      problems: [],
      concerns: ["No team meeting this week because of Thanksgiving."],
      next: ["HALLEE testing over the break."],
      questions: [
        "Have you tried HALLEE over the break? What did you ask it?",
        "What feedback will you give Connor?",
        "What do you want to finish before the term ends?",
      ],
      students: {
        addy: q(["Assigned the team to test HALLEE over the break."], {
          lastUpdate: "Nov 23",
          messages: 1,
        }),
        connor: none({ lastUpdate: "Nov 8", messages: 1 }),
        merci: none({
          lastUpdate: "Nov 10",
          assigned: [
            { task: "Test HALLEE and send Connor feedback", done: null },
          ],
        }),
        iva: {
          status: "flag",
          did: [],
          messages: 0,
          lastUpdate: "Oct 27",
          assigned: [
            { task: "Test HALLEE and send Connor feedback", done: null },
          ],
          flag: "No work update since Oct 27 (4 weeks). Needs to be re-engaged.",
        },
        mackenzie: {
          status: "flag",
          did: [],
          messages: 0,
          lastUpdate: "Oct 20",
          assigned: [
            { task: "Test HALLEE and send Connor feedback", done: null },
          ],
          flag: "No work update since joining on Oct 20 (5 weeks). Needs to be re-engaged.",
        },
      },
      featured: "velora",
      sources: [
        {
          channel: "#the-care-app",
          date: "Nov 23",
          by: "Addy Jeffers",
          note: "No meeting; HALLEE testing",
          url: `${SLACK}/C0BSN5416JE/p1795450204718689`,
        },
      ],
    },
    {
      n: 12,
      start: "2026-11-28",
      end: "2026-12-04",
      published: "2026-12-04",
      status: "published",
      // SAMPLE DATA for layout review only (week 12 is the week readers land on). Nothing below is real.
      meetings: [
        {
          kind: "internal",
          sample: true,
          date: "2026-12-01",
          time: "4:00 PM CT",
          minutes: 40,
          summary:
            "The team reviewed the ambassador outreach list, checked progress on the HALLEE beta and planned which churches to follow up with before the term ends.",
          attended: [
            "Jake Oswald",
            "Addy Jeffers",
            "Connor Dore",
            "Merci Wymore",
            "Iva Garza",
          ],
          absent: ["Mackenzie Kendall"],
        },
        {
          kind: "external",
          sample: true,
          date: "2026-12-03",
          time: "11:00 AM CT",
          minutes: 30,
          summary:
            "Tevin walked through the latest HALLEE build with the students, gave feedback on the church research and asked for a short list of ambassadors to contact first.",
          attended: [
            "Tevin Lucas",
            "Jake Oswald",
            "Addy Jeffers",
            "Connor Dore",
            "Merci Wymore",
            "Mackenzie Kendall",
          ],
          absent: ["Iva Garza"],
        },
      ],
      summary:
        "Connor released HALLEE, CARE’s AI assistant, to the whole team on Apple TestFlight.",
      done: [
        "HALLEE is live for every team member on TestFlight. Testers can ask it questions about their health and the CARE app.",
      ],
      wins: [],
      problems: [],
      concerns: [
        "Three of the four high school students have not posted a work update in at least three weeks.",
      ],
      next: [
        "Everyone tests HALLEE and sends Connor feedback.",
        "Final summary for the founder, due the last week of the term.",
      ],
      questions: [
        "Have you tried HALLEE yet? What did you ask it?",
        "What will your team hand Tevin at the end of the term?",
        "What part of your work this term are you proudest of?",
      ],
      students: {
        addy: none({ lastUpdate: "Nov 23" }),
        connor: {
          status: "standout",
          did: [
            "Released HALLEE on TestFlight to the whole team.",
            "Asked teammates to test it and report what works and what breaks.",
          ],
          standout: "Took HALLEE from development to testing.",
          lastUpdate: "Dec 1",
          messages: 1,
          questions: [
            "What can HALLEE do today?",
            "What feedback have testers given you so far?",
            "What does HALLEE need before it’s released to the public?",
          ],
        },
        merci: {
          status: "flag",
          did: [],
          messages: 0,
          lastUpdate: "Nov 10",
          assigned: [
            { task: "Test HALLEE and send Connor feedback", done: null },
          ],
          flag: "No work update since Nov 10 (3 weeks). Needs to be re-engaged.",
          questions: [
            "How’s the church staff version of CARE coming along? I noticed you haven’t posted an update to your team since Nov 10.",
            "Have you had a chance to test HALLEE?",
            "Is anything getting in the way?",
          ],
        },
        iva: {
          status: "flag",
          did: [],
          messages: 0,
          lastUpdate: "Oct 27",
          assigned: [
            { task: "Test HALLEE and send Connor feedback", done: null },
          ],
          flag: "No work update since Oct 27 (5 weeks). Needs to be re-engaged.",
        },
        mackenzie: {
          status: "flag",
          did: [],
          messages: 0,
          lastUpdate: "Oct 20",
          assigned: [
            { task: "Test HALLEE and send Connor feedback", done: null },
          ],
          flag: "No work update since joining on Oct 20 (6 weeks). Needs to be re-engaged.",
        },
      },
      featured: "athletes-ocean",
      sources: [
        {
          channel: "#the-care-app",
          date: "Dec 1",
          by: "Connor Dore",
          note: "HALLEE on TestFlight",
          url: `${SLACK}/C0BSN5416JE/p1796187827335559`,
        },
      ],
    },
    {
      n: 13,
      start: "2026-12-05",
      end: "2026-12-11",
      published: "2026-12-11",
      status: "draft",
      noChange: true,
      summary:
        "No new project work has been reported in Slack this week so far. Iva missed the Dec 8 meeting and told the team ahead of time.",
      // SAMPLE DATA so the Meetings layout can be reviewed. Only the Dec 8 date and Iva's
      // absence are real (from Slack); times, lengths, summaries and the external call are
      // placeholders. Remove `sample: true` and the made-up fields once real calls are synced.
      meetings: [
        {
          kind: "internal",
          sample: true,
          date: "2026-12-08",
          time: "4:00 PM CT",
          minutes: 45,
          summary:
            "The team walked through HALLEE beta feedback, split the remaining church follow-ups between Merci and Mackenzie, and agreed on what goes in the final summary deck.",
          attended: [
            "Jake Oswald",
            "Addy Jeffers",
            "Connor Dore",
            "Merci Wymore",
            "Mackenzie Kendall",
          ],
          absent: ["Iva Garza"],
        },
        {
          kind: "external",
          sample: true,
          date: "2026-12-09",
          time: "11:00 AM CT",
          minutes: 30,
          summary:
            "Tevin reviewed the HALLEE beta with the students, asked for two changes to onboarding and set the date for the final hand-off of the ambassador and church research work.",
          attended: [
            "Tevin Lucas",
            "Jake Oswald",
            "Addy Jeffers",
            "Connor Dore",
            "Merci Wymore",
          ],
          absent: ["Iva Garza", "Mackenzie Kendall"],
        },
      ],
      done: [],
      wins: [],
      problems: [],
      concerns: [
        "No new project work has been reported in Slack this week so far.",
        "Three of the four high school students have not posted a work update in at least four weeks.",
        "One week remains in the term and the final summary for the founder has not been started.",
      ],
      next: ["Final summary for the founder."],
      questions: [
        "One week is left in the term. What will your team hand Tevin?",
        "Did you get a chance to test HALLEE?",
        "What part of your work this term are you proudest of?",
      ],
      students: {
        addy: none({ lastUpdate: "Nov 23", messages: 1 }),
        connor: none({ lastUpdate: "Dec 1" }),
        merci: {
          status: "flag",
          did: [],
          messages: 0,
          lastUpdate: "Nov 10",
          flag: "No work update since Nov 10 (4 weeks). Needs to be re-engaged.",
        },
        iva: {
          status: "flag",
          did: [],
          messages: 1,
          lastUpdate: "Oct 27",
          missed: ["Dec 8 meeting (volunteering; told the team that day)"],
          flag: "No work update since Oct 27 (6 weeks). Needs to be re-engaged.",
        },
        mackenzie: {
          status: "flag",
          did: [],
          messages: 0,
          lastUpdate: "Oct 20",
          flag: "No work update since joining on Oct 20 (7 weeks). Needs to be re-engaged.",
        },
      },
      sources: [
        {
          channel: "#the-care-app",
          date: "Dec 8",
          by: "Iva Garza",
          note: "Absence",
        },
      ],
    },
  ],
};
