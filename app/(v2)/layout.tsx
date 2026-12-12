import type { Metadata } from 'next'
import { SnapPager } from '@/components/bv/SnapPager'
import { V2Links } from '@/components/bv/V2Links'

/**
 * The "2" pages: every main page rebuilt as full-screen panels that glide into
 * place, the way /home2 does. Each reuses its live page's content as-is; the
 * panel treatment comes from [data-v2] (globals.css and bv.module.css), and
 * links lead from one "2" page to the next. Unlisted while it's a trial.
 */
export const metadata: Metadata = { robots: { index: false, follow: false } }

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div data-v2="">
      <SnapPager />
      <V2Links />
      {children}
    </div>
  )
}
