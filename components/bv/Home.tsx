import Link from 'next/link'
import { HOME_ABROAD_NOTES, HOME_MODEL, HOME_MODEL_NOTE, HOME_STEPS } from '@/lib/data/build'
import { PartnerMap } from '@/components/viz/PartnerMap'
import { SiteFooter } from '@/components/site/SiteFooter'
import { Abroad } from './Abroad'
import { EcosystemIndex, Floors, Model, Needs, PortfolioIndex, WaysIn } from './Blocks'
import { Hero } from './Hero'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { Spotlight } from './Spotlight'
import styles from './bv.module.css'

/**
 * The home page, written for the people who will build with us: students,
 * their families and schools, and founders. The investor version of the story
 * (growth plan, gatekeepers, structure, budget) is the unlisted /partners brief.
 */
export function Home() {
  return (
    <main>
      <Reveal />
      <Hero />

      <Section id="goal" n="01" label="The goal" aside="Kingdom economy" tone="ink" title={<>A <em>factory of opportunities</em> for the Kingdom economy.</>}>
        <Needs />
      </Section>

      <Section id="founders" n="02" label="For founders" aside="Zero cost" title={<>Bring your idea to life <em>at zero cost.</em></>}>
        <Model model={HOME_MODEL} note={HOME_MODEL_NOTE} />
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
        title={<>The most elite <em>high school and college students</em> from across the country.</>}
      >
        <Floors steps={HOME_STEPS} street={false} />
      </Section>

      <Section id="spotlight" n="05" label="Student spotlight" aside="One true story" title={<><em>One example</em> of the magic of BUILD Ventures.</>}>
        <Spotlight />
      </Section>

      <Section id="ways-in" n="06" label="Ways in" aside="Juniors & seniors" tone="paper" title={<>Two doors into <em>the studio.</em></>}>
        <WaysIn />
      </Section>

      <Section id="schools" n="07" label="Partner schools" aside="Live" title={<>Builders at partner schools <em>from coast to coast.</em></>}>
        <div data-reveal>
          <PartnerMap />
        </div>
      </Section>

      <Section
        id="ecosystem"
        n="08"
        label="Ecosystem"
        aside="Investors, studios & allies"
        tone="paper"
        title={<>Plug into <em>a robust network.</em></>}
        lede="Whether you’re a founder or a student, BUILD plugs you into a deep ecosystem of Christian investors, foundations, studios and entrepreneurial organizations: the friends, mentors and future partners who open doors for years."
      >
        <EcosystemIndex />
      </Section>

      <Section id="abroad" n="09" label="Summers abroad" aside="Quito · Seville · London · Rome" title={<>Build companies for <em>3 months abroad</em> with other Christian builders.</>}>
        <Abroad notes={HOME_ABROAD_NOTES} />
      </Section>

      <div className={styles.endRule} aria-hidden="true" />
      <SiteFooter />
    </main>
  )
}
