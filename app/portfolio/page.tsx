import type { Metadata } from 'next'
import { Page } from '@/components/bv/Page'
import { Section } from '@/components/bv/Section'
import bv from '@/components/bv/bv.module.css'
import { PORTFOLIO, type PortfolioCompany } from '@/lib/data/portfolio'
import { PARTNER_PROJECTS } from '@/lib/data/partners'
import { CrowdiLogo } from './CrowdiLogo'
import { RedlinLogo } from './RedlinLogo'
import { RedlinSheet } from './RedlinSheet'
import s from './portfolio.module.css'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Studio companies Build Ventures builds and owns (Launch.Kids, Unify, Crowdi and Redlin), and the companies we have built for.',
}

/** The company's logo where we have one, otherwise its name in the display face. */
function CompanyMark({ c }: { c: PortfolioCompany }) {
  const style = { '--logo-scale': c.logoScale ?? 1 } as React.CSSProperties
  if (c.key === 'crowdi') return <CrowdiLogo className={s.logo} style={style} />
  if (c.key === 'redlin') return <RedlinLogo className={s.logo} style={style} />
  if (c.logoPair) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={`${s.logo} ${s.logoOnDark}`} src={c.logoPair.dark} alt={c.name} style={style} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={`${s.logo} ${s.logoOnLight}`} src={c.logoPair.light} alt="" aria-hidden="true" style={style} />
      </>
    )
  }
  if (c.logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`${s.logo} ${s.logoImg}`} src={c.logo} alt={c.name} style={style} />
  }
  return <>{c.name}</>
}

/** One studio company: the product on top, then its logo, stage, pitch and link. */
function Studio({ c, i }: { c: PortfolioCompany; i: number }) {
  return (
    <article className={s.card} id={c.key}>
      <figure className={`${s.shot} keep-dark`} data-reveal>
        {c.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.image} alt={`${c.name}: ${c.line}`} loading={i > 1 ? 'lazy' : undefined} />
        ) : (
          <RedlinSheet />
        )}
      </figure>
      <div className={s.copy}>
        <div className={s.head} data-reveal>
          <h3 className={s.mark}>
            <CompanyMark c={c} />
          </h3>
          <span className={s.stage}>{c.stage}</span>
        </div>
        <p className={s.line} data-reveal>
          {c.line}
        </p>
        <p className={s.what} data-reveal>
          {c.what}
        </p>
        {c.href ? (
          <a className={s.visit} href={c.href} target="_blank" rel="noopener noreferrer" data-reveal>
            {c.hrefLabel} <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>
    </article>
  )
}

const PAIRS = [PORTFOLIO.slice(0, 2), PORTFOLIO.slice(2, 4)]

export default function PortfolioPage() {
  return (
    <Page>
      <h1 style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>Portfolio</h1>
      {PAIRS.map((pair, p) => (
        <Section
          key={p}
          id={p ? 'studio-2' : 'studio'}
          n={p ? undefined : '01'}
          label="Studio Companies"
          tone={p ? 'paper' : 'bone'}
          title={p ? undefined : <>Ventures we<br /><em>build and own.</em></>}
        >
          <div className={s.pair}>
            {pair.map((c, i) => (
              <Studio key={c.key} c={c} i={p * 2 + i} />
            ))}
          </div>
        </Section>
      ))}

      <Section
        id="partners"
        n="02"
        label="Partner Projects"
        tone="bone"
        title={<>Great companies<br /><em>we&apos;re building for.</em></>}
      >
        <ul className={s.grid}>
          {PARTNER_PROJECTS.map((c, i) => {
            const inner = (
              <>
                <span className={s.gridMark}>
                  {c.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.logo} alt={c.name} loading="lazy" style={c.height ? { height: `${c.height}%`, width: 'auto', maxHeight: 'none' } : c.scale ? ({ '--s': c.scale } as React.CSSProperties) : undefined} />
                  ) : c.wordmark ? (
                    <span className={s.wordmark}>{c.name}</span>
                  ) : (
                    <span className={s.gridName}>{c.name}</span>
                  )}
                </span>
                <span className={s.gridWhat}>
                  {c.logo || c.wordmark ? <b>{c.name}</b> : null}
                  {c.what}
                </span>
              </>
            )
            return (
              <li key={c.name} data-reveal style={{ '--d': i % 6 } as React.CSSProperties}>
                {c.href ? (
                  <a className={s.tile} href={c.href} target="_blank" rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div className={s.tile}>{inner}</div>
                )}
              </li>
            )
          })}
          <li data-reveal>
            <a className={`${s.tile} ${s.tileCta}`} href="/contact">
              <span className={s.gridName}>
                Bring us a project <span aria-hidden="true">→</span>
              </span>
            </a>
          </li>
        </ul>
      </Section>
    </Page>
  )
}
