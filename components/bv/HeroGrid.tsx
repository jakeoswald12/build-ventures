'use client'

import { useEffect, useRef, useState } from 'react'
import { WALL, type Venture } from '@/lib/data/build'
import { HERO_PROJECTS } from '@/lib/data/hero-projects'
import styles from './hero.module.css'

const SLOGAN = 'Proven founders + brilliant students = world-changing companies'
/** The equation's sum, typed in on load; the first word is the accent. */
const SUM = 'World-changing companies'

/**
 * The table: an 11 × 8 grid of small cards, thick in the bottom-right corner and
 * thinning out toward the top-left like cards spread on a table, with the
 * equation's block (columns 2–7, rows 2–5) kept clear, apart from the cells in FORCED. Cells are filled best-first by a score that
 * rises toward the bottom-right with a fixed pseudo-random jitter, one per
 * photograph, so the layout is the same on every visit.
 */
const COLS = 11
const ROWS = 8
const rand = (c: number, r: number) => {
  const x = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453
  return x - Math.floor(x)
}
const CANDIDATES: { cell: [number, number]; score: number }[] = []
for (let r = 1; r <= ROWS; r++)
  for (let c = 1; c <= COLS; c++) {
    if (c >= 2 && c <= 7 && r >= 2 && r <= 5) continue
    const d = Math.hypot((COLS - c) / (COLS - 1), (ROWS - r) / (ROWS - 1)) / Math.SQRT2
    CANDIDATES.push({ cell: [c, r], score: 1.4 - 1.2 * d - 0.6 * rand(c, r) })
  }

/** A spot on the stage, in % of its width/height; pictures also carry an aspect ratio. */
type Spot = { l: number; t: number; w: number }
type Layout = { pics: (Spot & { a: number })[]; about: Spot; did: Spot; disc: Spot }
/**
 * Four arrangements of a project's pictures and words on hover, all kept clear
 * of the name in the top-left. Each project is given one (by its place in the
 * wall), so neighbouring projects look different.
 */
const LAYOUTS: Layout[] = [
  {
    pics: [
      { l: 61, t: 4, w: 16, a: 3 / 4 },
      { l: 80, t: 8, w: 18, a: 1 },
      { l: 4, t: 60, w: 22, a: 3 / 2 },
      { l: 60, t: 56, w: 22, a: 3 / 2 },
    ],
    about: { l: 29, t: 58, w: 24 },
    did: { l: 29, t: 72, w: 24 },
    disc: { l: 85, t: 48, w: 13 },
  },
  {
    pics: [
      { l: 64, t: 6, w: 24, a: 3 / 2 },
      { l: 5, t: 56, w: 15, a: 3 / 4 },
      { l: 22, t: 63, w: 20, a: 3 / 2 },
      { l: 77, t: 44, w: 18, a: 3 / 4 },
    ],
    about: { l: 47, t: 50, w: 25 },
    did: { l: 47, t: 64, w: 25 },
    disc: { l: 47, t: 80, w: 25 },
  },
  {
    pics: [
      { l: 58, t: 3, w: 20, a: 3 / 2 },
      { l: 80, t: 3, w: 17, a: 3 / 4 },
      { l: 58, t: 29, w: 18, a: 1 },
      { l: 4, t: 62, w: 28, a: 3 / 2 },
    ],
    about: { l: 36, t: 63, w: 22 },
    did: { l: 80, t: 45, w: 17 },
    disc: { l: 36, t: 81, w: 22 },
  },
  {
    pics: [
      { l: 72, t: 4, w: 25, a: 3 / 2 },
      { l: 57, t: 36, w: 16, a: 3 / 4 },
      { l: 76, t: 40, w: 21, a: 1 },
      { l: 30, t: 66, w: 24, a: 3 / 2 },
    ],
    about: { l: 4, t: 57, w: 22 },
    did: { l: 4, t: 71, w: 22 },
    disc: { l: 58, t: 76, w: 16 },
  },
]
/** Every project shows three or four pictures on hover. */
const MAX_PICS = 4
const MIN_PICS = 3

/** Website captures from the readouts are cropped from the top; photos from the middle. */
const posOf = (src: string, pos?: string) => pos ?? (src.includes('/readouts/') ? 'center top' : undefined)

type Tile = { p: number; src: string; pos?: string }

/** How many cards the wall holds: the table's look (thick bottom-right, thinning to the top-left), not one per photograph. */
const WALL_SIZE = 39

/**
 * The wall's pictures, dealt round-robin (every project's cover first, then
 * second photos, and so on) so every project gets a card before any gets two,
 * and neighbours differ. No picture appears twice.
 */
