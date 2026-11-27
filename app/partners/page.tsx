import type { Metadata } from 'next'
import { BuildVentures } from '@/components/build-ventures/BuildVentures'

/**
 * The founding-partner brief: the whole deck, numbers included. Unlisted:
 * shared by link, not in the nav or the sitemap, and marked noindex.
 */
export const metadata: Metadata = {
  title: 'Founding partner brief',
  robots: { index: false, follow: false },
}

export default function PartnersPage() {
  return <BuildVentures />
}
