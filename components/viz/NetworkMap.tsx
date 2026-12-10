'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { MAP_HEIGHT, MAP_WIDTH, PARTNER_HIGH_SCHOOLS, PARTNER_UNIVERSITIES, US_PATHS, type MapSchool } from '@/lib/data/venture-studio-map'
import { MONTHS, networkAt } from '@/lib/data/build-ventures-network'
import styles from './viz.module.css'

const NAVY = '#0E0E0C'
const BRONZE = '#FF4F12'

/**
 * BUILD's universities in the order they join: ACU first, then the Minnesota
 * early priorities (Northwestern, Bethel, Gustavus), then the studio list. The
 * list is held at its original length, so the last school drops off.
 */
const GUSTAVUS: MapSchool = { name: 'Gustavus Adolphus College', city: 'St. Peter', state: 'MN', x: 530, y: 175, href: 'https://gustavus.edu' }
const isPriority = (s: MapSchool) => s.name === 'University of Northwestern - St. Paul' || (s.name === 'Bethel University' && s.state === 'MN')
const BUILD_UNIVERSITIES: MapSchool[] = [
  PARTNER_UNIVERSITIES[0],
  ...PARTNER_UNIVERSITIES.filter(isPriority),
  GUSTAVUS,
  ...PARTNER_UNIVERSITIES.slice(1).filter((s) => !isPriority(s)),
].slice(0, PARTNER_UNIVERSITIES.length)

type Active = { school: MapSchool; kind: 'hs' | 'univ' }

/**
 * The Build partner network on a map of the United States, January 2027 to
 * December 2030. The timeline plays once, a second after the map comes into view,
 * starting slowly and speeding up; drag
 * the slider to scrub it. Watch partner high schools
 * (navy) and colleges (bronze) join; the counters show schools and the
 * students on teams that month. Hover or tap a dot for the school and its site.
 */
export function NetworkMap() {
  // Slider position in months, fractional while it glides; the map shows the month it has reached.
  const [pos, setPos] = useState(0)
  const month = Math.min(MONTHS - 1, Math.floor(pos + 0.0001))
  const [playing, setPlaying] = useState(false)
  const [active, setActive] = useState<Active | null>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const point = networkAt(month)

  // Play the timeline once, a second after the map is mostly in view.
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    let start: ReturnType<typeof setTimeout> | undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        start = setTimeout(() => setPlaying(true), 1000)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (start) clearTimeout(start)
    }
  }, [])

  // The thumb glides in one motion, slow at first and then faster; the map and
  // counters step a month each time it passes one.
  useEffect(() => {
    if (!playing) return
    const DURATION = 9500
    let raf = 0
    let t0: number | null = null
    const tick = (now: number) => {
      if (t0 === null) t0 = now
      const t = Math.min(1, (now - t0) / DURATION)
      setPos((MONTHS - 1) * t ** 1.8)
      if (t < 1) raf = requestAnimationFrame(tick)
      else setPlaying(false)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const show = useCallback((a: Active) => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    setActive(a)
  }, [])
  const hide = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setActive(null), 220)
  }, [])
  useEffect(() => () => void (hideTimer.current && clearTimeout(hideTimer.current)), [])

  const hs = PARTNER_HIGH_SCHOOLS.slice(0, point.highSchools)
  const univ = BUILD_UNIVERSITIES.slice(0, point.colleges)

  const dot = (s: MapSchool, kind: 'hs' | 'univ') => (
    <circle
      key={`${kind}-${s.name}-${s.x}`}
      cx={s.x}
      cy={s.y}
      r={3.4}
      fill={kind === 'univ' ? BRONZE : NAVY}
      fillOpacity={kind === 'univ' ? 0.95 : 0.75}
      style={{ stroke: 'var(--bg, var(--bone))' }}
      strokeWidth={0.8}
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

  const fmt = (n: number) => n.toLocaleString('en-US')
  const cardLeft = active ? (active.school.x / MAP_WIDTH) * 100 : 0
  const cardTop = active ? (active.school.y / MAP_HEIGHT) * 100 : 0

  return (
    <div ref={wrapRef} className={styles.mapWrap}>
      <div className={styles.mapLayout}>
        <dl className={styles.countersV}>
          <div>
            <dt>High schools</dt>
            <dd>{fmt(point.highSchools)}</dd>
          </div>
          <div>
            <dt>Universities</dt>
            <dd>{fmt(point.colleges)}</dd>
          </div>
          <div>
            <dt>High school students</dt>
            <dd>{fmt(point.highSchoolStudents)}</dd>
          </div>
          <div>
            <dt>University students</dt>
            <dd>{fmt(point.collegeStudents)}</dd>
          </div>
          <div>
            <dt>Startups per year</dt>
            <dd className={styles.bronze}>{fmt(point.startupsPerYear)}</dd>
          </div>
        </dl>

        <div className={styles.mapFrame}>
          <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} role="img" aria-label={`Map of BUILD partner schools in ${point.label}: ${point.highSchools} high schools and ${point.colleges} colleges.`} className={styles.mapSvg}>
            <path d={US_PATHS.nation} style={{ fill: 'color-mix(in srgb, var(--ink) 5%, transparent)', stroke: 'color-mix(in srgb, var(--ink) 16%, transparent)' }} strokeWidth={1} strokeLinejoin="round" />
            <path d={US_PATHS.borders} fill="none" style={{ stroke: 'color-mix(in srgb, var(--ink) 16%, transparent)' }} strokeWidth={0.8} strokeLinejoin="round" />
            {hs.map((s) => dot(s, 'hs'))}
            {univ.map((s) => dot(s, 'univ'))}
          </svg>
          {active ? (
            <div
              className={`${styles.mapCard} keep-dark`}
              style={{ left: `${cardLeft}%`, top: `${cardTop}%` }}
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

      <div className={styles.sliderRow}>
        <div className={styles.sliderCol}>
          <input
            id="build-network-month"
            type="range"
            min={0}
            max={MONTHS - 1}
            step="any"
            value={pos}
            onChange={(e) => {
              setPlaying(false)
              setPos(Math.round(Number(e.target.value)))
            }}
            aria-valuetext={point.label}
            aria-label="Month"
            className={styles.slider}
          />
          <div className={styles.sliderTicks} aria-hidden="true">
            {[2027, 2028, 2029, 2030].map((y, i) => (
              <span key={y} style={{ left: `${((i * 12) / (MONTHS - 1)) * 100}%`, transform: i ? 'translateX(-50%)' : undefined }}>
                {y}
              </span>
            ))}
          </div>
        </div>
        <p className={styles.sliderLabel}>
          <span>{point.label}</span>
          <span className={styles.sliderTerm}>{point.term} teams</span>
        </p>
      </div>
    </div>
  )
}
