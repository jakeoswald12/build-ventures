'use client'

import { useEffect, useRef, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/+*'

/**
 * Outlined title words "calculate" into view the first time they scroll on
 * screen: the same type-in as the hero's "World-changing companies" (letters
 * settle left to right over a few 28 ms frames). Invisible until it starts, and
 * plain text without JavaScript or with reduced motion.
 */
export function ScrambleIn({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [out, setOut] = useState<string | null>(text)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    const hide = window.setTimeout(() => setOut(null), 0)
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        let frame = 0
        const total = Math.min(18, 8 + text.length / 4)
        id = window.setInterval(() => {
          frame += 1
          const settled = Math.floor((frame / total) * text.length)
          setOut(
            text
              .split('')
              .map((ch, i) => (i < settled || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
              .join(''),
          )
          if (frame >= total) {
            window.clearInterval(id)
            setOut(text)
          }
        }, 28)
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => {
      window.clearTimeout(hide)
      window.clearInterval(id)
      io.disconnect()
    }
  }, [text])
  return (
    <span ref={ref} aria-label={text} style={out === null ? { opacity: 0 } : undefined}>
      <span aria-hidden="true">{out ?? text}</span>
    </span>
  )
}
