'use client'

import { useRef, useState } from 'react'
import styles from './bv.module.css'

export type IndexItem = {
  key: string
  label: React.ReactNode
  /** Plain-text name, for alt text and labels. */
  name: string
  image?: string
  pos?: string
  href?: string
  meta?: React.ReactNode
}

/**
 * A list you read by pointing at it. Each entry is set in big type; hovering
 * one floats its photograph beside the cursor, in colour (the page keeps its
 * pictures black and white until you touch them). On touch screens the photo
 * shows as a thumbnail in the row instead.
 *
 * `flow`: names run on like a paragraph, separated by slashes.
 * `rows`: one entry per ruled line, with `meta` on the right.
 */
export function HoverIndex({
  items: all,
  variant = 'flow',
  label,
  after,
  limit,
  small,
}: {
  items: IndexItem[]
  variant?: 'flow' | 'rows'
  label: string
  after?: React.ReactNode
  /** Show only this many until "See more" is clicked. */
  limit?: number
  /** Names at the size of the spotlight stage titles rather than full display size. */
  small?: boolean
}) {
  const [on, setOn] = useState<string | null>(null)
  const [more, setMore] = useState(false)
  const folded = !!limit && !more && all.length > limit
  const items = folded ? all.slice(0, limit) : all
  const float = useRef<HTMLDivElement>(null)

  const move = (e: React.PointerEvent) => {
    const f = float.current
    if (!f || e.pointerType !== 'mouse') return
    // The card's offset from the cursor lives in CSS (.float's margins).
    f.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
  }

  const active = items.find((i) => i.key === on)

  return (
    <div className={styles.indexWrap} onPointerMove={move} onPointerLeave={() => setOn(null)}>
      <ul className={`${variant === 'flow' ? styles.indexFlow : styles.indexRows}${small ? ` ${styles.indexSmall}` : ''}`} aria-label={label}>
        {items.map((it, i) => {
          const inner = (
            <>
              <sup>{String(i + 1).padStart(2, '0')}</sup>
              <span className={styles.indexName}>{it.label}</span>
              {it.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={styles.indexThumb} src={it.image} alt="" loading="lazy" style={{ objectPosition: it.pos }} />
              ) : null}
              {variant === 'rows' && it.meta ? <span className={styles.indexMeta}>{it.meta}</span> : null}
            </>
          )
          return (
            <li
              key={it.key}
              className={[on === it.key ? styles.indexOn : '', limit && more && i >= limit ? styles.indexIn : ''].join(' ').trim() || undefined}
              style={limit && more && i >= limit ? ({ '--k': i - limit } as React.CSSProperties) : undefined}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(it.key)}
              data-dim={on && on !== it.key ? '' : undefined}
            >
              {it.href ? (
                <a href={it.href} target="_blank" rel="noopener noreferrer" onFocus={() => setOn(it.key)} onBlur={() => setOn(null)}>
                  {inner}
                </a>
              ) : (
                <span className={styles.indexPlain}>{inner}</span>
              )}
            </li>
          )
        })}
        {folded ? (
          <li className={styles.indexMore}>
            <button type="button" onClick={() => setMore(true)}>
              See more
            </button>
          </li>
        ) : null}
        {after ? <li className={styles.indexAfter}>{after}</li> : null}
      </ul>
      <div ref={float} className={styles.float} aria-hidden="true" data-show={active?.image ? '' : undefined}>
        {items.map((it) =>
          it.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={it.key} src={it.image} alt="" loading="lazy" style={{ objectPosition: it.pos }} data-on={it.key === on ? '' : undefined} />
          ) : null,
        )}
      </div>
    </div>
  )
}
