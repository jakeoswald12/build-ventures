'use client'

import { ScrambleIn } from '@/components/bv/ScrambleIn'

/**
 * The footer's outlined "Build": on every page it types in like the titles'
 * outlined words, as soon as it is on screen. (It used to wait until it was in
 * the top half of the screen, which it never reaches when the footer is short,
 * so it stayed invisible.)
 */
export function FooterWord({ text }: { text: string }) {
  return <ScrambleIn text={text} start="0px 0px -4% 0px" />
}
