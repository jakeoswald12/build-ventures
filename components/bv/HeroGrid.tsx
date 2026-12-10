'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { WALL, type Venture } from '@/lib/data/build'
import styles from './hero.module.css'

const SLOGAN = 'Build cool things with other people who want to build cool things.'

/**
 * Where each project's card sits on the 7 × 5 grid (column, row): every cell
 * except the line's three in the middle and a scatter of open cells, so it
 * reads as a wall rather than a table. Extra cells beyond the wall's length stay empty.
 */
const OPEN = new Set(['3,3', '4,3', '5,3', '2,3', '6,3', '4,1', '4,2', '2,1', '5,4', '6,5', '2,5', '7,3', '1,4'])
const CELLS: [number, number][] = Array.from({ length: 35 }, (_, k) => [(k % 7) + 1, Math.floor(k / 7) + 1] as [number, number]).filter(
  ([c, r]) => !OPEN.has(`${c},${r}`),
)

/** Preview slots on hover: left/top/width in % of the stage, and an aspect ratio. Up to six pictures. */
const SLOTS: { l: number; t: number; w: number; a: number }[] = [
  { l: 15, t: 4, w: 13, a: 3 / 2 },
  { l: 34, t: 4, w: 14, a: 3 / 4 },
  { l: 58, t: 4, w: 24, a: 3 / 2 },
  { l: 8, t: 33, w: 14, a: 3 / 4 },
  { l: 34, t: 60, w: 24, a: 3 / 2 },
  { l: 66, t: 58, w: 24, a: 3 / 2 },
]

/** Website captures from the readouts are cropped from the top; photos from the middle. */
const posOf = (src: string, pos?: string) => pos ?? (src.includes('/readouts/') ? 'center top' : undefined)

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
 * Above the fold: every project as a card on a wall, black and white, with the
 * studio's line in the middle. Point at a card and the wall clears; that
 * project's pictures click into place one at a time, in colour, and its name
 * types in where the line was.
 */
export function HeroGrid() {
  const [active, setActive] = useState<number | null>(null)
  const [shown, setShown] = useState(0)
  const timer = useRef<number | null>(null)
  const project = active === null ? null : WALL[active]
  const pics = project ? previewOf(project) : []
  const line = useScramble(project ? project.name : SLOGAN)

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
          {WALL.map((v, i) => {
            const [c, r] = CELLS[i] ?? [1, 1]
            const card = (
              <>
                {v.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={v.image} alt="" style={{ objectPosition: posOf(v.image, v.pos) }} loading={i < 10 ? 'eager' : 'lazy'} />
                ) : null}
              </>
            )
            return (
              <li
                key={v.name}
                className={styles.card}
                style={{ gridColumn: c, gridRow: r, '--i': i } as React.CSSProperties}
                data-on={active === i ? '' : undefined}
                onPointerEnter={enter(i)}
                onPointerLeave={leave}
              >
                {v.href ? (
                  <a href={v.href} target="_blank" rel="noopener noreferrer" aria-label={v.name} onFocus={() => setActive(i)} onBlur={() => setActive(null)}>
                    {card}
                  </a>
                ) : (
                  <span aria-label={v.name}>{card}</span>
                )}
              </li>
            )
          })}
          <li className={styles.line} style={{ gridColumn: '3 / 6', gridRow: 3 }} aria-hidden="true">
            <p>{line}</p>
          </li>
        </ul>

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
