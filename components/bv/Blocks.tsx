import Link from 'next/link'
import {
  LINKEDIN,
  ADVISORS,
  CAMPUSES,
  ECOSYSTEM,
  FREEMIUM,
  GATEKEEPERS,
  MODEL,
  NEEDS,
  PORTFOLIO,
  STEPS,
  linkedInSearch,
  photoOf,
  type Person,
  type Venture,
} from '@/lib/data/build'
import { HoverIndex } from './HoverIndex'
import styles from './bv.module.css'

const pad = (n: number) => String(n).padStart(2, '0')

/** (The goal) Who the factory makes opportunities for. */
export function Needs() {
  return (
    <ol className={styles.needs}>
      {NEEDS.map((n, i) => (
        <li key={n.who} data-reveal style={{ '--d': i } as React.CSSProperties}>
          <span className={styles.needN}>{pad(i + 1)}</span>
          <span className={styles.needWho}>For {n.who.toLowerCase()}</span>
          <span className={styles.needWhat}>{n.what}</span>
        </li>
      ))}
    </ol>
  )
}

/** (The model) Three ways to build, along a scale of how much we own. */
export function Model({ model = MODEL, note = FREEMIUM }: { model?: typeof MODEL; note?: string } = {}) {
  return (
    <div className={styles.model}>
      <div className={styles.gauge} aria-hidden="true" data-reveal>
        <span className={styles.gaugeLine} />
        {model.map((m) => (
          <span key={m.own} className={styles.gaugeTick} style={{ left: `${m.pct}%` }}>
            <i />
            {m.pct === 0 ? '0%' : m.pct === 100 ? '100%' : 'Shared'}
          </span>
        ))}
        <span className={styles.gaugeCaption}>Ownership →</span>
      </div>
      <ol className={styles.modelCols}>
        {model.map((m, i) => (
          <li key={m.t} data-reveal style={{ '--d': i } as React.CSSProperties} className={i ? styles.modelOwned : undefined}>
            <span className={styles.tag}>{m.own}</span>
            <h3>{m.t}</h3>
            <p>{m.d}</p>
          </li>
        ))}
      </ol>
      <p className={styles.freemium} data-reveal>
        <span aria-hidden="true">↳</span> {note}
      </p>
    </div>
  )
}

const ventureItems = (list: Venture[]) => list.map((v) => ({ key: v.name, name: v.name, label: v.label, image: v.image, pos: v.pos, href: v.href }))

/** (Portfolio) The companies, as a run of names that show their photo when pointed at. */
export function PortfolioIndex() {
  return <HoverIndex items={ventureItems(PORTFOLIO)} label="Portfolio companies" after={<span className={styles.more}>+ Dozens more</span>} />
}

