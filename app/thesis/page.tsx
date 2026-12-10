import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { EssayCard } from '@/components/thesis/Essay'
import {
  ESSAYS,
  FLYWHEEL,
  MODEL,
  OPPORTUNITIES,
  OVERVIEW,
  OVERVIEW_INTRO,
  PHILOSOPHY,
  PROJECTS,
  REQUESTS,
  SECTIONS,
  THESIS_SUMMARY,
} from '@/lib/data/thesis'

export const metadata: Metadata = {
  title: 'Thesis',
  description: THESIS_SUMMARY,
  alternates: { canonical: '/thesis' },
}

type SectionId = (typeof SECTIONS)[number]['id']
const TICKER = ['Elite students', 'Excellent work', 'Proven operators', 'Great opportunities']
const pad = (n: number) => String(n).padStart(2, '0')

/** The first paragraph of a section is set large; the rest at reading size. */
function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <div className="thesisText">
      {items.map((t, i) => (
        <p key={t} className={i === 0 ? 'thesisIntro' : 'thesisLead'} data-reveal style={{ '--d': i } as React.CSSProperties}>
          {t}
        </p>
      ))}
    </div>
  )
}

/** One numbered thesis section, with its essay (if it has one) at the end. */
function ThesisSection({ id, tone, children }: { id: SectionId; tone?: 'bone' | 'paper' | 'ink'; children: React.ReactNode }) {
  const i = SECTIONS.findIndex((s) => s.id === id)
  const essay = ESSAYS.find((e) => e.section === id)
  return (
    <Section id={id} n={pad(i + 1)} label={SECTIONS[i].title} aside={essay ? `Essay: ${essay.title}` : undefined} tone={tone} title={SECTIONS[i].title}>
      {children}
      {essay ? <EssayCard href={essay.href} title={essay.title} text={essay.text} image={essay.image} /> : null}
    </Section>
  )
}

export default function ThesisPage() {
  return (
    <Page>
      <div className="thesis">
        <PageHero label="(Index) Thesis" meta={SECTIONS.map((s) => s.title)} title="Thesis" lede={THESIS_SUMMARY} />

        <Section id="overview" label="Overview" aside="Purpose / Structure / Work">
          <p className="thesisIntro thesisOverview" data-reveal>
            {OVERVIEW_INTRO}
          </p>
          <ol className="overviewCols">
            {OVERVIEW.map((o, i) => (
              <li key={o.title} data-reveal style={{ '--d': i } as React.CSSProperties}>
                <span className="tLabel">{pad(i + 1)}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <ThesisSection id="philosophy" tone="paper">
          <Paragraphs items={PHILOSOPHY} />
        </ThesisSection>

        <ThesisSection id="model">
          <Paragraphs items={MODEL.intro} />
        </ThesisSection>

        <ThesisSection id="opportunities" tone="paper">
          <Paragraphs items={OPPORTUNITIES} />
        </ThesisSection>

        <ThesisSection id="projects">
          <Paragraphs items={PROJECTS} />
        </ThesisSection>

        <ThesisSection id="flywheel" tone="paper">
          <Paragraphs items={FLYWHEEL} />
          <div className="ticker" aria-hidden="true">
            <div className="tickerTrack">
              {[0, 1].map((k) => (
                <span key={k}>
                  {TICKER.map((t) => (
                    <span key={t} className="tickerItem">
                      {t}
                      <i>→</i>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </ThesisSection>

        <Section id="requests" n={pad(SECTIONS.length)} label="Requests" aside="Get involved" tone="ink" title="Requests">
          <ol className="requests">
            {REQUESTS.map((r, i) => (
              <li key={r.label} data-reveal style={{ '--d': i } as React.CSSProperties}>
                <span className="requestN">{pad(i + 1)}</span>
                <span className="requestWho">{r.label}</span>
                <span className="requestWhat">{r.text}</span>
              </li>
            ))}
          </ol>
          <p className="requestsCta" data-reveal>
            <Link href="/contact" className="tLink">
              Get in touch <span aria-hidden="true">→</span>
            </Link>
          </p>
        </Section>

        <Section id="essays" label="Essays" aside={`${ESSAYS.length} essays`} title="Essays">
          <ul className="essayGrid">
            {ESSAYS.map((e, i) => (
              <li key={e.href} data-reveal style={{ '--d': i } as React.CSSProperties}>
                <Link href={e.href}>
                  <span className="essayGridImg">
                    <Image src={e.image} alt="" fill sizes="(min-width: 900px) 25vw, 100vw" />
                  </span>
                  <span className="essayGridCap">
                    <span>{pad(i + 1)}</span>
                    <b>{e.title}</b>
                  </span>
                  <span className="essayGridText">{e.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </Page>
  )
}
