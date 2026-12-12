import type { Metadata } from 'next'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import bv from '@/components/bv/bv.module.css'
import { PORTFOLIO, type PortfolioCompany } from '@/lib/data/portfolio'
import { CrowdiLogo } from './CrowdiLogo'
import { RedlinLogo } from './RedlinLogo'
import { RedlinSheet } from './RedlinSheet'
import s from './portfolio.module.css'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Startups built at Build Ventures: Unify, Launch.Kids, Crowdi and Redlin.',
}

const pad = (n: number) => String(n).padStart(2, '0')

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

export default function PortfolioPage() {
  return (
    <Page>
      <PageHero
        title="Portfolio"
        lede="Companies built in the studio by proven founders and the students who work alongside them."
      />

      {PORTFOLIO.map((c, i) => (
        <Section key={c.key} id={c.key} n={pad(i + 1)} label={c.stage} tone={i % 2 ? 'paper' : 'bone'}>
          <div className={s.row}>
            <div className={s.copy}>
              <h2 className={`${bv.secTitle} ${s.mark}`}>
                <CompanyMark c={c} />
              </h2>
              <p className={s.line} data-reveal>
                {c.line}
              </p>
              <p className={s.what} data-reveal>
                {c.what}
              </p>
              {c.href ? (
                <div className={bv.linkStack}>
                  <a className={bv.bigLink} href={c.href} target="_blank" rel="noopener noreferrer" data-reveal>
                    {c.hrefLabel} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              ) : null}
            </div>
            <figure className={`${s.shot} keep-dark`} data-reveal>
              {c.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.image} alt={`${c.name}: ${c.line}`} loading={i ? 'lazy' : undefined} />
              ) : (
                <RedlinSheet />
              )}
            </figure>
          </div>
        </Section>
      ))}
    </Page>
  )
}
