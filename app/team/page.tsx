import type { Metadata } from 'next'
import { BuildVentures } from '@/components/build-ventures/BuildVentures'

export const metadata: Metadata = { title: 'Team', description: 'The people behind BUILD Ventures: student builders, strategic partners and advisors.' }

/** People: students, strategic partners and advisors from the deck. */
export default function TeamPage() {
  return (
    <BuildVentures
      hide={['top', 'goal', 'model', 'portfolio', 'ecosystem', 'spotlight', 'chapters', 'network', 'abroad', 'structure', 'budget', 'contact']}
    />
  )
}
