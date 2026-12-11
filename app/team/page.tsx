import type { Metadata } from 'next'
import { ADVISORS, BOARD, FELLOWS, STUDIO_TEAM } from '@/lib/data/build'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { People } from '@/components/bv/Blocks'

export const metadata: Metadata = {
  title: 'Team',
  description: 'The team behind BUILD Ventures: the studio team, the board, Student Fellows and volunteer project advisors.',
}

export default function TeamPage() {
  return (
    <Page>
      <PageHero
        title={<>Meet the <em>Team</em></>}
        lede="Some of the best founders, operators and investors in the country, missionally aligned and working alongside the students we serve."
      />

      <Section id="team" n="01" label="Studio team" tone="ink" title={<>The <em>studio team.</em></>}>
        <People people={STUDIO_TEAM} />
      </Section>

      <Section id="board" n="02" label="Board" title={<>Guided by <em>{BOARD.length} strategic experts.</em></>}>
        <People people={BOARD} />
      </Section>

      <Section
        id="fellows"
        n="03"
        label="Student Fellows"
        tone="paper"
        title={<><em>Student Fellows</em> building studio companies.</>}
        lede="Our most proven builders, working directly with experienced operators and investors on portfolio companies."
      >
        <People people={FELLOWS} six />
      </Section>

      <Section
        id="advisors"
        n="04"
        label="Project advisors"
        title={<>An army of <em>mentors.</em></>}
        lede="Our volunteer project advisors oversee student projects and serve as personal mentors to our students: guiding them, equipping them and connecting them. Every one is professionally excellent, missionally aligned and well connected."
      >
        <People people={ADVISORS} six />
      </Section>

      {/* Firm advisors (FIRM_ADVISORS in lib/data/build.ts) are hidden for now. */}
    </Page>
  )
}
