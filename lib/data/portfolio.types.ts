// Portfolio slide deck data model.
//
// One project = one slide. Slug is the stable identity (URL ?slide=<slug>).
// Reorder via .order without breaking shared links.

/** Form keys from the ACU site's Cortex forms; kept as a string here until BUILD Ventures has its own. */
type SiteFormKey = string

export type ArtifactKind = 'image' | 'video' | 'youtube' | 'iframe' | 'none'

interface BaseArtifact {
  kind: ArtifactKind
  /** Visible caption shown under the artifact in Atelier. */
  caption?: string
}

export interface ImageArtifact extends BaseArtifact {
  kind: 'image'
  src: string
  width: number
  height: number
  alt: string
  /**
   * 'screenshot' (default): full-bleed in the bronze-framed card.
   * 'logo': centered on a cream tile with generous padding — for brand marks
   * that need a light backdrop to read against the navy slide half.
   */
  presentation?: 'screenshot' | 'logo'
}

export interface VideoArtifact extends BaseArtifact {
  kind: 'video'
  src: string
  /** Poster fallback. Also used when prefers-reduced-motion suppresses autoplay. */
  poster?: string
  /** Required for layout reservation. */
  aspectRatio: number
  alt: string
}

export interface YouTubeArtifact extends BaseArtifact {
  kind: 'youtube'
  videoId: string
  /** Thumbnail for lite-youtube click-to-load. Defaults to hqdefault. */
  thumbnail?: string
  alt: string
}

export interface IframeArtifact extends BaseArtifact {
  kind: 'iframe'
  src: string
  /** Defaults to 'allow-scripts allow-same-origin'. */
  sandbox?: string
  /** Permissions-policy allow attribute. */
  allow?: string
  aspectRatio: number
  alt: string
}

export interface NoArtifact {
  kind: 'none'
}

export type Artifact =
  | ImageArtifact
  | VideoArtifact
  | YouTubeArtifact
  | IframeArtifact
  | NoArtifact

export interface Project {
  kind: 'project'
  /** URL-safe identifier. STABLE across reorders. Appears in ?slide=<slug>. */
  slug: string
  /** Client / partner brand. Appears in eyebrow. */
  client: string
  /** Display title. Set in Futura Condensed Extra Bold. */
  title: string
  year: number
  /** 1–3 sentences. Plain text. */
  blurb: string
  /** Optional discipline tags. */
  disciplines?: string[]
  /** Student team who built the project. Renders as a "Built by" byline. */
  students?: string[]
  /** Outbound product/case-study URL. CTA is hidden when omitted. */
  caseStudyHref?: string
  /** Defaults to "Visit Site →". */
  caseStudyLabel?: string
  artifact: Artifact
  /** Display order. Reorderable freely — slug is the identity. */
  order: number
  /** When true, the project is excluded from the deck without deleting its
   *  data — useful for short-listing the showcase without losing roster /
   *  blurb info. Set to true to hide; remove or set false to bring back. */
  hidden?: boolean
}

// ─── Intro slides ────────────────────────────────────────────────────────────
// Three slides at the front of the deck that frame the program for partners /
// donors before the project slides. Museum-wall editorial treatment: cream
// field, navy ink, bronze used once per slide as a single quiet mark.

interface BaseIntroSlide {
  slug: string
  order: number
  /** Small monospace eyebrow shown above the title. */
  eyebrow: string
  /** Big serif display title. */
  title: string
  /** One short paragraph of body copy under the title. */
  blurb: string
  /** Optional secondary line under the blurb. */
  subtitle?: string
}

export interface Capability {
  /** Short capability name, e.g. "Research". */
  label: string
  /** One-line description of what the team delivers. */
  description: string
}

/**
 * Opening slide — merges the old "program" and "for students" slides into a
 * single manifesto: headline, lede, and the six capabilities as a hairline
 * editorial index.
 */
