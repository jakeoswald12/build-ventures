import { ScrambleIn } from './ScrambleIn'
import { HOME_ABROAD_NOTES } from '@/lib/data/build'
import { PartnerMap } from '@/components/viz/PartnerMap'
import { PartnerSchoolForm } from '@/components/forms/Wireframe'
import { SiteFooter } from '@/components/site/SiteFooter'
import { Abroad } from './Abroad'
import { EcosystemIndex, WaysIn } from './Blocks'
import { HeroGrid } from './HeroGrid'
import { Personas } from './Personas'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { Spotlight } from './Spotlight'
import { SnapPager } from './SnapPager'
import { V2Links } from './V2Links'
import styles from './bv.module.css'

/**
 * /home2: the home page as full-screen panels. Each chapter fits one screen
 * (the student spotlight is the one that runs long, for its sticky story), with
 * no ruled header lines, and the page glides from panel to panel the way
 * gull.life does: CSS scroll snapping plus keyboard paging.
 */
export function Home2() {
  return (
    <main data-home data-snap>
      <Reveal />
      <SnapPager />
      <V2Links />
      <HeroGrid spill />

      <Section id="who" n="01" label="Who it’s for" tone="ink" panel="fit" title={<>A factory of<br /><em><ScrambleIn text="opportunities." /></em></>}>
        <Personas />
      </Section>

      <Section
        id="students"
        panel="fit"
        n="02"
        label="Students"
        title={<>The most elite <em><ScrambleIn text="high school and college students" /></em> in the country.</>}
      >
        <WaysIn />
      </Section>

      <Section id="spotlight" panel="free" n="03" label="Student spotlight">
        <Spotlight still title={<>This could be <em><ScrambleIn text="you." /></em></>} />
      </Section>

      <Section
        id="ecosystem"
        panel="fit"
        n="04"
        label="Ecosystem"
        title={<>Plug into a<br /><em><ScrambleIn text="robust network." /></em></>}
        lede="Whether you’re a founder or a student, Build plugs you into a deep ecosystem of Christian investors, foundations, studios and entrepreneurial organizations: the friends, mentors and future partners who open doors for years."
      >
        <EcosystemIndex />
      </Section>

      <Section id="abroad" panel="fit" n="05" label="Summers abroad" title={<>Build companies for <em><ScrambleIn text="3 months abroad." /></em></>}>
        <Abroad notes={HOME_ABROAD_NOTES} />
      </Section>

      <Section
        id="schools"
        panel="fit"
        n="06"
        label="Partner schools"
        title={<>Builders at schools <em><ScrambleIn text="from coast to coast." /></em></>}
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

      <SiteFooter />
    </main>
  )
}
