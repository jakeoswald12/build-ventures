'use client'

import { useEffect, useRef } from 'react'
import styles from './build.module.css'

/**
 * The Build brief as a deck: sections sit side by side and move horizontally
 * (CSS scroll snap in build.module.css). This adds what CSS can't:
 *
 * - a navy bar of dots along the bottom that shows and jumps to each slide;
 * - arrow, Page Up/Down, Home/End keys and the mouse wheel to change slides
 *   (a slide taller than the screen scrolls through itself first);
 * - content that floats in, staggered, the first time a slide arrives.
 */

/** Blocks that float in one after another. */
const REVEAL = [
  ':scope > *',
  '[class*="grid"] > [class*="rail"]',
  '[class*="body"] > *',
  '[class*="closing"] > *',
].join(',')

/** Lists and grids whose items float in one by one instead of as a block. */
const ITEMS = [
  'ul',
  'ol',
  'table',
  ...['trio', 'orgs', 'people', 'chipRows', 'contactCards', 'goal', 'abroad', 'logoWall', 'structSplit', 'spot'].map((k) => `.${styles[k]}`),
].join(',')

export function PanelScroll() {
  const barRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const bar = barRef.current
    const main = bar?.closest('main')
    if (!bar || !main) return
    const panels = Array.from(main.querySelectorAll<HTMLElement>(`.${styles.panel}`))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // --- Entry animations -------------------------------------------------
    if (!reduce) {
      panels.forEach((p) => {
        if (p.classList.contains(styles.hero)) return // the hero choreographs itself
        let n = 0
        p.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
          if (el.closest(`.${styles.rv}`) || el.closest(`.${styles.rvItem}`)) return
          if (el.classList.contains(styles.cue) || el.tagName === 'NAV') return
          if (el.classList.contains(styles.grid)) return // reveal its parts instead
          if (el.classList.contains(styles.full)) return // the block under the title: reveal its parts
          if (el.classList.contains(styles.funnel)) return // draws itself in, step by step
          const i = Math.min(n++, 8)
          const list = el.matches(ITEMS) ? el : null
          const kids = list?.matches('table')
            ? list.querySelectorAll<HTMLElement>('tr')
            : list?.classList.contains(styles.logoWall)
              ? // the cells (and the grid lines they draw) stay put; only what is inside them floats in
                Array.from(list.querySelectorAll<HTMLElement>('li')).flatMap((li) => (li.firstElementChild ? [li.firstElementChild] : []))
              : list?.children
          if (list && kids && kids.length > 1) {
            Array.from(kids).forEach((k, j) => {
              const item = k as HTMLElement
              item.classList.add(styles.rvItem)
              item.style.setProperty('--i', String(i))
              item.style.setProperty('--j', String(Math.min(j, 24)))
            })
          } else {
            el.classList.add(styles.rv)
            el.style.setProperty('--i', String(i))
          }
        })
      })
    }

    // --- Dots and the current slide --------------------------------------
    const dots = panels.map((p, i) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.setAttribute('aria-label', `${i + 1}. ${p.dataset.label ?? p.id}`)
      b.addEventListener('click', () => go(i))
      return b
    })
    bar.replaceChildren(...dots)

    let current = -1
    const indexNow = () => {
      const w = main.clientWidth || 1
      return Math.max(0, Math.min(panels.length - 1, Math.round(main.scrollLeft / w)))
    }
    const go = (i: number) => {
      const t = panels[Math.max(0, Math.min(panels.length - 1, i))]
      main.scrollTo({ left: t.offsetLeft, behavior: reduce ? 'auto' : 'smooth' })
    }
    let queued = false
    const update = () => {
      queued = false
      const idx = indexNow()
      if (idx === current) return
      current = idx
      const p = panels[idx]
      requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add(styles.in)))
      dots.forEach((d, i) => {
        d.classList.toggle(styles.deckDotOn, i === idx)
        if (i === idx) d.setAttribute('aria-current', 'step')
        else d.removeAttribute('aria-current')
      })
    }
    const onScroll = () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(update)
      }
    }

    // --- Keys ---------------------------------------------------------------
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t && /input|textarea|select/i.test(t.tagName)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const cur = panels[indexNow()]
      let next: number | null = null
      if (e.key === 'ArrowRight') next = indexNow() + 1
      else if (e.key === 'ArrowLeft') next = indexNow() - 1
      else if (e.key === 'Home') next = 0
      else if (e.key === 'End') next = panels.length - 1
      else if (e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
        if (cur.scrollTop + cur.clientHeight < cur.scrollHeight - 4) return
        next = indexNow() + 1
      } else if (e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
        if (cur.scrollTop > 4) return
        next = indexNow() - 1
      }
      if (next === null) return
      e.preventDefault()
      go(next)
    }

    // --- Mouse wheel: up/down turns the page once a slide is scrolled through.
    let acc = 0
    let locked = false
    let quiet: ReturnType<typeof setTimeout> | undefined
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return // trackpad swipe: native
      const cur = panels[indexNow()]
      const down = e.deltaY > 0
      const canScroll = down
        ? cur.scrollTop + cur.clientHeight < cur.scrollHeight - 2
        : cur.scrollTop > 2
      if (quiet) clearTimeout(quiet)
      quiet = setTimeout(() => {
        locked = false
        acc = 0
      }, 220)
      if (canScroll || locked) return
      acc += e.deltaY
      if (Math.abs(acc) < 30) return
      locked = true
      acc = 0
      go(indexNow() + (down ? 1 : -1))
    }

    main.addEventListener('scroll', onScroll, { passive: true })
    main.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('keydown', onKey)
    update()
    return () => {
      main.removeEventListener('scroll', onScroll)
      main.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('keydown', onKey)
      if (quiet) clearTimeout(quiet)
    }
  }, [])

  return <nav ref={barRef} className={styles.deckBar} aria-label="Slides" />
}