export interface IntroOpenerSlide extends BaseIntroSlide {
  kind: 'intro-opener'
  capabilities: Capability[]
  /** Optional shorter eyebrow shown only on mobile — the desktop `eyebrow` can
   *  be too long for a narrow screen. Falls back to `eyebrow` when unset. */
  eyebrowMobile?: string
  /** Celebration confetti bursts flanking the headline (e.g. the Builder
   *  Scholars "Congratulations" opener). Fires each time the slide opens. */
  confetti?: boolean
  /** When true, mobile renders each title line as its own block with a small
   *  gap between them (matching desktop's line-per-block treatment) instead
   *  of joining all lines into one wrapping phrase. Use only for titles whose
   *  lines are distinct sentences (e.g. "Congratulations!" / "You've been
   *  nominated.") — leave unset for titles that read as one continuous
   *  phrase across lines (e.g. "... for\nElite Christian Schools" or a
   *  "+"-joined line), which still need the plain join. */
  mobileTitleGap?: boolean
  /** CSS font-size for the headline, for titles too long for the default scale. */
  titleFontSize?: string
  /** Optional partner mark rendered beside the ACU crest as an "X + ACU"
   *  lockup, for co-branded variants of a deck (e.g. /clt). The partner mark
   *  leads, since the deck goes out to their audience. The crest keeps its
   *  size; a wordmark sits shorter so the two read as optically equal weight
   *  rather than matching in raw height. Omit for single-brand decks, which
   *  render the crest alone. */
  coBrand?: {
    src: string
    alt: string
    /** Intrinsic pixel dimensions of the source file (for next/image). */
    width: number
    height: number
  }
}

export interface Testimonial {
  quote: string
  name: string
  title: string
  /** Path to a headshot in /public/images/headshots/. */
  photo?: string
}

export interface ProcessStep {
  period: string
  label: string
  description: string
}

export interface IntroProcessSlide extends BaseIntroSlide {
  kind: 'intro-process'
  steps: ProcessStep[]
}

/** A single statistic on the context slide. */
export interface Stat {
  /** Display figure, e.g. "71%". */
  value: string
  /** One-line explanation of the figure. */
  caption: string
  /** Attribution line. Optional — omit to drop the small all-caps tag. */
  source?: string
}

/** A featured tile (used on context "look ahead" slides). */
export interface FeatureTile {
  /** Eyebrow / partner name. */
  label: string
  /** One-line description. */
  description: string
  /** Optional logo image. */
  logo?: { src: string; alt: string }
}

/**
 * Context slide — the "Setup" beat. Frames the talent gap with two
 * statistics and a bridge line that hands off to the first cycle.
 */
export interface IntroContextSlide extends BaseIntroSlide {
  kind: 'intro-context'
  stats?: Stat[]
  /** Closing italic line that transitions into Cycle 1. */
  bridge?: string
  /** Attribution rendered beneath the title — used when the title is a
   *  pull-quote (e.g. "— Billy Graham"). Omitted otherwise. */
  cite?: string
  /** When true, the slide's `blurb` is rendered as body copy under the
   *  title on the left column. Default false to preserve the portfolio
   *  deck's existing minimal treatment. */
  showBlurb?: boolean
  /** Optional featured tiles rendered on the right column in place of
   *  stats. Used by "look ahead" context slides (e.g. upcoming partners). */
  featureTiles?: FeatureTile[]
  /** Optional feature rows (label + description) rendered on the LEFT column
   *  under the blurb — used when a context slide also needs to carry a short
   *  list (e.g. student benefits merged in alongside the stats). */
  features?: FeatureRow[]
}

/** A logo entry for ecosystem / partner walls. */
export interface PartnerLogo {
  /** Logo image path. When omitted, the wall renders `name` as a text
   *  wordmark tile instead — useful for long partner lists where no brand
   *  mark has been committed yet. */
  src?: string
  alt: string
  /** Display name (used as caption / wordmark fallback). */
  name: string
  /** Optional grouping label for sectioned logo walls. */
  group?: string
  /** Optional outbound URL. When set, the tile becomes a link that opens in
   *  a new tab — used for the "future builds" wall where each mark points to
   *  the company / project it represents. */
  href?: string
}

/** A two-line feature row (label + description) for inclusion / feature lists. */
export interface FeatureRow {
  label: string
  description: string
}

/** A single dated entry in a `timeline` — a small eyebrow date, the step's
 *  name, and a short 1-2 sentence description of what happens then. */
export interface TimelineStep {
  date: string
  label: string
  description: string
}

/**
 * A wide organization card for single-column card walls — a photo on the left
 * half, the organization name on the right half (fading from the image into
 * the off-white field), linking out to the org's site.
 */
