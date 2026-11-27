import { BuildVentures } from '@/components/build-ventures/BuildVentures'

/**
 * Home: the BUILD deck without the investor material (structure, budget) and
 * without the founders' direct phone numbers (the closing contact slide).
 * The full deck is the unlisted investor brief at /partners.
 */
export default function Home() {
  return <BuildVentures hide={['structure', 'budget', 'contact']} />
}
