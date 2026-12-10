'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { PORTFOLIO } from '@/lib/data/build'
import styles from './bv.module.css'

const N = PORTFOLIO.length
const AUTOPLAY_MS = 3400
const pad = (n: number) => String(n).padStart(2, '0')

/**
 * The home page's first screen. The equation sits in the two top corners; in
 * the middle, three prints from the portfolio are fanned on the table; along
 * the bottom runs a tape measure with every company's name on it. The tape
 * plays itself, a name at a time, and centring a name (click it, or use the
 * arrows) brings its print to the front.
 *
 * The tape is the list drawn three times end to end, so it can always slide
 * forward; after a step past either end it jumps, unseen, back to the middle copy.
 */
export function Hero() {
  const [slot, setSlot] = useState(N)
  const [paused, setPaused] = useState(false)
  const active = ((slot % N) + N) % N
  const track = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])

  const place = useCallback((s: number, animate: boolean) => {
    const t = track.current
    const el = items.current[s]
    if (!t || !el) return
    t.style.transition = animate ? '' : 'none'
    t.style.transform = `translateX(${-(el.offsetLeft + el.offsetWidth / 2)}px)`
  }, [])

  useLayoutEffect(() => {
    place(slot, true)
  }, [slot, place])

  useEffect(() => {
    const onResize = () => place(slot, false)
    window.addEventListener('resize', onResize)
    document.fonts?.ready.then(onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [slot, place])

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setTimeout(() => setSlot((s) => s + 1), AUTOPLAY_MS)
    return () => window.clearTimeout(t)
  }, [slot, paused])

  const settle = () => {
    if (slot >= N && slot < 2 * N) return
    const home = N + active
    place(home, false)
    // Let the jump paint before transitions come back on.
    requestAnimationFrame(() => setSlot(home))
  }

  const current = PORTFOLIO[active]

  return (
    <section
      className={styles.hero}
      id="top"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)}
    >
      <p className={`${styles.heroLine} ${styles.heroLeft}`}>
        <b>Proven founders +</b>
        <span>brilliant students</span>
      </p>
      <p className={`${styles.heroLine} ${styles.heroRight}`}>
        <span>= great companies</span>
        <b>for the Kingdom.</b>
      </p>

      <div className={styles.fan} aria-live="polite">
        {PORTFOLIO.map((v, i) => {
          const rel = (i - active + N) % N
          const pos = rel === 0 ? 'c' : rel === 1 ? 'r' : rel === N - 1 ? 'l' : 'x'
          return (
            <figure key={v.name} className={styles.print} data-pos={pos} aria-hidden={pos !== 'c'}>
              {v.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={v.image} alt={pos === 'c' ? v.name : ''} style={{ objectPosition: v.pos }} loading={rel <= 2 || rel === N - 1 ? 'eager' : 'lazy'} />
              ) : null}
            </figure>
          )
        })}
      </div>

      <div className={styles.tape}>
        <span className={styles.tapeTicks} aria-hidden="true" />
        <div className={styles.tapeWindow}>
          <div ref={track} className={styles.tapeTrack} onTransitionEnd={(e) => e.target === e.currentTarget && settle()}>
            {[0, 1, 2].flatMap((copy) =>
              PORTFOLIO.map((v, i) => {
                const s = copy * N + i
                return (
                  <button
                    key={s}
                    ref={(el) => {
                      items.current[s] = el
                    }}
                    type="button"
                    className={styles.tapeName}
                    aria-current={s === slot ? 'true' : undefined}
                    tabIndex={copy === 1 ? 0 : -1}
                    aria-hidden={copy !== 1}
                    onClick={() => setSlot(s)}
                  >
                    {v.label}
                  </button>
                )
              }),
            )}
          </div>
        </div>
        <span className={`${styles.tapeTicks} ${styles.tapeTicksLow}`} aria-hidden="true" />
        <span className={styles.tapeNeedle} aria-hidden="true" />
      </div>

      <div className={styles.heroBar}>
        <span className={styles.heroBarLeft}>Venture studio · Kingdom economy</span>
        <span className={styles.heroCtl}>
          <button type="button" onClick={() => setSlot((s) => s - 1)} aria-label="Previous company">◂◂</button>
          <span>{pad(active + 1)}</span>
          <span aria-hidden="true">{'//'}</span>
          <span>{pad(N)}</span>
          <button type="button" onClick={() => setSlot((s) => s + 1)} aria-label="Next company">▸▸</button>
        </span>
        <span className={styles.heroBarRight}>
          {current.href ? (
            <a href={current.href} target="_blank" rel="noopener noreferrer">
              Visit {current.label} ↗
            </a>
          ) : null}
          <Link href="/builder-scholars#projects">All projects →</Link>
        </span>
      </div>
    </section>
  )
}
