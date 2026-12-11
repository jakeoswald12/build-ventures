import { ScrambleIn } from './ScrambleIn'
import { HOME_ABROAD_NOTES } from '@/lib/data/build'
import { PartnerLegend, PartnerMap } from '@/components/viz/PartnerMap'
import { PartnerSchoolForm } from '@/components/forms/Wireframe'
import { SiteFooter } from '@/components/site/SiteFooter'
import { Abroad } from './Abroad'
import { EcosystemIndex, WaysIn } from './Blocks'
import { HeroGrid } from './HeroGrid'
import { Personas } from './Personas'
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
    <main data-home>
      <Reveal />
      <HeroGrid />

      <Section id="who" n="01" label="Who it’s for" tone="ink" title={<>A factory of <em><ScrambleIn text="opportunities." /></em></>}>
        <Personas />
      </Section>

      <Section
        id="students"
        n="02"
        label="Students"
        title={<>The most elite <em><ScrambleIn text="high school and college students" /></em> in the country.</>}
      >
        <WaysIn />
      </Section>

      <Section id="spotlight" n="03" label="Student spotlight" title={<>This could be <em><ScrambleIn text="you." /></em></>}>
        <Spotlight />
      </Section>

      <Section
        id="ecosystem"
        n="04"
        label="Ecosystem"
        title={<>Plug into <em><ScrambleIn text="a robust network." /></em></>}
        lede="Whether you’re a founder or a student, BUILD plugs you into a deep ecosystem of Christian investors, foundations, studios and entrepreneurial organizations: the friends, mentors and future partners who open doors for years."
      >
        <EcosystemIndex />
      </Section>

      <Section id="abroad" n="05" label="Summers abroad" title={<>Build companies for <em><ScrambleIn text="3 months abroad." /></em></>}>
        <Abroad notes={HOME_ABROAD_NOTES} />
      </Section>

      <Section
        id="schools"
        n="06"
        label="Partner schools"
        title={<>Builders at schools <em><ScrambleIn text="from coast to coast." /></em></>}
        titleSide={<PartnerLegend />}
      >
        <div className={styles.schools}>
          <div data-reveal>
            <PartnerMap />
          </div>
          <div className={styles.schoolsForm} data-reveal>
            <PartnerSchoolForm />
          </div>
        </div>
      </Section>

      <div className={styles.endRule} aria-hidden="true" />
      <SiteFooter />
    </main>
  )
}
