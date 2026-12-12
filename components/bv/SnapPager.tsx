'use client'

import { useEffect } from 'react'

/**
 * Keyboard paging for the full-screen panel layout (/home2), borrowed from
 * gull.life: arrow keys, Page Up/Down and j/k glide one panel at a time. A panel
 * taller than the screen (the student spotlight) is read through normally
 * before the next key press moves on. The snapping itself is CSS (globals.css).
 */
/** The panels the page snaps between: /home2's (main[data-snap]) and every "2" page's ([data-v2]). */
export const PANELS =
  'main[data-snap] > section, main[data-snap] > footer, [data-v2] main > :is(section, header, footer, div:not(.thesis)), [data-v2] main > .thesis > :is(section, div)'

export function SnapPager() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t && (/input|textarea|select|button|summary/i.test(t.tagName) || t.isContentEditable)) return
      const k = e.key
      const dir = k === 'ArrowDown' || k === 'PageDown' || k === 'j' ? 1 : k === 'ArrowUp' || k === 'PageUp' || k === 'k' ? -1 : 0
      if (!dir) return
      const panels = Array.from(document.querySelectorAll<HTMLElement>(PANELS))
      if (!panels.length) return
      const vh = window.innerHeight
      const y = window.scrollY
      let i = 0
      panels.forEach((p, j) => {
        if (p.offsetTop <= y + 8) i = j
      })
      const cur = panels[i]
      // Inside a long panel, scroll it a screen at a time until its edge.
      if (cur.offsetHeight > vh + 8) {
        const top = cur.offsetTop
        const bottom = top + cur.offsetHeight
        if (dir > 0 && y + vh < bottom - 8) {
          e.preventDefault()
          window.scrollTo({ top: Math.min(y + vh * 0.85, bottom - vh), behavior: reduce ? 'auto' : 'smooth' })
          return
        }
        if (dir < 0 && y > top + 8) {
          e.preventDefault()
          window.scrollTo({ top: Math.max(y - vh * 0.85, top), behavior: reduce ? 'auto' : 'smooth' })
          return
        }
      }
      const n = Math.min(panels.length - 1, Math.max(0, i + dir))
      if (n === i) return
      e.preventDefault()
      panels[n].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: n === panels.length - 1 && panels[n].tagName === 'FOOTER' ? 'end' : 'start' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return null
}
