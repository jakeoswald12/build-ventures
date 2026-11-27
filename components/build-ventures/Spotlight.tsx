'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './build.module.css'

/**
 * Slide 06: student spotlight. One real story, start to finish: a student
 * nominated by his school, matched with a founder, and building something that
 * matters. Beside it, his photos as a loose pile of prints on a table.
 *
 * The pile: each photo sits at its own angle, overlapping the others. Hovering
 * one (or tapping it on a phone) lifts it to the top of the pile and enlarges
 * it by 10%; it stays on top until another is lifted. On its own, the pile
 * lifts each photo in turn (like the logo walls on slides 03 and 04), pausing
 * while the mouse is over it and holding a tapped photo a little longer.
 *
 * Photos live in /public/images/build-ventures/spotlight/.
 */

type Card = { n: number; alt: string; left: number; top: number; rot: number; pos?: string }

const P = (n: number) => `/images/build-ventures/spotlight/connor-${n}.jpg`
/** Positions in % of the pile; listed bottom to top. */
const CARDS: Card[] = [
  { n: 2, alt: 'The team huddles before the Gloo AI Hackathon', left: 40, top: 1, rot: 5 },
  { n: 4, alt: 'The team at work around a table', left: 3, top: 45, rot: -5 },
  { n: 3, alt: 'Working late at the hackathon', left: 43, top: 43, rot: 4 },
  { n: 1, alt: 'Building at the hackathon', left: 2, top: 5, rot: -6, pos: '40% 40%' },
  { n: 6, alt: 'The BUILD team at the Gloo AI Hackathon', left: 22, top: 24, rot: -1.5 },
]

const STORY: { t: string; d: string }[] = [
  { t: 'Nominated', d: 'Connor Dore is nominated at Jupiter Christian High School in FL.' },
  { t: 'Builder Scholar', d: 'Connor joins BUILD and works on several studio projects.' },
  { t: 'Gloo Hackathon', d: 'A standout, he joins the Unify team, which wins the Agentic Track for $20k.' },
  { t: 'Paired with a founder', d: "Connor builds HALLEE, an agentic AI interface that revolutionizes Tevin Lucas's startup, the CARE app." },
  { t: 'On stage', d: 'Tevin brings Connor on stage to help give the HALLEE launch keynote.' },
  { t: 'Equity', d: 'Tevin gifts Connor 100k shares of CARE and a full-time offer for his work.' },
]

/** How long each photo stays lifted while the pile plays itself. */
const AUTOPLAY_MS = 2500
/** After a tap, the tapped photo stays up this long before the pile moves on. */
const TAP_HOLD_MS = 5000

function Pile() {
  const LAST = CARDS.length - 1
  // `top`: the card that sits on top of the pile (stays after the pointer leaves).
  // `lifted`: the card currently enlarged (by autoplay, a hover or a tap).
  const [top, setTop] = useState(LAST)
  const [lifted, setLifted] = useState<number | null>(LAST)
  // While the mouse is over the pile, autoplay waits; a tap holds a little longer.
  const [hovering, setHovering] = useState(false)
  const [tapped, setTapped] = useState(0)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Start from the top photo each time the slide comes into view.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting)
      if (!e.isIntersecting) {
        setTop(LAST)
        setLifted(LAST)
        setTapped(0)
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [LAST])

  // Autoplay: lift each photo in turn, the same way a hover or tap does.
  useEffect(() => {
    if (!visible || hovering) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setTimeout(() => {
      const next = ((lifted ?? top) + 1) % CARDS.length
      setTop(next)
      setLifted(next)
    }, tapped ? TAP_HOLD_MS : AUTOPLAY_MS)
    return () => window.clearTimeout(t)
  }, [visible, hovering, lifted, top, tapped])

  return (
    <div
      ref={ref}
      className={styles.pile}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHovering(false)}
    >
      {CARDS.map((c, i) => (
        <button
          key={c.n}
          type="button"
          aria-label={`Bring to front: ${c.alt}`}
          aria-pressed={lifted === i}
          className={`${styles.pileCard} ${lifted === i ? styles.pileLifted : ''}`}
          style={
            {
              left: `${c.left}%`,
              top: `${c.top}%`,
              '--rot': `${c.rot}deg`,
              zIndex: i === top ? 20 : i + 1,
            } as React.CSSProperties
          }
          onPointerEnter={(e) => {
            if (e.pointerType !== 'mouse') return
            setHovering(true)
            setTapped(0)
            setTop(i)
            setLifted(i)
          }}
          onClick={(e) => {
            setTop(i)
            setLifted(i)
            // A tap (or keyboard press) holds this photo, then the pile carries on from it.
            if (e.nativeEvent instanceof PointerEvent && e.nativeEvent.pointerType === 'mouse') return
            setTapped((n) => n + 1)
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P(c.n)} alt={c.alt} style={c.pos ? { objectPosition: c.pos } : undefined} draggable={false} />
        </button>
      ))}
    </div>
  )
}

export function Spotlight() {
  return (
    <div className={styles.spot}>
      <Pile />
      <ol className={styles.spotStory}>
        {STORY.map((s, i) => (
          <li key={s.t}>
            <span className={styles.stepN}>{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
