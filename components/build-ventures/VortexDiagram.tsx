'use client'

/**
 * Slide 01B: BUILD as a flat 2D "drain".
 *
 * Light grey particles are pulled in from three far corners (brilliant students
 * from the NW, investors and partners from the SW, founders and operators from
 * the SE). Each stream starts wide and narrows like a horn, then spirals
 * clockwise into the centre. In the centre the particles turn brand gold and
 * are shot out to the NE, spreading again in a bell: concentrated investable
 * opportunities and elite young talent.
 *
 * Canvas 2D, polar coordinates around the centre (y down, so a growing angle
 * turns clockwise). Animates only while on screen; reduced motion gets a
 * still frame.
 */

import { useEffect, useRef } from 'react'
import styles from './build.module.css'

const DEG = Math.PI / 180
const SOURCES = [225 * DEG, 135 * DEG, 45 * DEG] // NW, SW, SE
const OUT = -45 * DEG // NE
const COUNT = 6300
const PACE = 0.6 // overall speed of the animation

const GREY = [184, 189, 192]
const GOLD = [151, 98, 48] // brand bronze, the page's gold accent

// Distances as fractions of the canvas size.
const R_FAR = 0.5 // where streams start / the spray ends
const R_SWIRL = 0.34 // horn is narrow; the spiral takes over
const R_CORE = 0.095
const SPREAD_IN = 24 * DEG
const SPREAD_OUT = 28 * DEG
const SWIRL_K = 0.95 // a moderate twist (≈ 70°) on the way in, not a wrap

type P = {
  mode: 0 | 2 // 0 falling in (funnel into vortex), 2 outflow
  src: number
  r: number
  a: number
  off: number // angular offset from the stream's axis
  r0: number
  core: number // seconds spent in the core
  size: number
  speed: number
  ph: number // spiral phase accumulated so far
  coreR: number // radius this particle settles to inside the vortex
  rot: number // radians turned inside the vortex
  fringe: boolean // a straggler from outside the bell
  jit: number // this particle's own twist and spin rate
  exitA: number // where on the vortex this particle leaves
  sx: number // outflow start point and distance travelled (fractions of the canvas)
  sy: number
  d: number
}

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const wrap = (a: number) => ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t))

function spawn(p: P, fresh = false) {
  p.mode = 0
  p.src = Math.floor(Math.random() * 3)
  p.fringe = Math.random() < 0.18
  p.r0 = R_FAR * (p.fringe ? 0.55 + Math.random() * 0.6 : 0.84 + Math.random() * 0.22)
  p.r = fresh ? R_CORE + Math.random() * (p.r0 - R_CORE) : p.r0
  // Bias offsets toward the axis so each horn has a dense middle; stragglers
  // come from well outside the bell.
  const u = Math.random() * 2 - 1
  p.off = p.fringe
    ? Math.sign(u) * (SPREAD_IN * 0.9 + Math.abs(u) * 38 * DEG)
    : Math.sign(u) * Math.pow(Math.abs(u), 1.4) * SPREAD_IN
  p.rot = 0
  p.jit = 0.55 + Math.random() * 0.9
  // Spread exits over a ~70° arc so no single gate empties one patch.
  p.exitA = OUT + (Math.random() - 0.5) * 1.25
  p.a = SOURCES[p.src] + p.off
  p.core = 0
  p.ph = 0
  p.coreR = R_CORE * (0.03 + 0.8 * Math.pow(Math.random(), 1.3))
  p.size = 1.3 + Math.random() * 1.5
  p.speed = 0.8 + Math.random() * 0.45
}

function step(p: P, dt: number) {
  if (p.mode === 0) {
    // One continuous fall: inward along the horn, slowing as it reaches its
    // own depth in the vortex while the spin rises. No hand-off, no ring.
    const near = 1 - p.r / R_FAR
    const settle = 0.2 + 0.8 * clamp((p.r - p.coreR) / (R_CORE * 1.4))
    const dr = (0.06 + 0.09 * near) * p.speed * settle * dt
    p.r = Math.max(p.coreR, p.r - dr)
    const horn = (p.fringe ? 0.3 : 0.5) + (p.fringe ? 0.7 : 0.5) * Math.pow(clamp((p.r - R_CORE) / (p.r0 - R_CORE)), p.fringe ? 0.7 : 0.9)
    // The gentle twist of the funnel…
    const swirl = clamp((R_SWIRL * 1.45 - p.r) / (R_SWIRL * 0.7))
    p.ph += (swirl * SWIRL_K * (0.85 + 0.17 * p.jit) * dr) / p.r
    // …blending smoothly into orbital spin near the centre. Each particle
    // spins at its own rate, which smears the streams into one gradient.
    const orbit = clamp((R_CORE * 2.2 - p.r) / (R_CORE * 1.6))
    const w = orbit * p.jit * (0.3 / Math.max(p.r, R_CORE * 0.2)) * dt
    p.ph += w
    p.rot += w
    p.a = SOURCES[p.src] + p.off * horn + p.ph
    const toExit = wrap(p.exitA - p.a)
    if (p.rot > Math.PI * 2 && p.r <= p.coreR * 1.08 && (toExit < 0.1 || toExit > Math.PI * 2 - 0.1)) {
      p.exitA = p.a
      p.sx = Math.cos(p.a) * p.r
      p.sy = Math.sin(p.a) * p.r
      p.d = 0
      p.mode = 2
      const u = Math.random() * 2 - 1
      p.off = Math.sign(u) * Math.pow(Math.abs(u), 1.3) * SPREAD_OUT
      p.coreR = p.r
      p.r0 = R_FAR * (0.82 + Math.random() * 0.2)
    }
  } else {
    // Straight out to the NE from wherever the particle left the vortex.
    // Each fires along its own fixed heading; the lateral spread grows a
    // little faster than the distance, so the spray flares into a bell and
    // never bends back on itself.
    const L = p.r0
    const t = clamp(p.d / L)
    p.d += (0.36 - 0.24 * t) * p.speed * dt
    const ux = Math.cos(OUT)
    const uy = Math.sin(OUT)
    const lat = Math.tan(p.off) * L * Math.pow(clamp(p.d / L), 1.25)
    const x = p.sx + ux * p.d - uy * lat
    const y = p.sy + uy * p.d + ux * lat
    p.r = Math.hypot(x, y)
    p.a = Math.atan2(y, x)
    if (p.d >= L) spawn(p)
  }
}