export interface OrgCard {
  name: string
  /** Outbound URL. The whole card links here when set. */
  href?: string
  /** Photo shown on the left half of the card. Falls back to a quiet panel
   *  when omitted. */
  image?: string
  /** Alt text for the photo. Defaults to `name`. */
  alt?: string
  /** CSS `object-position` for the photo (e.g. `'center top'`, `'center 80%'`).
   *  Controls which part of the image stays in frame under `object-cover`.
   *  Defaults to `'center'`. */
  objectPosition?: string
  /** Zoom factor for the photo (e.g. `1.2` = +20%). Composes with the
   *  hover zoom. Defaults to `1`. */
  imageScale?: number
  /** Optional grouping label for sectioned card walls (e.g. partners). */
  group?: string
  /** When true, renders as a bronze "Slot available" placeholder card (no
   *  photo, no link) — used for open cohort slots. */
  available?: boolean
}

/**
 * Theme slide — a cycle/chapter divider. Asymmetric layout: a dominant
 * headline (the slide `title`) on the left, supporting client pull-quotes
 * in a panel on the right. Cycle 2 additionally carries the capability index.
 */
export interface IntroThemeSlide extends BaseIntroSlide {
  kind: 'intro-theme'
  /** Client quotes backing this theme. Renders `Testimonial.quote`. */
  pullQuotes?: Testimonial[]
  /** Optional capability index — used only on the Cycle 2 theme slide. */
  capabilities?: Capability[]
  /** Heading shown above the capability index. Defaults to
   *  "Student capabilities". Override to re-frame the same grid (e.g.
   *  "Accelerator Focus Areas"). */
  capabilitiesLabel?: string
  /** When true, the slide's `blurb` is rendered as body copy under the
   *  title on the left column. */
  showBlurb?: boolean
  /** When true, render `eyebrow` as plain gold text above the title (no pill).
   *  Use instead of `tag` when a filled tag would compete with a CTA button. */
  showEyebrow?: boolean
  /** Optional feature rows (label + description) rendered in the right
   *  panel. Used for benefit/inclusion lists (e.g. dual-credit benefits,
   *  GLUE trip inclusions). */
  features?: FeatureRow[]
  /** Where to render `features`. Defaults to the right panel; set to 'left'
   *  to render them under the blurb in the left column — e.g. an audience
   *  breakdown (For students / For partners) paired with a photo collage on
   *  the right. */
  featuresPlacement?: 'left' | 'right'
  /** Vertical alignment of a right-column, features-only panel. Such a
   *  panel is vertically centred by default; set to 'top' to pin it to the
   *  same `26vh` ceiling the left column's headline uses, so the first
   *  feature's label lines up with the top of the title. Use it for longer
   *  lists, where centring pushes the first row well below the headline. */
  featuresAlign?: 'center' | 'top'
  /** Optional numbered vertical timeline rendered in the right panel — a
   *  sequential process/date list (e.g. key dates in an application
   *  timeline). Renders numbered nodes connected by an animated vertical
   *  line, distinct from the horizontal dividers `features` uses. */
  timeline?: TimelineStep[]
  /** Optional logo grid rendered in the right panel. Grouped by
   *  `PartnerLogo.group` when set. */
  logos?: PartnerLogo[]
  /** Optional single-column card wall rendered in the right panel — wide
   *  photo+name cards that link out. Grouped by `OrgCard.group` when set. */
  cards?: OrgCard[]
  /** Optional small label rendered above the card wall (navy mono). */
  cardsLabel?: string
  /** Optional 3-image collage rendered in the right panel — the first image
   *  sits on top (centered), the other two below it. Tiles with no `src`
   *  render as a quiet placeholder. */
  collage?: { src?: string; alt: string }[]
  /** Optional single landscape media card in the right panel — either an
   *  embedded Vimeo video or a framed image. */
  media?:
    | { kind: 'vimeo'; videoId: string; hash?: string; title?: string }
    | {
        kind: 'image'
        src: string
        alt: string
        /** Intrinsic dimensions — the card height follows this aspect ratio. */
        width: number
        height: number
        /** When set, the image links out (new tab). */
        href?: string
      }
  /** Optional filled bronze CTA button rendered under the blurb on the left
   *  column (same treatment as the deck's "Apply Now" button). Set `href` for
   *  an outbound link, or `videoId` to open a YouTube video in an on-page
   *  lightbox instead of leaving the site. */
  /** `newTab` opens an internal href in a new tab (a page outside the deck, like the financial model). */
  cta?: { label: string; href?: string; videoId?: string; newTab?: boolean }
  /** Optional "copy this link" affordance rendered under the blurb on the left
   *  column — an exposed URL with a copy icon that writes `value` to the
   *  clipboard and flashes a "Link copied" tooltip. Used to hand a shareable
   *  link to someone else (e.g. school staff). */
  copyLink?: { label: string; value: string }
  /** Optional pill-shaped tag rendered above the title (e.g. "Bonus #1") —
   *  light-gold fill, full-gold border, gold uppercase mono text. */
  tag?: string
  /** Optional row of circular profile frames (e.g. student LinkedIn links)
   *  rendered under the blurb on the left column, with a hover zoom.
   *  `imageScale` (default 1.45) zooms the headshot; `imageX`/`imageY` shift it
   *  horizontally / vertically (percent of the frame; positive = right / down,
   *  negative = left / up) to centre the face. */
  people?: {
    name?: string
    href?: string
    image?: string
    imageScale?: number
    imageX?: number
    imageY?: number
  }[]
  /** When true, the `people` headshots render in grayscale (e.g. the
   *  ecosystem-leader row on the /seedtree networking slide). */
  peopleGrayscale?: boolean
  /** Optional click-to-play YouTube embed rendered in the right panel. */
  videoEmbed?: { videoId: string; label?: string; thumbnail?: string }
  /** Optional external video link (e.g. recap reel). Rendered as a small
   *  bronze chip below the blurb. */
  videoLink?: { href: string; label: string }
  /** Optional featured-image block (single logo / cover image) rendered
   *  in the right panel. */
  featureImage?: { src: string; alt: string; caption?: string }
  /** Optional coded diagram rendered in the right panel (the /venture-studio
   *  deck): the studio flywheel, the projection chart, the Stanford + Y
   *  Combinator comparison, the studio companies with their logos, or the
   *  map of partner schools. */
  diagram?:
    | 'studio-flywheel'
    | 'studio-projections'
    | 'studio-model'
    | 'studio-ventures'
    | 'studio-map'
    | 'raise-numbers'
    | 'raise-ventures'
    | 'raise-engines'
    | 'raise-funds'
    | 'raise2-numbers'
    | 'raise2-breakeven'
    | 'raise2-terms'
}

