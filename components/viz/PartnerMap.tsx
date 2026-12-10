'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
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

type Active = { school: MapSchool; kind: 'hs' | 'univ' }

/**
 * A live look at BUILD's partner schools: colleges in signal orange, high
 * schools in gray. Small enough to sit inside one screen. Point at (or tap) a
 * dot for the school and its site.
 */
export function PartnerMap() {
  const [active, setActive] = useState<Active | null>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const show = useCallback((a: Active) => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    setActive(a)
  }, [])
  const hide = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setActive(null), 220)
  }, [])
  useEffect(() => () => void (hideTimer.current && clearTimeout(hideTimer.current)), [])

  const dot = (s: MapSchool, kind: 'hs' | 'univ') => (
    <circle
      key={`${kind}-${s.name}`}
      cx={s.x}
      cy={s.y}
      r={kind === 'univ' ? 7 : 5.5}
      fill={kind === 'univ' ? SIGNAL : GRAY}
      style={{ stroke: 'var(--bg, var(--bone))' }}
      strokeWidth={1.2}
      className={styles.mapDot}
      tabIndex={0}
      role="button"
      aria-label={`${s.name}, ${s.city}, ${s.state}`}
      onMouseEnter={() => show({ school: s, kind })}
      onMouseLeave={hide}
      onFocus={() => show({ school: s, kind })}
      onBlur={hide}
      onClick={() => show({ school: s, kind })}
    />
  )

  return (
    <div className={styles.pmapOnly}>
      <div className={styles.mapFrame}>
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          role="img"
          aria-label={`Map of BUILD partner schools: ${CURRENT_HIGH_SCHOOLS.length} high schools and ${CURRENT_COLLEGES.length} colleges.`}
          className={styles.mapSvg}
        >
          <path d={US_PATHS.nation} style={{ fill: 'color-mix(in srgb, var(--ink) 5%, transparent)', stroke: 'color-mix(in srgb, var(--ink) 16%, transparent)' }} strokeWidth={1} strokeLinejoin="round" />
          <path d={US_PATHS.borders} fill="none" style={{ stroke: 'color-mix(in srgb, var(--ink) 16%, transparent)' }} strokeWidth={0.8} strokeLinejoin="round" />
          {CURRENT_HIGH_SCHOOLS.map((s) => dot(s, 'hs'))}
          {CURRENT_COLLEGES.map((s) => dot(s, 'univ'))}
        </svg>
        {active ? (
          <div
            className={`${styles.mapCard} keep-dark`}
            style={{ left: `${(active.school.x / MAP_WIDTH) * 100}%`, top: `${(active.school.y / MAP_HEIGHT) * 100}%` }}
            onMouseEnter={() => hideTimer.current && clearTimeout(hideTimer.current)}
            onMouseLeave={hide}
          >
            <p className={styles.mapCardKind}>{active.kind === 'univ' ? 'Partner college' : 'Partner high school'}</p>
            <p className={styles.mapCardName}>{active.school.name}</p>
            <p className={styles.mapCardCity}>
              {active.school.city}, {active.school.state}
            </p>
            <a href={active.school.href} target="_blank" rel="noopener noreferrer">
              Visit site &rarr;
            </a>
          </div>
        ) : null}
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
