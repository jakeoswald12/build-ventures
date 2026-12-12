'use client'

import { ScrambleIn } from '@/components/bv/ScrambleIn'

/**
 * The footer's outlined "Build": on every page it types in like the titles'
 * outlined words, once the footer is mostly on screen.
 */
export function FooterWord({ text }: { text: string }) {
  return <ScrambleIn text={text} start="0px 0px -45% 0px" />
}
