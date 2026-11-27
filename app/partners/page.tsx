import type { Metadata } from 'next'
import { Story } from '@/components/bv/Story'
import { Section } from '@/components/bv/Section'
import { BUDGET_TOTAL, Budget, Founders, LAST_PLAN_YEAR, Structure } from '@/components/bv/Brief'

/**
 * The founding-partner brief: the whole story plus the numbers. Unlisted:
 * shared by link, not in the nav or the sitemap, and marked noindex.
 */
export const metadata: Metadata = {
  title: 'Founding partner brief',
  robots: { index: false, follow: false },
}

export default function PartnersPage() {
  return (
    <Story
      brief={
        <>
          <Section id="structure" n="13" label="The structure" aside="For partners" title={<><em>A for-profit corporation</em>, separate from the nonprofit university.</>}>
            <Structure />
          </Section>
          <Section id="budget" n="14" label="Budget" aside={`2027 → ${LAST_PLAN_YEAR}`} tone="paper" title={<><em>{BUDGET_TOTAL}</em> to run the studio through {LAST_PLAN_YEAR}.</>}>
            <Budget />
          </Section>
          <Section id="founders" n="15" label="Get involved" aside="Direct lines" tone="ink" title={<>Help us <em>BUILD</em> it.</>}>
            <Founders />
          </Section>
        </>
      }
    />
  )
}
