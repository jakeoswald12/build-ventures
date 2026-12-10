'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { WALL, type Venture } from '@/lib/data/build'
import styles from './hero.module.css'

const SLOGAN = 'Brilliant students + proven founders = world-changing companies.'

/**
 * Where each project's card sits on the 7 × 5 grid (column, row): stacked up
 * in the bottom-right corner like a pile, a full bottom row stepping up and in
 * to two cards at the top. The equation takes the open top-left.
 */
const STACK: [row: number, fromCol: number][] = [
  [5, 1],
  [4, 2],
  [3, 4],
  [2, 5],
  [1, 6],
]
const CELLS: [number, number][] = STACK.flatMap(([r, from]) => Array.from({ length: 8 - from }, (_, k) => [from + k, r] as [number, number]))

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
              <span>
                <i>=</i> world-changing companies.
              </span>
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