/** Closing call-to-action slide. */
export interface IntroCtaSlide extends BaseIntroSlide {
  kind: 'intro-cta'
  /** When provided, replaces the default "Watch Video" YouTube lightbox
   *  with an outbound link button (e.g. a HubSpot scheduling URL). */
  primaryAction?: {
    href: string
    label: string
    /** Defaults to '_blank' for external links. */
    target?: '_self' | '_blank'
  }
  /** Optional byline rendered below the action button — name, role, and
   *  optional headshot path. Used to attach a face to the CTA on variant
   *  decks (e.g. partnership deck → Jake Oswald). */
  byline?: {
    name: string
    title: string
    photo?: string
  }
}

/**
 * Closing slide variant that embeds a live form (e.g. a partner-school
 * application) in the right column of a two-column layout. Left column carries
 * the ACU mark, eyebrow, title, and blurb — the right column carries the form.
 */
export interface IntroApplySlide extends BaseIntroSlide {
  kind: 'intro-apply'
  /** Marketing Hub form in the right column (cortex #717). `accelerator` and
   *  `bs-school` render the deck's own ApplyForm (general / school field sets);
   *  any other key renders the generic MarketingForm. Omit when using `meetingsSrc`. */
  form?: {
    formKey: SiteFormKey
  }
  /** When set, the right column shows a HubSpot Meetings scheduler embed
   *  instead of a form — the full meetings URL, e.g.
   *  https://meetings.hubspot.com/jakeoswald/builder-scholars?embed=true */
  meetingsSrc?: string
  /** When set, the right column embeds a VideoAsk asynchronous interview —
   *  the full share URL, e.g. https://www.videoask.com/fvmlv1i7u. Takes
   *  precedence over `meetingsSrc` and `form`: the student records their
   *  answers on their own time rather than booking a live slot. */
  videoAskSrc?: string
  /** When set, the right column opens on two choice cards — "Nominate
   *  Students" (primary) and "Schedule a Discovery Call" — and swaps in the
   *  chosen widget (multi-student nomination form / meetings scheduler) with
   *  a bronze "Back" eyebrow to return. Takes precedence over `form` and
   *  `meetingsSrc`. */
  nominate?: {
    /** HubSpot Meetings embed URL for the discovery call, e.g.
     *  https://meetings.hubspot.com/jakeoswald/builder-scholars-intro?embed=true */
    meetingsSrc: string
  }
  /** When set, the right column runs the two-step "accept your nomination"
   *  flow: a custom student form (Marketing Hub `bs-internal-app`), gated on cumulative GPA.
   *  Below `gpaThreshold` the flow ends at submit (we follow up by email);
   *  at or above it the student continues straight into the async interview.
   *  Takes precedence over `form`, `meetingsSrc`, and `videoAskSrc`. */
  acceptNomination?: {
    /** VideoAsk share URL revealed at step 2, e.g.
     *  https://www.videoask.com/fvmlv1i7u */
    videoAskSrc: string
    /** Cumulative GPA (4.0 scale) at or above which the interview unlocks. */
    gpaThreshold: number
  }
  /** When true, render `blurb` as body copy under the title on the left. */
  showBlurb?: boolean
  /** Optional step/feature rows rendered under the title on the left column. */
  features?: FeatureRow[]
  /** Optional list of cards under the title on the left column, each with a
   *  short goal in bronze (the /venture-studio close). `goal` is shown as
   *  written, so include any label such as "2027 goal:". */
  goals?: { text: string; goal: string }[]
  /** Optional "connect with" byline rendered at the bottom of the left
   *  column — a small photo + name + role. Used to offer a personal contact
   *  (e.g. Jake) alongside the form on the right. */
  byline?: { name: string; title?: string; photo?: string }
  /** Optional outbound action shown beneath the byline (e.g. "LinkedIn").
   *  Defaults to opening in a new tab. */
  bylineAction?: { href: string; label: string; target?: '_self' | '_blank' }
  /** Eyebrow above the form. Defaults to "Submit this form to apply". */
  formEyebrow?: string
  /** 'general' form only: answers "I am a…" up front and hides the field,
   *  for an audience that is always the same persona. */
  formPersona?: ApplyPersona
  /** Legend over the "offerings needed" checkboxes on the founder branch. */
  formOfferingsLabel?: string
  /** Text of the form's "email me updates" checkbox. */
  formOptInLabel?: string
  /** Hide the form's "email me updates" checkbox. */
  formHideOptIn?: boolean
}

