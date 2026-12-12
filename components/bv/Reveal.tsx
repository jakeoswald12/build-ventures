'use client'

import { useEffect } from 'react'

/**
 * Turns on scroll reveals for the page: anything marked `data-reveal` slides
 * up into place when it first comes into view. Without JavaScript nothing is
 * hidden (the hidden state only applies once this has run).
 */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement
    root.dataset.motion = 'on'
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      },
      // On the full-screen panel pages (/home2, the "2" pages) a panel's last row sits on the screen's bottom
      // edge, so things reveal as soon as they enter the screen; elsewhere, once a little way in.
      document.querySelector('main[data-snap], [data-v2]') ? { rootMargin: '0px', threshold: 0.01 } : { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const watch = () => document.querySelectorAll('[data-reveal]:not(.in)').forEach((el) => io.observe(el))
    watch()
    const mo = new MutationObserver(watch)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
  return null
}