function colour(p: P): [number[], number] {
  if (p.mode === 0) {
    // Light grey through the funnel and most of the vortex; the turn to gold
    // comes late, over the last stretch before the particle is shot out
    // (its final quarter-turn at its own depth).
    // Only once the particle has done its full turn, and only over the last
    // ~100° of travel before it reaches the NE exit.
    const ready = p.rot > Math.PI * 2 && p.r <= p.coreR * 1.08
    const toExit = wrap(p.exitA - p.a) // clockwise distance still to travel
    const t = ready ? Math.pow(clamp(1 - toExit / (Math.PI * 0.4)), 2) : 0
    const fadeIn = clamp((p.r0 - p.r) / 0.08)
    return [mix(GREY, GOLD, t), ((p.fringe ? 0.55 : 0.72) + 0.25 * t) * fadeIn]
  }
  const t = clamp(p.d / p.r0)
  return [GOLD, 0.95 * (1 - clamp((t - 0.7) / 0.3))]
}

export function VortexDiagram({ className = '' }: { className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const box = boxRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!box || !canvas || !ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ps: P[] = Array.from({ length: COUNT }, () => {
      const p = {} as P
      spawn(p, true)
      return p
    })
    // Warm up so the drain is already running on first paint.
    for (let i = 0; i < 2500; i++) ps.forEach((p) => step(p, 1 / 60))

    let S = 1
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      S = box.clientWidth
      canvas.width = Math.round(S * dpr)
      canvas.height = Math.round(S * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(box)

    const draw = () => {
      // A translucent wash leaves short motion trails.
      ctx.clearRect(0, 0, S, S)
      const dot = Math.max(0.625, 0.975 * (S / 520))
      const band = S * 0.16
      const cx = S / 2
      const cy = S / 2
      for (const p of ps) {
        const [c, al] = colour(p)
        if (al <= 0.01) continue
        ctx.fillStyle = `rgba(${c},${al.toFixed(3)})`
        const x = cx + Math.cos(p.a) * p.r * S
        const y = cy + Math.sin(p.a) * p.r * S
        // Fade to nothing well before any edge of the frame.
        const edge = Math.min(x, S - x, y, S - y)
        const ef = clamp((edge - S * 0.02) / band)
        if (ef <= 0) continue
        ctx.globalAlpha = ef * ef
        ctx.beginPath()
        ctx.arc(x, y, dot, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    let raf = 0
    let last = performance.now()
    let visible = true
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ps.forEach((p) => step(p, dt * PACE))
      draw()
      if (visible) raf = requestAnimationFrame(frame)
    }
    if (reduce) draw()
    else raf = requestAnimationFrame(frame)

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduce) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(box)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
    }
  }, [])

  return (
    <div ref={boxRef} className={`${styles.vx} ${className}`}>
      <canvas ref={canvasRef} className={styles.vxCanvas} role="img" aria-label="Particles drawn in from three sides, swirling into BUILD and sprayed out to the northeast" />
      <p className={styles.srOnly}>
        Students, investors and founders are drawn in from three directions and swirl into BUILD at the centre. Out of it
        comes a stream of investable opportunities and a talent pipeline.
      </p>
      <span className={styles.vxCore} aria-hidden="true">BUILD</span>
      <span className={`${styles.vxLabel} ${styles.vxNW}`}>Students</span>
      <span className={`${styles.vxLabel} ${styles.vxSW}`}>Investors</span>
      <span className={`${styles.vxLabel} ${styles.vxSE}`}>Founders</span>
      <span className={`${styles.vxLabel} ${styles.vxGold} ${styles.vxNE}`}>Investable Opportunities<br />&amp; Talent Pipeline</span>
    </div>
  )
}