/** The "I am a…" answers on the 'general' apply form. */
export type ApplyPersona =
  | 'Student'
  | 'Founder'
  | 'Mentor'
  | 'University Partner'
  | 'High School Partner'
  /** Shown as "General Partner"; the value stays 'Partner' so existing
   *  submissions and fixed-persona decks (/abhe, /venture-studio) read the same. */
  | 'Partner'
  | 'Other'

/** A single school slot on the cohort grid. */
export interface SchoolSlot {
  /** School display name. */
  name: string
  /** Outbound URL to the school's site. */
  href?: string
}

/**
 * Schools slide — two-column "value to schools" beat. Left column carries the
 * pitch (eyebrow, title, blurb, optional feature rows); right column renders a
 * fixed grid of cohort slots. The first `schools.length` tiles are confirmed
 * partner schools; the remainder (up to `totalSlots`) render as bronze
 * "Slot available" tiles.
 */
export interface IntroSchoolsSlide extends BaseIntroSlide {
  kind: 'intro-schools'
  /** When true, render `blurb` as body copy under the title on the left. */
  showBlurb?: boolean
  /** Confirmed partner schools, in display order. */
  schools: SchoolSlot[]
  /** Total grid slots (default 20). Slots beyond `schools` render as available. */
  totalSlots?: number
  /** Optional small label above the grid. */
  gridLabel?: string
  /** Optional value-prop rows under the blurb on the left column. */
  features?: FeatureRow[]
}

export type IntroSlide = IntroOpenerSlide | IntroProcessSlide

export type Slide =
  | Project
  | IntroSlide
  | IntroContextSlide
  | IntroThemeSlide
  | IntroCtaSlide
  | IntroApplySlide
  | IntroSchoolsSlide

/** Heading used in nav labels / aria announcers for any slide. Strips the
 *  `**emphasis**` markers some titles carry for bronze highlighting so they
 *  don't leak into metadata, screen-reader output, or nav labels. */
export function slideTitle(slide: Slide): string {
  return slide.title.replace(/\*\*/g, '').replace(/\s*\n\s*/g, ' ').trim()
}

/** Eyebrow / subtitle used in nav labels / aria announcers. */
export function slideEyebrow(slide: Slide): string {
  if (slide.kind === 'project') return slide.client
  return slide.eyebrow
}
