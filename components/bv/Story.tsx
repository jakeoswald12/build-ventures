import Link from 'next/link'
import { ADVISORS } from '@/lib/data/build'
import { NetworkMap } from '@/components/viz/NetworkMap'
import { SiteFooter } from '@/components/site/SiteFooter'
import { Abroad } from './Abroad'
import { Campuses, Floors, Gatekeepers, LogoMarquee, Model, Needs, People, PortfolioIndex, WaysIn } from './Blocks'
import { Hero } from './Hero'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { Spotlight } from './Spotlight'
import styles from './bv.module.css'

/**
 * The whole BUILD story, top to bottom. The home page tells it as is; the
 * unlisted /partners brief passes `brief` to slot in the investor chapters
 * (structure, budget, the founders' direct lines) before the close.
 */
export function Story({ brief }: { brief?: React.ReactNode }) {
  return (
    <main>
      <Reveal />
      <Hero />

      <Section id="goal" n="01" label="The goal" aside="Kingdom economy" tone="ink" title={<>A <em>factory of opportunities</em> for the Kingdom economy.</>}>
        <Needs />
      </Section>

      <Section id="model" n="02" label="The model" aside="Three ways to build" title={<>If you build it, <em>they will come.</em></>}>
        <Model />
      </Section>

      <Section
        id="portfolio"
        n="03"
        label="Portfolio"
        aside={<Link href="/builder-scholars#projects">All projects →</Link>}
        title={<><em>Already building</em> great work with great founders.</>}
      >
        <PortfolioIndex />
      </Section>

      <Section
        id="students"
        n="04"
        label="Students"
        aside="Nominated nationwide"
        tone="ink"
        title={<><em>High school and college students</em> are nominated nationwide; the very best are formed at ACU.</>}
      >
        <Floors />
      </Section>

      <Section id="spotlight" n="05" label="Student spotlight" aside="One true story" title={<><em>One example</em> of the magic of BUILD Ventures.</>}>
        <Spotlight />
      </Section>

      <Section id="ways-in" n="06" label="Ways in" aside="Juniors & seniors" tone="paper" title={<>Two doors into <em>the studio.</em></>}>
        <WaysIn />
      </Section>

      <Section id="chapters" n="07" label="BUILD at your school" aside="12 campuses" title={<>University partners become a <em>network of satellite locations.</em></>}>
        <Campuses />
      </Section>

      <Section id="network" n="08" label="The network" aside="2027 → 2030" tone="paper" title={<>Partnerships with <em>500 schools</em> by 2030.</>}>
        <div data-reveal>
          <NetworkMap />
        </div>
      </Section>

      <Section id="partners" n="09" label="Strategic partners" aside="Gatekeepers" tone="ink" title={<>Reach every school in the country with <em>key gatekeepers.</em></>}>
        <Gatekeepers />
      </Section>

      <Section id="ecosystem" n="10" label="Ecosystem" aside="Investors & allies" title={<><em>Expanding our network</em> with Christian entrepreneurship organizations.</>}>
        <LogoMarquee />
      </Section>

      <Section id="abroad" n="11" label="Summers abroad" aside="Quito · Seville · London · Rome" title={<>Build companies for <em>3 months abroad</em> with other Christian builders.</>}>
        <Abroad />
      </Section>

      <Section
        id="advisors"
        n="12"
        label="Project advisors"
        aside="Spring 2027"
        tone="paper"
        title={<><em>20+</em> volunteer project advisors committed for spring 2027.</>}
        lede="Each advisor oversees one project, allowing the studio to scale quickly. All advisors are professionally excellent, missionally aligned and deeply trusted by the team."
      >
        <People people={ADVISORS} dense />
      </Section>

      {brief}

      <div className={styles.endRule} aria-hidden="true" />
      <SiteFooter />
    </main>
  )
}
