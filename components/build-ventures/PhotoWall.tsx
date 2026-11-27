'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import styles from './build.module.css'

export interface WallCell {
  key: string
  /** Photo shown across the whole wall while this cell is showing. */
  image?: string
  objectPosition?: string
  /** What the cell shows: a logo, a label, a place. */
  node: ReactNode
  /** Accessible name for the cell. */
  label: string
}

/** How long each cell's photo shows before autoplay moves on. */
const AUTOPLAY_MS = 2500

/**
 * A seamless grid of cells (slides 03, 04, 07 and 09) with a photo behind it.
 *
 * Autoplay: the wall opens on the first cell's photo and moves to the next
 * cell every 2.5 s, so every cell's photo gets seen. It starts over from the
 * first cell each time the wall comes into view, and runs only while it is on
 * screen. People who prefer reduced motion get the first photo, held.
 *
 * Hovering a cell with a mouse (or tapping it on a touch screen) takes over:
 * its photo shows at once and autoplay waits. Leaving the wall, tapping the
 * cell again or tapping elsewhere hands back to autoplay, which carries on
 * from that cell. Moving from cell to cell swaps photos directly, with no
 * blank frame between, because the cells touch.
 */
export function PhotoWall({
  cells,
  label,
  className = '',
  onActiveChange,
}: {
  cells: WallCell[]
  label: string
  className?: string
  onActiveChange?: (key: string | null) => void
}) {
  const withPhoto = cells.map((c, i) => (c.image ? i : -1)).filter((i) => i >= 0)
  const first = withPhoto[0] ?? 0
  const [auto, setAuto] = useState(first)
  const [user, setUser] = useState<number | null>(null)
  const [visible, setVisible] = useState(false)
  const wallRef = useRef<HTMLDivElement>(null)
  const shown = user ?? auto

  // Tell the parent (slide 09's globe) which cell is showing.
  const onChange = useRef(onActiveChange)
  useEffect(() => {
    onChange.current = onActiveChange
  })
  const shownKey = cells[shown]?.key ?? null
  useEffect(() => {
    onChange.current?.(shownKey)
  }, [shownKey])

  // Run only while on screen; start over from the first cell on each arrival.
  useEffect(() => {
    const el = wallRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting)
      if (e.isIntersecting) {
        setAuto(first)
        setUser(null)
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [first])

  useEffect(() => {
    if (!visible || user !== null || withPhoto.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => {
      setAuto((a) => {
        const k = withPhoto.indexOf(a)
        return withPhoto[(k + 1) % withPhoto.length]
      })
    }, AUTOPLAY_MS)
    return () => window.clearInterval(t)
    // withPhoto is derived from cells; its length and order follow cells.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, user, cells])

  // Hand control back to autoplay, carrying on from the cell that was showing.
  const release = () => {
    setUser((u) => {
      if (u !== null && cells[u]?.image) setAuto(u)
      return null
    })
  }
  const releaseRef = useRef(release)
  useEffect(() => {
    releaseRef.current = release
  })

  // A tap outside the wall (or a swipe to another slide) hands back to autoplay.
  useEffect(() => {
    if (user === null) return
    const clear = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && !wallRef.current?.contains(e.target as Node)) releaseRef.current()
    }
    document.addEventListener('pointerdown', clear)
    return () => document.removeEventListener('pointerdown', clear)
  }, [user])

  const photoOn = cells[shown]?.image !== undefined

  return (
    <div
      ref={wallRef}
      className={`${styles.logoWall} ${className} ${photoOn ? styles.logoWallOn : ''}`}
      onPointerLeave={(e) => e.pointerType === 'mouse' && release()}
      onPointerCancel={(e) => e.pointerType !== 'mouse' && user !== null && release()}
    >
      <div className={styles.logoPhotos} aria-hidden="true">
        {cells.map((c, i) =>
          c.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={c.key} src={c.image} alt="" loading="lazy" decoding="async" className={i === shown ? styles.logoPhotoOn : ''} style={{ objectPosition: c.objectPosition ?? 'center' }} />
          ) : null,
        )}
      </div>
      <ul className={styles.logoGrid} aria-label={label}>
        {cells.map((c, i) => (
          <li
            key={c.key}
            className={i === shown ? styles.logoTileOn : ''}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setUser(i)}
            onPointerUp={(e) => {
              if (e.pointerType === 'mouse') return
              if (i === user) release()
              else setUser(i)
            }}
            aria-label={c.label}
          >
            {c.node}
          </li>
        ))}
      </ul>
    </div>
  )
}