const TILES: Tile[] = (() => {
  const decks = WALL.map((v, p) => [v.image, ...(v.gallery ?? [])].filter((x): x is string => !!x).map((src, k) => ({ p, src, pos: k === 0 ? posOf(src, v.pos) : posOf(src) })))
  const dealt: Tile[] = []
  for (let k = 0; decks.some((d) => d[k]); k++) for (const d of decks) if (d[k]) dealt.push(d[k])
  return dealt.slice(0, Math.min(WALL_SIZE, CANDIDATES.length))
})()
/** Cells Jake asked to always hold a card: columns D and F, fourth row up; columns A and C, second row up. */
const FORCED: [number, number][] = [
  [4, 5],
  [6, 5],
  [1, 7],
  [3, 7],
]
const CELLS = [
  ...FORCED,
  ...[...CANDIDATES]
    .filter((x) => !FORCED.some(([c, r]) => c === x.cell[0] && r === x.cell[1]))
    .sort((a, b) => b.score - a.score)
    .slice(0, TILES.length - FORCED.length)
    .map((x) => x.cell),
]
/** One focusable card per project, for keyboards. */
const FIRST = new Set(WALL.map((_, p) => TILES.findIndex((t) => t.p === p)))

/** Cells in a shuffled order, so the covers land all over the table rather than in the bottom rows. */
const ORDER = CELLS.map((cell, i) => ({ cell, k: rand(cell[1] * 3.1, cell[0] * 7.7), i }))
  .sort((a, b) => a.k - b.k)
  .map((x) => x.cell)

