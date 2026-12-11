import type { Metadata } from 'next'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import bv from '@/components/bv/bv.module.css'
import { PORTFOLIO } from '@/lib/data/portfolio'
import { RedlineSheet } from './RedlineSheet'
import s from './portfolio.module.css'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Startups built at BUILD Ventures: Unify, Launch.Kids, Crowdi and Redline.',
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function PortfolioPage() {
  return (
    <Page>
      <PageHero
        title={
          <>
            Port<em>folio</em>
          </>
        }
        lede="Companies built in the studio by proven founders and the students who work alongside them."
      />

      {PORTFOLIO.map((c, i) => (
        <Section key={c.key} id={c.key} n={pad(i + 1)} label={c.stage} tone={i % 2 ? 'paper' : 'bone'} title={c.name}>
          <div className={s.row}>
            <div className={s.copy}>
              <p className={s.line} data-reveal>
                {c.line}
              </p>
              <p className={s.what} data-reveal>
                {c.what}
              </p>
              <dl className={s.points} data-reveal>
                {c.points.map((p) => (
                  <div key={p.k}>
                    <dt>{p.k}</dt>
                    <dd>{p.v}</dd>
                  </div>
                ))}
              </dl>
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
                <RedlineSheet />
              )}
            </figure>
          </div>
        </Section>
      ))}
    </Page>
  )
}
