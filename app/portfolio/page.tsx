import type { Metadata } from 'next'
import { BuildVentures } from '@/components/build-ventures/BuildVentures'

export const metadata: Metadata = { title: 'Portfolio', description: 'The companies BUILD Ventures builds with, and the ecosystem of investors and partners around them.' }

/** The portfolio and ecosystem walls from the deck. */
export default function PortfolioPage() {
  return (
    <BuildVentures
      hide={['top', 'goal', 'model', 'students', 'spotlight', 'chapters', 'network', 'partners', 'abroad', 'structure', 'advisors', 'budget', 'contact']}
    />
  )
}
