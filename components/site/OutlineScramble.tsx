'use client'

import { useEffect } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/+*'
/** Outlined words in section and page titles (the <em> in .secTitle / .pageTitle). */
const TARGETS = '[class*="__secTitle"] em, [class*="__pageTitle"] em'

/**
 * Site-wide: every outlined word in a title "calculates" into view the first
 * time it scrolls on screen, the same type-in as the home page's titles
 * (ScrambleIn) and hero: random characters settle into the word left to right
 * over a few 28 ms frames. Words already wrapped in ScrambleIn are left to it.
 * Nothing changes with reduced motion; the real text is restored at the end
 * and read out to screen readers throughout.
 */
export function OutlineScramble() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timers = new Set<number>()
    const snap = () => !!document.querySelector('main[data-snap], [data-v2]')

    const run = (em: HTMLElement) => {
      const nodes = Array.from(em.childNodes).filter((n): n is Text => n.nodeType === Node.TEXT_NODE)
      const originals = nodes.map((n) => n.nodeValue ?? '')
      const total = originals.reduce((a, t) => a + t.length, 0)
      const frames = Math.min(18, 8 + total / 4)
      let frame = 0
      em.style.opacity = ''
      const id = window.setInterval(() => {
        frame += 1
        const settled = Math.floor((frame / frames) * total)
        let k = 0
        nodes.forEach((n, j) => {
          n.nodeValue = originals[j]
            .split('')
            .map((ch) => {
              const out = k < settled || ch === ' ' || ch === '\n' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
              k += 1
              return out
            })
            .join('')
        })
        if (frame >= frames) {
          window.clearInterval(id)
          timers.delete(id)
          nodes.forEach((n, j) => (n.nodeValue = originals[j]))
        }
      }, 28)
      timers.add(id)
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          io.unobserve(e.target)
          run(e.target as HTMLElement)
        }
      },
      snap() ? { rootMargin: '0px', threshold: 0.01 } : { rootMargin: '0px 0px -12% 0px' },
    )

    const scan = () => {
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((em) => {
        if (em.dataset.scramble) return
        em.dataset.scramble = '1'
        // Plain words only (text and line breaks); anything with its own markup, like ScrambleIn, is skipped.
        if (Array.from(em.children).some((c) => c.tagName !== 'BR')) return
        if (!em.textContent?.trim()) return
        if (!em.getAttribute('aria-label')) em.setAttribute('aria-label', em.textContent.replace(/\s+/g, ' ').trim())
        const r = em.getBoundingClientRect()
        // Already on screen at load: type in now. Otherwise wait, hidden, until it scrolls into view.
        if (r.top < window.innerHeight && r.bottom > 0) run(em)
        else {
          em.style.opacity = '0'
          io.observe(em)
        }
      })
    }
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
      timers.forEach((id) => window.clearInterval(id))
    }
  }, [])
  return null
}
