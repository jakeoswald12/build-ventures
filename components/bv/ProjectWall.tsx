'use client'

import { useEffect, useRef, useState } from 'react'
import { PORTFOLIO } from '@/lib/data/build'
import styles from './bv.module.css'

/**
 * Real companies, real experience (/builder-scholars2): the projects as a wall
 * of small cards like the home page hero's, on the same 11-column grid: thick
 * in the bottom-right, thinning toward the top-left, kept clear of the title.
 * In colour; pointing at a card zooms it gently and shows its project's name,
 * and clicking opens the project. When the panel comes into view the cards
 * blink in one at a time in a scattered order, the way the hero's do.
 */
const COLS = 11
const ROWS = 8
const rand = (c: number, r: number) => {
  const x = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453
  return x - Math.floor(x)
}
/** The title and its paragraph sit in columns 1–6 of rows 1–4. */
const clear = (c: number, r: number) => c <= 6 && r <= 4
const CELLS: [number, number][] = (() => {
  const all: { cell: [number, number]; score: number }[] = []
  for (let r = 1; r <= ROWS; r++)
    for (let c = 1; c <= COLS; c++) {
      if (clear(c, r)) continue
      const d = Math.hypot((COLS - c) / (COLS - 1), (ROWS - r) / (ROWS - 1)) / Math.SQRT2
      all.push({ cell: [c, r], score: 1.4 - 1.25 * d - 0.6 * rand(c, r) })
    }
  const picked = all
    .sort((a, b) => b.score - a.score)
    .slice(0, 36)
    .map((x) => x.cell)
  // Jake's placements (column, row): the lone card at the top of column 10 moves down a row to the last
  // column, and one more card fills column 8 of that row.
  return [...picked.map(([c, r]): [number, number] => (c === 10 && r === 1 ? [11, 2] : [c, r])), [8, 2] as [number, number]]
})()

type Tile = { name: string; href?: string; src: string; pos?: string }
/** Every project's cover first, then second pictures and so on, so neighbours differ and nothing repeats. */
const TILES: Tile[] = (() => {
  const decks = PORTFOLIO.map((v) =>
    [v.image, ...(v.gallery ?? [])].filter((x): x is string => !!x).map((src, k) => ({ name: v.name, href: v.href, src, pos: k === 0 ? v.pos : undefined })),
  )
  const out: Tile[] = []
  for (let k = 0; decks.some((d) => d[k]); k++) for (const d of decks) if (d[k]) out.push(d[k])
  return out.slice(0, CELLS.length)
})()
/** The order the cards blink in: scattered across the wall, the same on every visit. */
const ORDER = TILES.map((_, i) => ({ i, k: rand(CELLS[i][1] * 3.1, CELLS[i][0] * 7.7) }))
  .sort((a, b) => a.k - b.k)
  .map((x) => x.i)

export function ProjectWall() {
  const ref = useRef<HTMLDivElement>(null)
  const ready = useRef<Set<number>>(new Set())
  const [count, setCount] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.setTimeout(() => setCount(TILES.length), 0)
      return () => window.clearTimeout(id)
    }
    let timer = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        // About 60 cards a second, each waiting (briefly) for its own picture, as on the hero.
        let n = 0
        let waited = 0
        timer = window.setInterval(() => {
          if (n >= TILES.length) return window.clearInterval(timer)
          if (ready.current.has(ORDER[n]) || waited >= 700) {
            n += 1
            waited = 0
            setCount(n)
          } else waited += 16
        }, 16)
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [])

  const shown = new Set(ORDER.slice(0, count))
  return (
    <div ref={ref} className={styles.pwall}>
      <ul className={styles.pwallGrid} aria-label="Projects">
        {TILES.map((t, i) => {
          const body = (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.src}
                alt=""
                style={{ objectPosition: t.pos }}
                onLoad={() => ready.current.add(i)}
                onError={() => ready.current.add(i)}
                ref={(img) => {
                  if (img?.complete) ready.current.add(i)
                }}
              />
              <span className={styles.pwallName}>{t.name}</span>
            </>
          )
          return (
            <li key={t.src} className={styles.pwallCard} style={{ gridColumn: CELLS[i][0], gridRow: CELLS[i][1] }} data-in={shown.has(i) ? '' : undefined}>
              {t.href ? (
                <a href={t.href} target="_blank" rel="noopener noreferrer" aria-label={t.name}>
                  {body}
                </a>
              ) : (
                <span aria-label={t.name}>{body}</span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
