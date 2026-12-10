import Image from 'next/image'
import Link from 'next/link'
import { Page } from '@/components/bv/Page'

/**
 * Shared pieces for the essays linked from /thesis: a reading column with
 * wide plates, quotations, and reading lists at the end. Ported from the
 * West Ventures site (gowest.ventures/thesis) and drawn in the BUILD brand.
 * Styles live in app/thesis/thesis.css, scoped under `.thesis`.
 */

/** The essay's opening: back link, title at display size, then the byline and the dek. */
export function EssayHeader({
  title,
  dek,
  date = 'November 2026',
  back = '/thesis',
  author = 'BUILD Ventures',
}: {
  title: string
  dek: React.ReactNode
  date?: string
  back?: string
  /** Byline. Essays written by one person carry that person's name. */
  author?: string
}) {
  return (
    <header className="essayHead">
      <div className="essayHeadTop">
        <Link href={back}>← Thesis</Link>
        <span>Essay</span>
      </div>
      <h1 className="essayTitle">{title}</h1>
      <div className="essayDekRow">
        <p className="essayByline">
          {author}
          <br />
          {date}
        </p>
        <p className="essayDek">{dek}</p>
      </div>
    </header>
  )
}

export function EssayShell({
  title,
  dek,
  date = 'November 2026',
  author,
  back,
  next,
  children,
}: {
  title: string
  dek: string
  date?: string
  author?: string
  back?: string
  /** The next section of the thesis, shown below a rule at the end of the essay. */
  next?: NextSectionProps
  children: React.ReactNode
}) {
  return (
    <Page>
      <div className="thesis">
        <EssayHeader title={title} dek={dek} date={date} author={author} back={back} />
        <div className="essayWrap">
          <article className="essay">
            {children}
            {next ? (
              <NextSection {...next} />
            ) : (
              <p className="essayEnd">
                <Link href="/thesis" className="tLink">
                  Read the BUILD Ventures thesis <span aria-hidden="true">→</span>
                </Link>
              </p>
            )}
          </article>
        </div>
      </div>
    </Page>
  )
}

type NextSectionProps = {
  /** The section's title in the thesis index, e.g. "Model". */
  section: string
  /** The section's anchor on /thesis, e.g. "model". */
  anchor: string
  /** The section's introductory paragraphs, as they appear on /thesis. */
  paragraphs: readonly string[]
  /** The essay that goes with that section. */
  essay: { href: string; title: string }
}

/**
 * The hand-off at the end of an essay: a hard rule, the next thesis section's
 * introduction, and a link to that section's essay, so a reader is carried
 * through the thesis in order.
 */
export function NextSection({ section, anchor, paragraphs, essay }: NextSectionProps) {
  return (
    <section className="nextSection" data-reveal>
      <p className="tLabel">Next in the thesis</p>
      <h2>{section}</h2>
      {paragraphs.map((t) => (
        <p key={t} className="essayP">
          {t}
        </p>
      ))}
      <div className="nextLinks">
        <Link href={essay.href} className="tLink">
          Read the essay: {essay.title} <span aria-hidden="true">→</span>
        </Link>
        <Link href={`/thesis#${anchor}`} className="tLink">
          Back to the thesis
        </Link>
      </div>
    </section>
  )
}

export function P({ children }: { children: React.ReactNode }) {
  return (
    <p data-reveal className="essayP">
      {children}
    </p>
  )
}

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 data-reveal className="essayH2">
      {children}
    </h2>
  )
}

export function Quote({ children, cite }: { children: React.ReactNode; cite: string }) {
  return (
    <figure data-reveal className="essayQuote">
      <blockquote>{children}</blockquote>
      <figcaption>{cite}</figcaption>
    </figure>
  )
}

/** A figure that may run wider than the text column on large screens. */
export function Wide({ children, caption }: { children: React.ReactNode; caption?: React.ReactNode }) {
  return (
    <figure data-reveal className="essayWide">
      <div className="scrollX">{children}</div>
      {caption && <figcaption className="essayCaption">{caption}</figcaption>}
    </figure>
  )
}

/** A painting or photograph, wider than the column. Black and white until you touch it. */
export function Plate({ src, w, h, caption, priority }: { src: string; w: number; h: number; caption: React.ReactNode; priority?: boolean }) {
  return (
    <figure data-reveal className="essayPlate">
      <div className="plateImg">
        <Image src={src} alt="" width={w} height={h} sizes="(min-width:1024px) 1100px, 100vw" priority={priority} />
      </div>
      <figcaption className="essayCaption">{caption}</figcaption>
    </figure>
  )
}

export function Stat({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <div data-reveal className="essayStat">
      <p className="statValue">{value}</p>
      <p className="statText">{children}</p>
    </div>
  )
}

const CARNEGIE = [
  {
    name: 'Thomas Scott',
    role: 'Superintendent, Pennsylvania Railroad',
    text: 'Noticed a teenage telegraph operator and in 1853 made him his private secretary and telegrapher.',
  },
  {
    name: 'Andrew Carnegie',
    role: 'Scott’s secretary at 17',
    text: 'Succeeded Scott as superintendent of the Pittsburgh division in 1859, then built Carnegie Steel.',
  },
  {
    name: 'Charles M. Schwab',
    role: 'Stake driver at Carnegie’s Edgar Thomson Works',
    text: 'President of Carnegie Steel at 35, first president of U.S. Steel, then head of Bethlehem Steel.',
  },
]

/** Thomas Scott → Andrew Carnegie → Charles M. Schwab. */
export function CarnegieLine() {
  return (
    <ol className="carnegie">
      {CARNEGIE.map((c, i) => (
        <li key={c.name} data-reveal style={{ '--d': i } as React.CSSProperties}>
          <div className="carnegieDot">
            <span />
            {i < CARNEGIE.length - 1 && <i aria-hidden="true" />}
          </div>
          <p className="carnegieName">{c.name}</p>
          <p className="carnegieRole">{c.role}</p>
          <p className="carnegieText">{c.text}</p>
        </li>
      ))}
    </ol>
  )
}

export function Reading({
  reading,
  sources,
}: {
  reading: { author: string; work: string; year: string }[]
  sources: { title: string; href: string; site: string }[]
}) {
  return (
    <div className="reading">
      <div>
        <p className="tLabel">Further reading</p>
        <ul>
          {reading.map((r) => (
            <li key={r.work}>
              <b>{r.author}</b>, <em>{r.work}</em> ({r.year})
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="tLabel">Sources</p>
        <ul>
          {sources.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.title}
              </a>
              , {s.site}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** The link from a thesis section out to its essay. */
export function EssayCard({ href, title, text, image }: { href: string; title: string; text: string; image: string }) {
  return (
    <Link href={href} className="essayInline" data-reveal>
      <div className="essayInlineImg">
        <Image src={image} alt="" fill sizes="160px" />
      </div>
      <div>
        <p className="tLabel">Essay</p>
        <p className="essayInlineTitle">{title}</p>
        <p className="essayInlineText">{text}</p>
      </div>
      <span className="essayInlineArrow" aria-hidden="true">
        →
      </span>
    </Link>
  )
}