/** The pictures a project shows on hover: its photographs, cover first, three or four of them (its logo makes up a third if it has only two). */
function previewOf(v: Venture): { src: string; logo?: boolean; pos?: string }[] {
  const out: { src: string; logo?: boolean; pos?: string }[] = []
  if (v.image) out.push({ src: v.image, pos: posOf(v.image, v.pos) })
  for (const g of v.gallery ?? []) out.push({ src: g, pos: posOf(g) })
  if (out.length < MIN_PICS && v.logo) out.push({ src: v.logo, logo: true })
  return out.slice(0, MAX_PICS)
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/+*'

/** Types `text` in over a few frames, letters settling left to right. */
function useScramble(text: string) {
  const [out, setOut] = useState(text)
  useEffect(() => {
    let frame = 0
    const total = Math.min(18, 8 + text.length / 4)
    const id = window.setInterval(() => {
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
    return () => window.clearInterval(id)
  }, [text])
  return out
}

/**
 * On load: the same type-in as a project's name on hover (useScramble above):
 * letters settle left to right over a few 28 ms frames. Returns null until it
 * starts, so the server render stays invisible rather than flashing the words.
 */
function useScrambleIn(text: string) {
  const [out, setOut] = useState<string | null>(null)
  useEffect(() => {
    let frame = 0
    const total = Math.min(18, 8 + text.length / 4)
    const id = window.setInterval(() => {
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
    return () => window.clearInterval(id)
  }, [text])
  return out
}

/**
 * The wall's load-in: cards appear one at a time, about 30 a second, in their
 * dealt order, and each waits for its own picture, so they never arrive in
 * batches as downloads finish. A card whose picture is slow is shown anyway
 * after a short wait so the run never stalls.
 */
function useLoadIn(total: number, every = 33, patience = 700) {
  const ready = useRef<Set<number>>(new Set())
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.setTimeout(() => setCount(total), 0)
      return () => window.clearTimeout(id)
    }
    let n = 0
    let waited = 0
    const id = window.setInterval(() => {
      if (n >= total) return window.clearInterval(id)
      if (ready.current.has(n) || waited >= patience) {
        n += 1
        waited = 0
        setCount(n)
      } else waited += every
    }, every)
    return () => window.clearInterval(id)
  }, [total, every, patience])
  return { count, loaded: (i: number) => void ready.current.add(i) }
}

/**
 * Keeps `lit` random cards in colour at once. Every `every` ms the one that has
 * been lit longest hands over to a new random card (never one already lit), so
 * the three change one at a time on staggered cycles, not as a set. The CSS
 * fades each card in and out. Off for reduced motion.
 */
function useTwinkle(count: number, running: boolean, lit = 3, every = 900) {
  const [on, setOn] = useState<number[]>([])
  useEffect(() => {
    if (!running || count <= lit || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const fresh = (taken: number[]) => {
      let n = Math.floor(Math.random() * count)
      while (taken.includes(n)) n = (n + 1) % count
      return n
    }
    // Add the first few one by one, then keep swapping out the oldest.
    const id = window.setInterval(() => {
      setOn((cur) => {
        const next = cur.length >= lit ? cur.slice(1) : cur
        return [...next, fresh(cur)]
      })
    }, every)
    return () => window.clearInterval(id)
  }, [count, running, lit, every])
  return running ? on : []
}

/**
 * Above the fold: every project as a card, stacked up in the bottom-right, with
 * the studio's equation in the top-left. Point at a card and the wall clears; that
 * project's pictures click into place one at a time, in colour, and its name
 * types in where the line was.
 */
/** Trial: every card in colour all the time, no twinkle. Set false to go back to grey cards that twinkle. */
const ALL_COLOUR = true

export function HeroGrid() {
  const [active, setActive] = useState<number | null>(null)
  const [shown, setShown] = useState(0)
  const timer = useRef<number | null>(null)
  const project = active === null ? null : WALL[active]
  const pics = project ? previewOf(project) : []
  const layout = LAYOUTS[(active ?? 0) % LAYOUTS.length]
  const copy = project ? HERO_PROJECTS[project.name] : undefined
  // Pictures first, then the three blocks of words, one step each.
  const steps = pics.length + (copy ? 3 : 0)
  const seen = useLoadIn(TILES.length)
  const line = useScramble(project ? project.name : '')
  const sum = useScrambleIn(SUM)
  const twinkle = useTwinkle(TILES.length, active === null && !ALL_COLOUR)

  useEffect(() => {
    if (timer.current) window.clearInterval(timer.current)
    if (active === null) return
    let n = 0
    timer.current = window.setInterval(() => {
      n += 1
      setShown(n)
      if (n >= steps && timer.current) window.clearInterval(timer.current)
    }, 90)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [active, steps])

  const enter = (i: number) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    setShown(0)
    setActive(i)
  }
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    setActive(null)
    setShown(0)
  }

  return (
    <section className={styles.hero} id="top" data-active={project ? '' : undefined} data-colour={ALL_COLOUR ? '' : undefined}>
      <div className={styles.stage}>
        <ul className={styles.wall} aria-label="Projects">
          {TILES.map((t, i) => {
            const [c, r] = ORDER[i]
            const v = WALL[t.p]
            return (
              <li
                key={`${t.src}-${i}`}
                className={styles.card}
                style={{ gridColumn: c, gridRow: r, '--i': i } as React.CSSProperties}
                data-on={active === t.p ? '' : undefined}
                data-twinkle={twinkle.includes(i) ? '' : undefined}
                data-in={i < seen.count ? '' : undefined}
                onPointerEnter={enter(t.p)}
                onPointerLeave={leave}
              >
                <a href={v.href} target="_blank" rel="noopener noreferrer" aria-label={v.name} tabIndex={FIRST.has(i) ? 0 : -1} onFocus={() => setActive(t.p)} onBlur={() => setActive(null)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.src} alt="" style={{ objectPosition: t.pos }} onLoad={() => seen.loaded(i)} onError={() => seen.loaded(i)} ref={(el) => { if (el?.complete) seen.loaded(i) }} />
                </a>
              </li>
            )
          })}
        </ul>

        <div className={styles.line} aria-hidden="true">
          {project ? (
            <p className={styles.lineName}>{line}</p>
          ) : (
            <p className={styles.eq}>
              Proven founders <i>+</i> brilliant students <i>=</i>{' '}
              <b style={sum === null ? { opacity: 0 } : undefined}>{sum ?? SUM}</b>
            </p>
          )}
        </div>

        <div className={styles.preview} aria-hidden="true">
          {project
            ? pics.map((p, i) => {
                const s = layout.pics[i]
                return (
                  <span
                    key={`${project.name}-${p.src}`}
                    className={`${styles.pic} ${p.logo ? `${styles.picLogo} keep-dark` : ''}`}
                    data-show={i < shown ? '' : undefined}
                    style={{ left: `${s.l}%`, top: `${s.t}%`, width: `${s.w}%`, aspectRatio: s.a }}
                  >
                    {p.logo ? (
                      <i style={{ WebkitMaskImage: `url(${p.src})`, maskImage: `url(${p.src})` }} />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.src} alt="" style={{ objectPosition: p.pos }} />
                    )}
                  </span>
                )
              })
            : null}
          {project && copy ? (
            <>
              <p className={styles.copy} data-show={shown > pics.length ? '' : undefined} style={{ left: `${layout.about.l}%`, top: `${layout.about.t}%`, width: `${layout.about.w}%` }}>
                <span>The company</span>
                {copy.about}
              </p>
              <p className={styles.copy} data-show={shown > pics.length + 1 ? '' : undefined} style={{ left: `${layout.did.l}%`, top: `${layout.did.t}%`, width: `${layout.did.w}%` }}>
                <span>What we did</span>
                {copy.did}
              </p>
              <div className={styles.copy} data-show={shown > pics.length + 2 ? '' : undefined} style={{ left: `${layout.disc.l}%`, top: `${layout.disc.t}%`, width: `${layout.disc.w}%` }}>
                <span>Disciplines</span>
                <ul>
                  {copy.disciplines.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </>
          ) : null}
        </div>
      </div>

      <h1 className={styles.srOnly}>{SLOGAN}</h1>

    </section>
  )
}
