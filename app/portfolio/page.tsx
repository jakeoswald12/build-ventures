import type { Metadata } from 'next'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { LogoMarquee, Model, PortfolioGrid } from '@/components/bv/Blocks'

export const metadata: Metadata = { title: 'Portfolio', description: 'The companies BUILD Ventures builds with, and the ecosystem of investors and partners around them.' }

export default function PortfolioPage() {
  return (
    <Page>
      <PageHero
        label="(Index) Portfolio"
        meta={['20 companies', '+ dozens more']}
        title="Portfolio"
        lede="Already building great work with great founders. Black and white until you touch them."
      />
      <Section n="01" label="Companies" aside="Select work">
        <PortfolioGrid />
      </Section>
      <Section n="02" label="How we build" aside="Three ways" tone="paper" title={<>If you build it, <em>they will come.</em></>}>
        <Model />
      </Section>
      <Section n="03" label="Ecosystem" aside="Investors & allies" title={<><em>Expanding our network</em> with Christian entrepreneurship organizations.</>}>
        <LogoMarquee />
      </Section>
    </Page>
  )
}
