'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { WALL, type Venture } from '@/lib/data/build'
import styles from './hero.module.css'

const SLOGAN = 'Brilliant students + proven founders = world-changing companies'

/**
 * The table: a 12 × 9 grid of small cards, thick in the bottom-right corner and
 * thinning out toward the top-left like cards spread on a table, with the
 * equation's corner kept clear. A cell is filled when a fixed pseudo-random
 * number falls under a chance that rises toward the bottom-right, so the
 * layout is the same on every visit.
 */
const COLS = 12
const ROWS = 9
const rand = (c: number, r: number) => {
  const x = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453
  return x - Math.floor(x)
}
const CELLS: [number, number][] = []
for (let r = 1; r <= ROWS; r++)
  for (let c = 1; c <= COLS; c++) {
    if (c <= 7 && r <= 4) continue
    const d = Math.hypot((COLS - c) / (COLS - 1), (ROWS - r) / (ROWS - 1)) / Math.SQRT2
    if (rand(c, r) < 1.4 - 1.55 * d) CELLS.push([c, r])
  }

/** Preview slots on hover, kept clear of the name in the top-left: left/top/width in % of the stage, and an aspect ratio. Up to six pictures. */
const SLOTS: { l: number; t: number; w: number; a: number }[] = [
  { l: 60, t: 0, w: 16, a: 3 / 4 },
  { l: 80, t: 4, w: 20, a: 3 / 2 },
  { l: 4, t: 38, w: 22, a: 3 / 2 },
  { l: 30, t: 30, w: 14, a: 3 / 4 },
  { l: 48, t: 60, w: 24, a: 3 / 2 },
  { l: 76, t: 56, w: 22, a: 3 / 2 },
]

/** Website captures from the readouts are cropped from the top; photos from the middle. */
const posOf = (src: string, pos?: string) => pos ?? (src.includes('/readouts/') ? 'center top' : undefined)

type Tile = { p: number; src: string; pos?: string }

/** Every picture the wall's projects have, dealt round-robin (covers first) so neighbours differ, one per cell. */
const TILES: Tile[] = (() => {
  const decks = WALL.map((v, p) => [v.image, ...(v.gallery ?? [])].filter((x): x is string => !!x).map((src, k) => ({ p, src, pos: k === 0 ? posOf(src, v.pos) : posOf(src) })))
  const dealt: Tile[] = []
  for (let k = 0; dealt.length < CELLS.length && decks.some((d) => d[k]); k++) for (const d of decks) if (d[k] && dealt.length < CELLS.length) dealt.push(d[k])
  return dealt
})()
/** One focusable card per project, for keyboards. */
const FIRST = new Set(WALL.map((_, p) => TILES.findIndex((t) => t.p === p)))

/** Cells in a shuffled order, so the covers land all over the table rather than in the bottom rows. */
const ORDER = CELLS.map((cell, i) => ({ cell, k: rand(cell[1] * 3.1, cell[0] * 7.7), i }))
  .sort((a, b) => a.k - b.k)
  .map((x) => x.cell)


/** The pictures a project shows on hover: its cover, its gallery, then its mark. */
function previewOf(v: Venture): { src: string; logo?: boolean; pos?: string }[] {
  const out: { src: string; logo?: boolean; pos?: string }[] = []
  if (v.image && !(v.gallery?.length && v.gallery.length >= SLOTS.length)) out.push({ src: v.image, pos: posOf(v.image, v.pos) })
  for (const g of v.gallery ?? []) out.push({ src: g, pos: posOf(g) })
  if (v.logo) out.push({ src: v.logo, logo: true })
  return out.slice(0, SLOTS.length)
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
 * Above the fold: every project as a card, stacked up in the bottom-right, with
 * the studio's equation in the top-left. Point at a card and the wall clears; that
 * project's pictures click into place one at a time, in colour, and its name
 * types in where the line was.
 */
export function HeroGrid() {
  const [active, setActive] = useState<number | null>(null)
  const [shown, setShown] = useState(0)
  const timer = useRef<number | null>(null)
  const project = active === null ? null : WALL[active]
  const pics = project ? previewOf(project) : []
  const line = useScramble(project ? project.name : '')

  useEffect(() => {
    if (timer.current) window.clearInterval(timer.current)
    if (active === null) return
    let n = 0
    timer.current = window.setInterval(() => {
      n += 1
      setShown(n)
      if (n >= SLOTS.length && timer.current) window.clearInterval(timer.current)
    }, 90)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [active])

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
    <section className={styles.hero} id="top" data-active={project ? '' : undefined}>
      <div className={styles.stage}>
        <ul className={styles.wall} aria-label="Projects">
          {TILES.map((t, i) => {
            const [c, r] = ORDER[i]
            const v = WALL[t.p]
            return (
              <li
                key={t.src}
                className={styles.card}
                style={{ gridColumn: c, gridRow: r, '--i': i } as React.CSSProperties}
                data-on={active === t.p ? '' : undefined}
                onPointerEnter={enter(t.p)}
                onPointerLeave={leave}
              >
                <a href={v.href} target="_blank" rel="noopener noreferrer" aria-label={v.name} tabIndex={FIRST.has(i) ? 0 : -1} onFocus={() => setActive(t.p)} onBlur={() => setActive(null)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.src} alt="" style={{ objectPosition: t.pos }} loading={i < 24 ? 'eager' : 'lazy'} />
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
              <span>Brilliant students</span>
              <span>
                <i>+</i> proven founders
              </span>
              <span className={styles.eqSum}>World-changing companies</span>
            </p>
          )}
        </div>

        <div className={styles.preview} aria-hidden="true">
          {project
            ? pics.map((p, i) => {
                const s = SLOTS[i]
                return (
                  <span
                    key={`${project.name}-${p.src}`}
                    className={`${styles.pic} ${p.logo ? styles.picLogo : ''}`}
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
        </div>
      </div>

      <h1 className={styles.srOnly}>{SLOGAN}</h1>

      <div className={styles.bar}>
        <span>Venture studio · Kingdom economy</span>
        <span>{project ? `${String((active ?? 0) + 1).padStart(2, '0')} / ${WALL.length}` : `${WALL.length} projects + dozens more`}</span>
        <Link href="/builder-scholars#projects">All projects →</Link>
      </div>
    </section>
  )
}
