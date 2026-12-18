'use client'

import { useEffect, useRef, useState } from 'react'
import { MAP_HEIGHT, MAP_WIDTH, PARTNER_HIGH_SCHOOLS, PARTNER_UNIVERSITIES, US_PATHS, type MapSchool } from '@/lib/data/venture-studio-map'
import styles from './viz.module.css'

const SIGNAL = '#FF4F12'
const GRAY = '#8C8A84'

/**
 * Today's partner schools. The map data lists the partner high schools we have
 * now first (21 of them); colleges are picked by name. Add schools here as
 * they sign on.
 */
export const CURRENT_HIGH_SCHOOLS = PARTNER_HIGH_SCHOOLS.slice(0, 21)
const COLLEGES: [name: string, state: string][] = [
  ['Austin Christian University', 'TX'],
  ['Southeastern University', 'FL'],
  ['Indiana Wesleyan University', 'IN'],
  ['Wheaton College', 'IL'],
  ['Biola University', 'CA'],
  ['Taylor University', 'IN'],
  ['Bethel University', 'MN'],
]
export const CURRENT_COLLEGES = COLLEGES.map(([n, st]) => PARTNER_UNIVERSITIES.find((u) => u.name === n && u.state === st)).filter((u): u is MapSchool => !!u)

/**
 * The map shows twice today's schools for now (Dec 2026): the partners above
 * plus an equal number more from the map data, so the network reads as the
 * national one it is becoming. Dots carry no names while the list is not final.
 */
/** Pick `n` more schools spread across the country: each pick is the school farthest from every dot already placed. */
function spread(pool: MapSchool[], placed: MapSchool[], n: number) {
  const out: MapSchool[] = []
  const all = [...placed]
  const left = pool.filter((p) => !placed.includes(p))
  while (out.length < n && left.length) {
    let best = 0
    let bestD = -1
    left.forEach((p, i) => {
      const d = Math.min(...all.map((q) => Math.hypot(p.x - q.x, p.y - q.y)))
      if (d > bestD) {
        bestD = d
        best = i
      }
    })
    const [pick] = left.splice(best, 1)
    out.push(pick)
    all.push(pick)
  }
  return out
}
const MORE_COLLEGES = spread(PARTNER_UNIVERSITIES, CURRENT_COLLEGES, CURRENT_COLLEGES.length)
const MORE_HIGH_SCHOOLS = spread(PARTNER_HIGH_SCHOOLS, [...CURRENT_HIGH_SCHOOLS, ...CURRENT_COLLEGES, ...MORE_COLLEGES], CURRENT_HIGH_SCHOOLS.length)
const DOTS = [
  ...[...CURRENT_HIGH_SCHOOLS, ...MORE_HIGH_SCHOOLS].map((s) => ({ s, univ: false })),
  ...[...CURRENT_COLLEGES, ...MORE_COLLEGES].map((s) => ({ s, univ: true })),
]
/** The order the dots light up: a fixed shuffle, so it looks like a constellation rather than a sweep. */
const rank = (i: number) => {
  const x = Math.sin(i * 91.7 + 7.3) * 43758.5453
  return x - Math.floor(x)
}
const ORDER = DOTS.map((_, i) => i).sort((a, b) => rank(a) - rank(b))
const STEP = 2000 / DOTS.length
const DELAY = new Map(ORDER.map((i, k) => [i, Math.round(k * STEP)]))

/**
 * Build's partner schools: colleges in signal orange, high schools in gray.
 * When the map comes on screen the dots appear one by one, like a
 * constellation, over about two seconds.
 */
export function PartnerMap() {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        setOn(true)
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className={styles.pmapOnly} ref={ref}>
      <div className={styles.mapFrame} data-on={on ? '' : undefined}>
        <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} role="img" aria-label="Map of Build partner schools across the United States." className={styles.mapSvg}>
          <path d={US_PATHS.nation} style={{ fill: 'color-mix(in srgb, var(--ink) 5%, transparent)', stroke: 'color-mix(in srgb, var(--ink) 16%, transparent)' }} strokeWidth={1} strokeLinejoin="round" />
          <path d={US_PATHS.borders} fill="none" style={{ stroke: 'color-mix(in srgb, var(--ink) 16%, transparent)' }} strokeWidth={0.8} strokeLinejoin="round" />
          {DOTS.map(({ s, univ }, i) => (
            <circle
              key={`${univ ? 'u' : 'h'}-${s.name}-${s.state}`}
              cx={s.x}
              cy={s.y}
              r={univ ? 7 : 5.5}
              fill={univ ? SIGNAL : GRAY}
              style={{ stroke: 'var(--bg, var(--bone))', animationDelay: `${DELAY.get(i)}ms` }}
              strokeWidth={1.2}
              className={styles.pmapDot}
              aria-hidden="true"
            />
          ))}
        </svg>
      </div>
    </div>
  )
}

/** The key, with today's counts: orange colleges, gray high schools. */
export function PartnerLegend() {
  return (
    <div className={styles.pmapSide}>
      <ul className={styles.legend}>
        <li>
          <i style={{ background: SIGNAL }} aria-hidden="true" />
          <span>Partner college</span>
          <b>{CURRENT_COLLEGES.length}</b>
        </li>
        <li>
          <i style={{ background: GRAY }} aria-hidden="true" />
          <span>Partner high school</span>
          <b>{CURRENT_HIGH_SCHOOLS.length}</b>
        </li>
      </ul>
      <p className={styles.pmapNote}>
        <i className={styles.live} aria-hidden="true" /> Live: updated as schools join
      </p>
    </div>
  )
}
