'use client'

import { geoDistance, geoOrthographic, geoPath, type GeoPermissibleObjects } from 'd3-geo'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { feature, mesh } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import countries110 from 'world-atlas/countries-110m.json'
import styles from './viz.module.css'

/**
 * A small globe for the summers-abroad section, drawn like the US map on
 * slide 08: the same grey land, outline and border lines on the page's cream.
 * It can also be dragged. BUILD HQ (Austin) is a large navy
 * pin; the cities are small pins, navy except Quito (the first pilot) in bronze.
 * When a city is showing in the wall beside it (`focus`, which autoplays), the
 * globe turns to centre on it and its pin grows; with no city it turns back.
 *
 * Each time the globe comes into view it swings in from the west: it starts a
 * little west of where it is headed and eases east into place. A city chosen
 * during that swing simply becomes where it is headed.
 */

const SIZE = 440
const R = SIZE / 2 - 8
const NAVY = 'var(--ink)'
const BRONZE = '#FF4F12'

const topo = countries110 as unknown as Topology<{ countries: GeometryCollection; land: GeometryCollection }>
const LAND = feature(topo, topo.objects.land) as GeoPermissibleObjects
const BORDERS = mesh(topo, topo.objects.countries, (a, b) => a !== b) as GeoPermissibleObjects
const LINE = 'color-mix(in srgb, var(--ink) 22%, transparent)'
const FILL = 'color-mix(in srgb, var(--ink) 12%, transparent)'

type Place = { name: string; lon: number; lat: number; big?: 'hq'; gold?: boolean; dx?: number; dy?: number; anchor?: 'start' | 'end' }
const PLACES: Place[] = [
  { name: 'Austin', lon: -97.74, lat: 30.27, big: 'hq' },
  { name: 'Quito', lon: -78.47, lat: -0.18, gold: true },
  { name: 'Seville', lon: -5.98, lat: 37.39, dx: -12, dy: 4, anchor: 'end' },
  { name: 'London', lon: -0.13, lat: 51.51, dx: -12, dy: -14, anchor: 'end' },
  { name: 'Rome', lon: 12.5, lat: 41.9, dx: 10, dy: -12, anchor: 'start' },
]

// Rotation is [-centre longitude, -centre latitude].
const TO: [number, number] = [42, -24] // US upper left, every pin in view
/** The swing-in: how far west of its destination it starts, and how long it takes. */
const SWING_DEG = 45
const SWING_MS = 2400
/** Where the globe waits while off screen: the swing's start for the wall's first city, Quito. */
const QUITO = PLACES.find((p) => p.name === 'Quito')!
const PARKED: [number, number] = [-QUITO.lon + SWING_DEG, -QUITO.lat]

const noop = () => () => {}
const easeOut = (t: number) => 1 - (1 - t) ** 3
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

