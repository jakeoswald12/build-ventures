import type { Metadata } from 'next'
import { ADVISORS, BOARD, FELLOWS, FIRM_ADVISORS, STUDIO_TEAM } from '@/lib/data/build'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { People } from '@/components/bv/Blocks'
import styles from '@/components/bv/bv.module.css'

export const metadata: Metadata = {
  title: 'People',
  description: 'The people behind BUILD Ventures: the studio team, the board, Student Fellows, project advisors and firm advisors.',
}

export default function TeamPage() {
  return (
    <Page>
      <PageHero
        label="(Index) People"
        meta={['Studio team', 'Board', 'Fellows', 'Advisors']}
        title="People"
        lede="Proven founders + brilliant students. And the team, board and advisors who make room for both."
      />

      <Section id="team" n="01" label="Studio team" aside="Leadership" tone="ink" title={<>The <em>studio team.</em></>}>
        <People people={STUDIO_TEAM} />
      </Section>

      <Section id="board" n="02" label="Board" aside="Board of advisors" title={<>Guided by <em>{BOARD.length} strategic experts.</em></>}>
        <People people={BOARD} />
      </Section>

      <Section
        id="fellows"
        n="03"
        label="Student Fellows"
        aside="The top of the ladder"
        tone="paper"
        title={<><em>Student Fellows</em> building studio companies.</>}
        lede="Our most proven builders, working directly with experienced operators and investors on the companies the studio owns."
      >
        <People people={FELLOWS} dense />
      </Section>

      <Section
        id="advisors"
        n="04"
        label="Project advisors"
        aside="Spring 2027"
        title={<><em>{ADVISORS.length}+</em> volunteer project advisors committed for spring 2027.</>}
        lede="Each advisor oversees one project, allowing the studio to scale quickly. All advisors are professionally excellent, missionally aligned and deeply trusted by the team."
      >
        <People people={ADVISORS} dense />
      </Section>

      <Section id="firm-advisors" n="05" label="Firm advisors" aside={`${FIRM_ADVISORS.length} names`} tone="ink" title={<>Iron <em>sharpens iron.</em></>}>
        <ul className={styles.names} data-reveal>
          {FIRM_ADVISORS.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </Section>
    </Page>
  )
}
