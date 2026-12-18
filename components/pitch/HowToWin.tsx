'use client'

import { useEffect, useState } from 'react'
import { RUBRIC } from '@/lib/data/pitch'
import { STRUCTURE } from '@/lib/data/how-to-win'
import s from './how-to-win.module.css'

/** Spoken pitches run about 150 words a minute, so two minutes is roughly 300 words. */
const WPM = 150
const words = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0)
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`
const KEY = 'bv-htw-script'

/**
 * The printable script worksheet: one box per element of the pitch, a running
 * read-aloud time against the two-minute limit, and a print button that prints
 * just the worksheet (blank or filled in). What you type stays in this browser.
 */
export function ScriptWorksheet() {
  const [text, setText] = useState<Record<string, string>>({})
  const [team, setTeam] = useState('')
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}')
      setText(saved.text ?? {})
      setTeam(saved.team ?? '')
    } catch {}
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ text, team }))
    } catch {}
  }, [text, team])

  const total = Object.values(text).reduce((n, t) => n + words(t), 0)
  const secs = (total / WPM) * 60
  const over = secs > 120
  const print = () => {
    document.documentElement.dataset.print = 'worksheet'
    window.print()
    setTimeout(() => delete document.documentElement.dataset.print, 500)
  }

  return (
    <div className={s.sheet} id="worksheet-sheet">
      <div className={s.sheetHead}>
        <label className={s.sheetTeam}>
          <span>Startup name</span>
          <input value={team} onChange={(e) => setTeam(e.target.value)} placeholder="Your idea today" />
        </label>
        <div className={s.meter} data-over={over ? '' : undefined} aria-live="polite">
          <b>{clock(secs)}</b>
          <span>
            {total} words · about {clock(secs)} read aloud {over ? '· over the 2:00 limit' : 'of 2:00'}
          </span>
          <i style={{ width: `${Math.min(100, (secs / 120) * 100)}%` }} />
        </div>
      </div>
      {STRUCTURE.map((el, i) => (
        <label key={el.t} className={s.box}>
          <span className={s.boxHead}>
            <b>
              {String(i + 1).padStart(2, '0')} {el.t}
            </b>
            <small>{words(text[el.t] ?? '')} words</small>
          </span>
          <span className={s.boxQ}>{el.d}</span>
          <textarea value={text[el.t] ?? ''} onChange={(e) => setText((t) => ({ ...t, [el.t]: e.target.value }))} rows={4} />
        </label>
      ))}
      <div className={s.sheetActions}>
        <button type="button" className={s.btn} onClick={print}>
          Print worksheet
        </button>
        <button
          type="button"
          className={`${s.btn} ${s.btnGhost}`}
          onClick={() => {
            if (confirm('Clear everything you have written on the worksheet?')) {
              setText({})
              setTeam('')
            }
          }}
        >
          Clear
        </button>
        <small>Saved in this browser as you type. Print it blank to fill in by hand.</small>
      </div>
    </div>
  )
}

/** Score a pitch against the judges' rubric: six sliders, 0 to 10, and the average. */
export function RubricScorer() {
  const [scores, setScores] = useState<number[]>(() => RUBRIC.map(() => 5))
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length
  const label = (m: (typeof RUBRIC)[number], v: number) => (v <= 2 ? m.s0 : v <= 7 ? m.s5 : m.s10)
  return (
    <div className={s.rubric}>
      {RUBRIC.map((m, i) => (
        <div key={m.name} className={s.rubricRow}>
          <div className={s.rubricName}>
            <b>{m.name}</b>
            <small>{m.sub}</small>
          </div>
          <div className={s.rubricSlider}>
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={scores[i]}
              aria-label={`${m.name} score`}
              onChange={(e) => setScores((sc) => sc.map((x, j) => (j === i ? +e.target.value : x)))}
              style={{ '--p': `${scores[i] * 10}%` } as React.CSSProperties}
            />
            <span className={s.rubricLabel}>{label(m, scores[i])}</span>
          </div>
          <b className={s.rubricScore}>{scores[i]}</b>
        </div>
      ))}
      <div className={s.rubricTotal}>
        <span>Your average</span>
        <b>{avg.toFixed(1)}</b>
      </div>
    </div>
  )
}

/** Example script cards: the element, what to cover, and the Spotify example on demand. */
export function StructureCards() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <ol className={s.structure}>
      {STRUCTURE.map((el, i) => (
        <li key={el.t} data-open={open === i ? '' : undefined} data-reveal style={{ '--d': i } as React.CSSProperties}>
          <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
          <h3>{el.t}</h3>
          <p>{el.d}</p>
          <button type="button" className={s.scriptToggle} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {open === i ? 'Hide example' : 'See example script'} <span aria-hidden="true">{open === i ? '−' : '+'}</span>
          </button>
          {open === i ? <blockquote className={s.script}>“{el.script}”</blockquote> : null}
        </li>
      ))}
    </ol>
  )
}
