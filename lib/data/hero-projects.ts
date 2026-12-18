/**
 * What the home page hero shows beside a project's photos when its card is
 * hovered: one sentence on the company, one on what BUILD did for it, and the
 * disciplines the work used. Drawn from the readouts' project notes
 * (lib/readouts/featured.ts) and the portfolio records.
 *
 * `draft: true` marks a project whose student work isn't on record yet: its
 * "did" line is a placeholder and its disciplines are a first guess for Jake to
 * correct.
 */
export type HeroProject = { about: string; did: string; disciplines: string[]; draft?: boolean }

const SPRING = 'A student team starts in spring 2027.'
const TBD = 'Details on the student work are coming soon.'

export const HERO_PROJECTS: Record<string, HeroProject> = {
  'Adoption Is An Option': {
    about: 'A nonprofit that promotes adoption.',
    did: 'Students built a working demo of a TikTok ad competition for its awareness campaign and filmed its promo video.',
    disciplines: ['Software Dev', 'Video', 'Marketing'],
  },
  Velora: {
    about: 'An AI Bible app that follows along during sermons.',
    did: 'Students filmed and edited about ten short ads, tested the beta and built an outreach list for the founder.',
    disciplines: ['Video', 'Testing', 'Sales'],
  },
  'Athletes Ocean': {
    about: 'Online courses taught by athletes.',
    did: 'Students wrote 132 instructor bios and set up tracking that traces every sign-up to its source.',
    disciplines: ['Content', 'Analytics', 'Marketing'],
  },
  Burlebo: {
    about: 'An outdoor lifestyle brand from Austin, Texas, making apparel for the field and for everyday wear.',
    did: SPRING,
    disciplines: ['Marketing', 'Branding', 'Strategy'],
    draft: true,
  },
  'Regent Bank': {
    about: 'A community bank for people and businesses.',
    did: 'Students built a hub for the bank’s leaders, wrote a 37-page campus ambassador playbook and designed its social stories.',
    disciplines: ['Software Dev', 'Strategy', 'Social Media'],
  },
  'Venture Forge': {
    about: 'A summit of investors, founders and business leaders in Austin.',
    did: 'Students filmed the 2026 summit, run its social channels and built its new website.',
    disciplines: ['Video', 'Social Media', 'Web Design'],
  },
  Minneoats: {
    about: 'Minnesota-made specialty oatmeal and granola.',
    did: 'Students researched new ways for the brand to grow and presented their findings to the founders.',
    disciplines: ['Research', 'Strategy'],
  },
  Tektones: {
    about: 'Building sets that bring Bible stories to life.',
    did: 'Students filmed build videos, called warm leads and reached out to influencers to feature the sets.',
    disciplines: ['Video', 'Sales', 'Influencer Marketing'],
  },
  HeavyTech: {
    about: 'Hybrid and electric construction machines, built in Indiana.',
    did: 'Students rebuilt the website around 3D models of the machines, wrote a market study and planned its social media.',
    disciplines: ['Web Design', '3D', 'Research', 'Social Media'],
  },
  Launch: {
    about: 'An app where kids five and up build real games by describing them.',
    did: 'Students run the brand and the ads, and their ad tests picked four clear winners.',
    disciplines: ['Branding', 'Paid Ads', 'Analytics'],
  },
  'Life Time': {
    about: 'Athletic country clubs aiming to triple how many they build each year.',
    did: 'Students built AI tools that find a new club’s building codes and check new drawings.',
    disciplines: ['AI', 'Software Dev', 'Research'],
  },
  Evergreen: {
    about: 'A human-first job search platform.',
    did: 'Students ran customer discovery, researched the job search market and wrote a go-to-market strategy.',
    disciplines: ['Research', 'Marketing', 'Strategy'],
  },
  Baxo: {
    about: 'AI performance reviews and feedback for teams.',
    did: 'Students ran design quality checks, delivered a go-to-market review and researched the market to sharpen its positioning.',
    disciplines: ['UX/UI', 'Strategy', 'Research'],
  },
  TourCaddy: {
    about: 'A hands-free golf ball dispenser.',
    did: 'Students ran event launches and Meta ads, researched manufacturing in China and built a voice-to-text lead tool.',
    disciplines: ['Strategy', 'Marketing', 'Research', 'AI'],
  },
  Unify: {
    about: 'Software that brings a church’s or nonprofit’s donors, volunteers, grants and website into one platform.',
    did: 'Built in the studio as a joint venture, it won the $20K Agentic Track at the Gloo Hackathon.',
    disciplines: ['AI', 'Software Dev', 'UX/UI'],
  },
  YouVersion: {
    about: 'Free Bible apps that help people read the Bible every day.',
    did: SPRING,
    disciplines: ['Marketing', 'Research', 'Strategy'],
    draft: true,
  },
  Stratofied: {
    about: 'A student loan marketplace that aims to make student lending more transparent.',
    did: SPRING,
    disciplines: ['Research', 'Strategy', 'Marketing'],
    draft: true,
  },
  HeyZoe: {
    about: 'Software for longevity and regenerative medicine clinics.',
    did: TBD,
    disciplines: ['Marketing', 'Research', 'Sales'],
    draft: true,
  },
  Array: {
    about: 'Field apps that capture inspection data on site and turn it into reports.',
    did: TBD,
    disciplines: ['Marketing', 'Research', 'Sales'],
    draft: true,
  },
  'Bible Memory Project': {
    about: 'Bracelets and devotionals that help you memorize a new Bible verse each week.',
    did: SPRING,
    disciplines: ['Marketing', 'Social Media', 'Branding'],
    draft: true,
  },
  'Square Cow Movers': {
    about: 'A family-owned Texas moving company known as “Movers with Manners.”',
    did: 'A student worked on its first project with the team this fall.',
    disciplines: ['Marketing', 'Research', 'Strategy'],
    draft: true,
  },
  Nidus: {
    about: 'AI-powered robots for American defense manufacturing.',
    did: TBD,
    disciplines: ['Research', 'Strategy', 'Sales'],
    draft: true,
  },
  Overflow: {
    about: 'Giving software for churches and nonprofits, from card and ACH to stock, crypto and DAF gifts.',
    did: TBD,
    disciplines: ['Marketing', 'Research', 'Sales'],
    draft: true,
  },
  'The Care App': {
    about: 'A wellness app for the whole person: body, mind, relationships and spirit.',
    did: 'Students built HALLEE, the app’s AI assistant, and a creator ambassador program.',
    disciplines: ['AI', 'Software Dev', 'Marketing'],
  },
  'Waterside by Ulteum': {
    about: 'A luxury residential development on Gull Lake, Minnesota.',
    did: 'The studio built its investor deck and website.',
    disciplines: ['Design', 'Web Design', 'Strategy'],
  },
  PermCap: {
    about: 'An investment office for families and institutions.',
    did: TBD,
    disciplines: ['Research', 'Strategy'],
    draft: true,
  },
  Turn: {
    about: 'Software that runs apartment turnovers, from move-out to move-in.',
    did: 'Students worked on its brand and product design.',
    disciplines: ['Branding', 'UX/UI', 'Software Dev'],
  },
  ShareYourStory: {
    about: 'A publisher that helps leaders write and publish their books.',
    did: TBD,
    disciplines: ['Marketing', 'Content', 'Research'],
    draft: true,
  },
  'Noble Joe Coffee': {
    about: 'An Austin coffee company that serves from a restored 1947 truck.',
    did: TBD,
    disciplines: ['Marketing', 'Branding', 'Content'],
    draft: true,
  },
  Fundify: {
    about: 'An app that invests a set amount each month into vetted startups.',
    did: TBD,
    disciplines: ['Marketing', 'Research', 'Content'],
    draft: true,
  },
  Gloo: {
    about: 'A technology platform for churches and ministries, with applied AI.',
    did: 'ACU students won its AI Hackathon two years running, and Gloo partners on the pitch competition.',
    disciplines: ['AI', 'Software Dev', 'Pitching'],
    draft: true,
  },
  Importal: {
    about: 'Software that helps companies import goods and stay compliant with customs.',
    did: TBD,
    disciplines: ['Research', 'Sales', 'Marketing'],
    draft: true,
  },
  Poetic: {
    about: 'AI that turns complex business processes into software that runs like code.',
    did: TBD,
    disciplines: ['Research', 'Strategy', 'Software Dev'],
    draft: true,
  },
  'Museum of the Bible': {
    about: 'A museum in Washington, D.C. that invites people to engage with the history, narrative and impact of the Bible.',
    did: TBD,
    disciplines: ['Marketing', 'Content', 'Strategy'],
    draft: true,
  },
  vDNA: {
    about: 'A digital identity protocol that registers a person’s face and voice, so they’re paid when AI uses their likeness.',
    did: 'Students worked on its research, strategy and software in spring 2026.',
    disciplines: ['Research', 'Strategy', 'Software Dev'],
  },
  'The Golf House': {
    about: 'An indoor golf simulator club in Midlothian, Texas.',
    did: TBD,
    disciplines: ['Marketing', 'Web Design', 'Content'],
    draft: true,
  },
  Crowdi: {
    about: 'Ads made by the crowd and funded by the crowd, run on TikTok.',
    did: 'Built in the studio; its first ad, The Girl in the Middle, ran for Adoption Is An Option.',
    disciplines: ['Software Dev', 'Video', 'Marketing'],
  },
  Redlin: {
    about: 'AI QA/QC for architecture teams: it checks drawing sets and fills in code reviews.',
    did: 'Built in the studio, and in development now.',
    disciplines: ['AI', 'Software Dev', 'Design'],
  },
}