/** (Portfolio page) Every company as a print: black and white until touched. */
export function PortfolioGrid() {
  return (
    <ul className={styles.prints}>
      {PORTFOLIO.map((v, i) => {
        const body = (
          <>
            <span className={styles.printImg}>
              {v.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={v.image} alt="" loading="lazy" style={{ objectPosition: v.pos }} />
              ) : null}
              {v.logo ? <span className={styles.printLogo} style={{ WebkitMaskImage: `url(${v.logo})`, maskImage: `url(${v.logo})` }} /> : null}
            </span>
            <span className={styles.printCap}>
              <span>{pad(i + 1)}</span>
              <b>{v.name}</b>
              {v.href ? <span aria-hidden="true">↗</span> : null}
            </span>
          </>
        )
        return (
          <li key={v.name} data-reveal style={{ '--d': i % 4 } as React.CSSProperties}>
            {v.href ? (
              <a href={v.href} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            ) : (
              <div>{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** (Ecosystem) The partner organizations as a run of names that show their photo when pointed at. */
export function EcosystemIndex() {
  return <HoverIndex items={ventureItems(ECOSYSTEM)} label="Ecosystem partners" limit={13} small />
}

/** (Ecosystem) Partner organizations' marks, drifting past in two rows. */
export function LogoMarquee() {
  const rows = [ECOSYSTEM.slice(0, 10), ECOSYSTEM.slice(10)]
  return (
    <div className={styles.marquee}>
      {rows.map((row, r) => (
        <div key={r} className={styles.marqueeRow} data-dir={r ? 'rev' : undefined}>
          <ul>
            {[...row, ...row].map((v, i) => (
              <li key={`${v.name}-${i}`} aria-hidden={i >= row.length}>
                {v.logo ? (
                  <span className={styles.mark} role="img" aria-label={v.name} style={{ WebkitMaskImage: `url(${v.logo})`, maskImage: `url(${v.logo})` }} />
                ) : (
                  <span className={styles.markText}>{v.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <ul className={styles.srOnly}>
        {ECOSYSTEM.map((v) => (
          <li key={v.name}>{v.href ? <a href={v.href}>{v.name}</a> : v.name}</li>
        ))}
      </ul>
    </div>
  )
}

/** (Students) The pathway drawn as a building: nominations on the ground floor, Fellows on the top floor. */
export function Floors({ steps = STEPS, street = true }: { steps?: typeof STEPS; street?: boolean } = {}) {
  const floors = steps.map((s, i) => ({ ...s, n: i + 1 })).reverse()
  return (
    <div className={styles.building}>
      <ol className={styles.floors}>
        {floors.map((f) => (
          <li key={f.t} data-reveal style={{ '--d': steps.length - f.n, '--w': `${100 - (f.n - 1) * 7}%` } as React.CSSProperties}>
            <span className={styles.floorN}>L{pad(f.n)}</span>
            <h3>{f.t}</h3>
            <p>{f.d}</p>
          </li>
        ))}
      </ol>
      {street ? (
        <div className={styles.street} aria-hidden="true">
          <span>Street level: nominations from schools nationwide</span>
          <span>Top floor: formed at ACU</span>
        </div>
      ) : null}
    </div>
  )
}

/** (Chapters) BUILD @ each partner campus; pointing at one shows the campus. */
export function Campuses() {
  return (
    <HoverIndex
      variant="rows"
      label="Build campuses"
      items={CAMPUSES.map((c, i) => ({
        key: c.key,
        name: c.name,
        image: `/images/build-ventures/campus/${c.key}.jpg`,
        label: (
          <span className={styles.campus}>
            <span className={styles.campusBuild}>BUILD</span>
            <span className={styles.campusAt}>@</span>
            <span className={styles.campusName}>{c.name}</span>
          </span>
        ),
        meta: (
          <span
            className={styles.uniMark}
            role="img"
            aria-label={c.name}
            style={{ WebkitMaskImage: `url(/images/build-ventures/unis/${c.key}.png)`, maskImage: `url(/images/build-ventures/unis/${c.key}.png)`, aspectRatio: c.aspect, width: `${Math.min(140, 38 * Math.sqrt(c.aspect))}px` }}
            data-i={i}
          />
        ),
      }))}
    />
  )
}

const LI = (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="13" height="13">
    <path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z" />
  </svg>
)

/** (Strategic partners) The gatekeepers to every Christian school, as a ledger. */
export function Gatekeepers() {
  return (
    <ul className={styles.ledger}>
      {GATEKEEPERS.map((o, i) => (
        <li key={o.name} data-reveal style={{ '--d': i % 4 } as React.CSSProperties}>
          <span className={styles.ledgerN}>{pad(i + 1)}</span>
          <h3>
            <a href={o.href} target="_blank" rel="noopener noreferrer">
              {o.name} <span aria-hidden="true">↗</span>
            </a>
          </h3>
          <span className={styles.ledgerReach}>{o.reach}</span>
          <p>{o.desc}</p>
          <span className={styles.ledgerPeople}>
            {o.people.map((p) => (
              <a key={p.name} href={linkedInSearch(p.name, p.org)} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on LinkedIn`}>
                {p.name} {LI}
              </a>
            ))}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** A grid of people: headshots in black and white, colour on hover. */
/** Photos with a thin border baked into the picture, zoomed in a hair so the border falls outside the frame. */
const PHOTO_ZOOM: Record<string, number> = { 'Mary Brownlee': 1.02, 'Ben Peays': 1.02 }

/**
 * `photos` swaps in alternate headshots by name (e.g. the restyled set on
 * /builder-scholars2); those are already framed, so they skip PHOTO_ZOOM.
 */
export function People({ people, dense, six, photos }: { people: Person[]; dense?: boolean; six?: boolean; photos?: Record<string, string> }) {
  return (
    <ul className={`${styles.people} ${dense ? styles.peopleDense : ''} ${six ? styles.peopleSix : ''}`}>
      {people.map((p, i) => {
        const alt = photos?.[p.name]
        const photo = alt ?? photoOf(p.name)
        const zoom = alt ? undefined : PHOTO_ZOOM[p.name]
        return (
          <li key={p.name} data-name={p.name} data-reveal style={{ '--d': i % 5 } as React.CSSProperties}>
            <span className={styles.faceWrap}>
              <span className={styles.face}>
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} alt="" loading="lazy" style={zoom ? ({ '--z': zoom } as React.CSSProperties) : undefined} />
                ) : (
                  <span>{p.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
                )}
              </span>
              {LINKEDIN[p.name] ? (
                <a className={styles.li} href={LINKEDIN[p.name]} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on LinkedIn`}>
                  in
                </a>
              ) : null}
            </span>
            <b>{p.name}</b>
            {p.role ? <span>{p.role}</span> : null}
            {p.org ? <span>{p.org}</span> : null}
          </li>
        )
      })}
    </ul>
  )
}

export const ADVISOR_LIST = ADVISORS

/** Two ways for a student to get in: be nominated, or win a seat. */
export function WaysIn() {
  return (
    <div className={styles.ways}>
      <Link href="/builder-scholars" className={`${styles.way} ${styles.wayInk} keep-dark`} data-reveal>
        <span className={styles.wayBig}>Builder Scholars</span>
        <span className={styles.wayStats}>
          <span><b>100</b>seats nationwide</span>
          <span><b>$10K</b>per scholar</span>
        </span>
        <span className={styles.wayText}>
          Students build real companies alongside proven Christian founders for college credit through Austin Christian University. Open to high
          school juniors through college seniors.
        </span>
        <span className={styles.wayGo}>Nominate a student →</span>
      </Link>
      <Link href="/pitch" className={`${styles.way} ${styles.waySignal} keep-dark`} data-reveal style={{ '--d': 1 } as React.CSSProperties}>
        <span className={styles.wayBig}>Pitch Competition</span>
        <span className={styles.wayStats}>
          <span><b>$25K</b>in prizes to schools</span>
          <span><b>Top 10</b>invited to Gloo Hackathon</span>
        </span>
        <span className={styles.wayText}>
          The second annual National High School Pitch Competition. Teams of 1–8 students pitch a startup in a 2-minute video. Co-hosted by Austin
          Christian University, ACSI, and more.
        </span>
        <span className={styles.wayGo}>Enter the competition →</span>
      </Link>
    </div>
  )
}
