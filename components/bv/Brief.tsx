import { BUDGET_LINE_LABELS, FIVE_YEAR_TOTAL, PLAN } from '@/lib/data/build-ventures-plan'
import { BOOK_URL, FOUNDERS, STRUCTURE_POINTS, photoOf } from '@/lib/data/build'
import { StructureDiagram } from '@/components/viz/StructureDiagram'
import styles from './bv.module.css'

/** The investor-only material on /partners: structure, budget and the founders' direct lines. */

export const money = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2).replace(/0+$/, '').replace(/\.$/, '')}M` : `$${Math.round(n / 1000).toLocaleString('en-US')}K`

export const BUDGET_TOTAL = money(FIVE_YEAR_TOTAL)
export const LAST_PLAN_YEAR = PLAN[PLAN.length - 1].year

export function Structure() {
  return (
    <div className={styles.structure}>
      <div data-reveal>
        <StructureDiagram />
      </div>
      <ol className={styles.points}>
        {STRUCTURE_POINTS.map((p, i) => (
          <li key={p.t} data-reveal style={{ '--d': i } as React.CSSProperties}>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Budget() {
  return (
    <div className={styles.tableWrap} data-reveal>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Line</th>
            {PLAN.map((r) => (
              <th key={r.year} scope="col">{r.year}</th>
            ))}
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          {BUDGET_LINE_LABELS.map((l) => (
            <tr key={l.key}>
              <td>{l.label}</td>
              {PLAN.map((r) => (
                <td key={r.year}>{r.lines[l.key] ? money(r.lines[l.key]) : '—'}</td>
              ))}
              <td>{money(PLAN.reduce((a, r) => a + r.lines[l.key], 0))}</td>
            </tr>
          ))}
          <tr className={styles.sub}>
            <td>Paid team (core + venture leads)</td>
            {PLAN.map((r) => (
              <td key={r.year}>{r.paidTeam + r.ventureLeads}</td>
            ))}
            <td />
          </tr>
          <tr className={styles.sub}>
            <td>Student Fellows, each fall</td>
            {PLAN.map((r) => (
              <td key={r.year}>{r.fellows}</td>
            ))}
            <td />
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td>Total</td>
            {PLAN.map((r) => (
              <td key={r.year}>{money(r.total)}</td>
            ))}
            <td>{BUDGET_TOTAL}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export function Founders() {
  return (
    <div className={styles.founders}>
      {FOUNDERS.map((c) => (
        <article key={c.name} data-reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoOf(c.name)} alt={c.name} />
          <h3>{c.name}</h3>
          <a href={`mailto:${c.email}`}>{c.email}</a>
          <a href={`tel:${c.tel}`}>{c.telText}</a>
          <a href={c.li} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </article>
      ))}
      <a className={styles.bigLink} href={BOOK_URL} data-reveal>
        Meet with Jake and Lars <span aria-hidden="true">↗</span>
      </a>
    </div>
  )
}
