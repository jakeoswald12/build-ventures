import type { Metadata } from 'next'
import { Home2 } from '@/components/bv/Home2'

/** A trial of the home page as full-screen panels that glide into place, like gull.life. Unlisted. */
export const metadata: Metadata = {
  title: 'Build Ventures',
  robots: { index: false, follow: false },
}

export default function Page() {
  return <Home2 />
}