export function GlobeMap({ focus = null }: { focus?: string | null }) {
  const [rotate, setRotate] = useState<[number, number]>(PARKED)
  const rotateRef = useRef(rotate)
  useEffect(() => {
    rotateRef.current = rotate
  }, [rotate])
  // Drawn only in the browser: tiny float differences between server and
  // browser trigonometry would otherwise break hydration.
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const ref = useRef<SVGSVGElement | null>(null)
  const drag = useRef<{ x: number; y: number; r: [number, number] } | null>(null)
  const anim = useRef(0)
  const target = useRef<[number, number]>(TO)
  const swinging = useRef(false)
  // True once the swing itself is moving (after its short wait for the first city).
  const swingMoving = useRef(false)
  const inView = useRef(false)

  /** Ease from the current view to `to`, the short way round in longitude. */
  const tween = (to: [number, number], ms: number, ease: (t: number) => number, from = rotateRef.current, onDone?: () => void) => {
    cancelAnimationFrame(anim.current)
    let dLon = to[0] - from[0]
    dLon = ((((dLon + 180) % 360) + 360) % 360) - 180
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    const tick = (now: number) => {
      const t = reduced ? 1 : Math.min(1, (now - start) / ms)
      const e = ease(t)
      setRotate([from[0] + dLon * e, from[1] + (to[1] - from[1]) * e])
      if (t < 1) anim.current = requestAnimationFrame(tick)
      else onDone?.()
    }
    anim.current = requestAnimationFrame(tick)
  }
  const tweenRef = useRef(tween)
  useEffect(() => {
    tweenRef.current = tween
  })

  // Swing in from the west every time the globe comes into view. It waits a
  // moment for the wall beside it to settle on its first city, then always
  // heads for whichever city is showing, even if that changes mid-swing.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let wait = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting
        window.clearTimeout(wait)
        if (!entry.isIntersecting) {
          // Wait out of sight at the swing's starting point, so arrival never jumps.
          cancelAnimationFrame(anim.current)
          swinging.current = false
          swingMoving.current = false
          setRotate(PARKED)
          return
        }
        swinging.current = true
        wait = window.setTimeout(() => {
          cancelAnimationFrame(anim.current)
          swingMoving.current = true
          const first = target.current
          const from: [number, number] = [first[0] + SWING_DEG, first[1]]
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          const start = performance.now()
          const tick = (now: number) => {
            const t = reduced ? 1 : Math.min(1, (now - start) / SWING_MS)
            const e = easeOut(t)
            const to = target.current
            let dLon = to[0] - from[0]
            dLon = ((((dLon + 180) % 360) + 360) % 360) - 180
            setRotate([from[0] + dLon * e, from[1] + (to[1] - from[1]) * e])
            if (t < 1) anim.current = requestAnimationFrame(tick)
            else {
              swinging.current = false
              swingMoving.current = false
            }
          }
          anim.current = requestAnimationFrame(tick)
        }, 120)
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(wait)
      cancelAnimationFrame(anim.current)
    }
  }, [])

  // Turn to the showing city, or back to the resting view when there is none.
  useEffect(() => {
    const p = PLACES.find((x) => x.name === focus)
    target.current = p ? [-p.lon, Math.max(-50, Math.min(50, -p.lat))] : TO
    // Off screen, just remember it. Before the swing starts moving, the swing will
    // head for it. Once the swing is moving, a new city takes over from wherever
    // the globe is, turning smoothly instead of the swing jumping to it at the end.
    if (!inView.current) return
    if (swinging.current && !swingMoving.current) return
    swinging.current = false
    swingMoving.current = false
    tweenRef.current(target.current, 900, easeInOut)
  }, [focus])

  const { path, projection } = useMemo(() => {
    const projection = geoOrthographic().scale(R).translate([SIZE / 2, SIZE / 2]).rotate([rotate[0], rotate[1]]).clipAngle(90)
    return { path: geoPath(projection), projection }
  }, [rotate])

  const centre: [number, number] = [-rotate[0], -rotate[1]]

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    cancelAnimationFrame(anim.current)
    swinging.current = false
    swingMoving.current = false
    drag.current = { x: e.clientX, y: e.clientY, r: rotate }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drag.current) return
    const k = 0.35
    const lon = drag.current.r[0] + (e.clientX - drag.current.x) * k
    const lat = Math.max(-60, Math.min(60, drag.current.r[1] - (e.clientY - drag.current.y) * k))
    setRotate([lon, lat])
  }
  const onPointerUp = () => {
    drag.current = null
  }

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className={styles.globe}
      role="img"
      aria-label="Globe showing BUILD HQ in Austin, the first pilot in Quito, and Seville, London and Rome."
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <circle cx={SIZE / 2} cy={SIZE / 2} r={R} style={{ fill: 'var(--bg, var(--bone))' }} />
      {mounted ? (
        <>
          <path d={path(LAND) ?? ''} style={{ fill: FILL, stroke: LINE }} strokeWidth={1} strokeLinejoin="round" />
          <path d={path(BORDERS) ?? ''} fill="none" style={{ stroke: LINE }} strokeWidth={0.8} strokeLinejoin="round" />
        </>
      ) : null}
      <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" style={{ stroke: LINE }} strokeWidth={1} />

      {mounted &&
        PLACES.map((p) => {
          if (geoDistance([p.lon, p.lat], centre) > Math.PI / 2 - 0.04) return null
          const xy = projection([p.lon, p.lat])
          if (!xy) return null
          const [x, y] = xy
          if (p.big) {
            const colour = NAVY
            return (
              <g key={p.name} transform={`translate(${x} ${y})`}>
                <g className={`${styles.pin} ${focus === p.name ? styles.pinOn : ''}`}>
                  <path d="M0 0 C -9 -14 -13 -20 -13 -27 A 13 13 0 1 1 13 -27 C 13 -20 9 -14 0 0 Z" style={{ fill: colour, stroke: "var(--bg, var(--bone))" }} strokeWidth={1.5} />
                  <circle cx={0} cy={-27} r={4.5} style={{ fill: "var(--bg, var(--bone))" }} />
                </g>
                <text x={18} y={-30} style={{ fill: colour }} fontFamily="var(--display)" fontSize={17} fontWeight={420}>
                  BUILD HQ
                </text>
                <text x={18} y={-14} style={{ fill: colour }} fontFamily="var(--mono)" fontSize={9} letterSpacing="0.16em">
                  ACU · AUSTIN
                </text>
              </g>
            )
          }
          return (
            <g key={p.name} transform={`translate(${x} ${y})`}>
              <path className={`${styles.pin} ${focus === p.name ? styles.pinOn : ''}`} d="M0 0 C -5 -8 -7 -11 -7 -15 A 7 7 0 1 1 7 -15 C 7 -11 5 -8 0 0 Z" style={{ fill: p.gold ? BRONZE : NAVY, stroke: "var(--bg, var(--bone))" }} strokeWidth={1} />
              <text x={p.dx ?? 10} y={p.dy ?? -12} textAnchor={p.anchor ?? 'start'} style={{ fill: p.gold ? BRONZE : NAVY }} fontFamily="var(--display)" fontSize={13}>
                {p.name}
              </text>
            </g>
          )
        })}
    </svg>
  )
}
