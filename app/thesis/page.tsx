import type { Metadata } from 'next'
import { Page } from '@/components/bv/Page'
import { PanelShell } from '@/components/bv/PanelShell'
import { PageHero, Section } from '@/components/bv/Section'
import { EssayCard } from '@/components/thesis/Essay'
import { Flywheel } from '@/components/thesis/Flywheel'
import { InvolvedForm } from '@/components/forms/Wireframe'
import bv from '@/components/bv/bv.module.css'
import {
  ESSAYS,
  FLYWHEEL,
  MODEL,
  OPPORTUNITIES,
  OVERVIEW,
  PHILOSOPHY,
  REQUESTS,
  SECTIONS,
  THESIS_SUMMARY,
} from '@/lib/data/thesis'

export const metadata: Metadata = {
  title: 'Thesis',
  description: THESIS_SUMMARY,
  alternates: { canonical: '/thesis' },
}

/*
 * /thesis: the thesis as full-screen panels (PanelShell). The
 * overview cells are one framed band, and each section's text (with its essay
 * underneath) is set beside the title, level with its top, so it fits a screen.
 */

type SectionId = (typeof SECTIONS)[number]['id']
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

/**
 * One numbered thesis section: the title on the left (with `aside` under it,
 * e.g. the flywheel), the text on the right level with the title's top, and
 * the essay (if it has one) under the text.
 */
function ThesisSection({
  id,
  tone,
  aside,
  children,
}: {
  id: Exclude<SectionId, 'involved'>
  tone?: 'bone' | 'paper' | 'ink'
  aside?: React.ReactNode
  children: React.ReactNode
}) {
  const i = SECTIONS.findIndex((s) => s.id === id)
  const essay = ESSAYS.find((e) => e.section === id)
  return (
    <Section id={id} n={pad(i + 1)} label={SECTIONS[i].title} tone={tone}>
      <div className={`thesisSplit${aside ? ' thesisSplitAside' : ''}`}>
        <div className="thesisSplitLeft">
          <h2 className={bv.secTitle}>{SECTIONS[i].title}</h2>
          {aside}
        </div>
        <div className="thesisSplitRight">
          {children}
          {essay ? <EssayCard href={essay.href} title={essay.title} text={essay.text} image={essay.image} /> : null}
        </div>
      </div>
    </Section>
  )
}

export default function ThesisPage() {
  return (
    <PanelShell>
    <Page>
      <div className="thesis thesis2">
        <div className={`${bv.fold} ${bv.foldRule} thesisFold`}>
          <PageHero title="Thesis" lede={THESIS_SUMMARY}>
            <ol className="overviewCols overviewFramed">
              {OVERVIEW.map((o, i) => (
                <li key={o.title} data-reveal style={{ '--d': i } as React.CSSProperties}>
                  <span className="tLabel">{pad(i + 1)}</span>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </li>
              ))}
            </ol>
          </PageHero>
        </div>

        <ThesisSection id="philosophy" tone="paper">
          <Paragraphs items={PHILOSOPHY} />
        </ThesisSection>

        <ThesisSection id="model">
          <Paragraphs items={MODEL.intro} />
        </ThesisSection>

        <ThesisSection id="opportunities" tone="paper">
          <Paragraphs items={OPPORTUNITIES} />
        </ThesisSection>

        <ThesisSection
          id="flywheel"
          aside={
            <figure className="thesisFlywheel" data-reveal>
              <Flywheel />
            </figure>
          }
        >
          <Paragraphs items={FLYWHEEL} />
        </ThesisSection>

        <Section id="involved" n={pad(SECTIONS.length)} label="Get involved" title="Get involved">
          <div className="involvedRow">
            <ol className="requests">
              {REQUESTS.map((r, i) => (
                <li key={r.label} data-reveal style={{ '--d': i } as React.CSSProperties}>
                  <span className="requestN">{pad(i + 1)}</span>
                  <span className="requestWho">{r.label}</span>
                  <span className="requestWhat">{r.text}</span>
                </li>
              ))}
            </ol>
            <div className="involvedForm" data-reveal>
              <InvolvedForm />
            </div>
          </div>
        </Section>
      </div>
    </Page>
    </PanelShell>
  )
}
