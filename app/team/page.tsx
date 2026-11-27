import type { Metadata } from 'next'
import { ADVISORS } from '@/lib/data/build'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { Floors, Gatekeepers, People } from '@/components/bv/Blocks'
import { Spotlight } from '@/components/bv/Spotlight'

export const metadata: Metadata = { title: 'People', description: 'The people behind BUILD Ventures: student builders, strategic partners and advisors.' }

export default function TeamPage() {
  return (
    <Page>
      <PageHero label="(Index) People" meta={['Students', 'Partners', 'Advisors']} title="People" lede="Proven founders + brilliant students. And the partners and advisors who make room for both." />
      <Section n="01" label="Students" aside="Nominated nationwide" tone="ink" title={<><em>High school and college students</em> are nominated nationwide; the very best are formed at ACU.</>}>
        <Floors />
      </Section>
      <Section n="02" label="Student spotlight" aside="One true story" title={<><em>One example</em> of the magic of BUILD Ventures.</>}>
        <Spotlight />
      </Section>
      <Section n="03" label="Strategic partners" aside="Gatekeepers" tone="ink" title={<>Reach every school in the country with <em>key gatekeepers.</em></>}>
        <Gatekeepers />
      </Section>
      <Section
        n="04"
        label="Project advisors"
        aside="Spring 2027"
        title={<><em>20+</em> volunteer project advisors committed for spring 2027.</>}
        lede="Each advisor oversees one project, allowing the studio to scale quickly. All advisors are professionally excellent, missionally aligned and deeply trusted by the team."
      >
        <People people={ADVISORS} dense />
      </Section>
    </Page>
  )
}
