import styles from './build.module.css'

/**
 * Slide 11: how BUILD sits among its owners, partners and companies. Every
 * connection is a dotted line whose dots drift in the direction of flow.
 * Desktop and phones get their own layouts (the phone one is portrait).
 */

type Box = { x: number; y: number; w: number; h: number; lines: string[]; sub?: string; gold?: boolean; small?: boolean }
/** A connection. `rot` turns the label sideways to run along a vertical line. */
type Flow = { d: string; label?: string; lx?: number; ly?: number; anchor?: 'start' | 'middle' | 'end'; rot?: boolean }

function Boxes({ boxes }: { boxes: Box[] }) {
  return (
    <>
      {boxes.map((b) => {
        const n = b.lines.length + (b.sub ? 1 : 0)
        const lh = b.small ? 15 : 18
        const top = b.y + b.h / 2 - ((n - 1) * lh) / 2 + 4
        return (
          <g key={b.lines.join(' ')}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={8} className={b.gold ? styles.sdBoxGold : styles.sdBox} />
            {b.lines.map((l, i) => (
              <text key={l} x={b.x + b.w / 2} y={top + i * lh} textAnchor="middle" className={b.small ? styles.sdSmall : styles.sdTitle}>
                {l}
              </text>
            ))}
            {b.sub ? (
              <text x={b.x + b.w / 2} y={top + b.lines.length * lh} textAnchor="middle" className={styles.sdSub}>
                {b.sub}
              </text>
            ) : null}
          </g>
        )
      })}
    </>
  )
}

function Flows({ flows }: { flows: Flow[] }) {
  return (
    <>
      {flows.map((f) => (
        <path key={f.d} d={f.d} className={styles.sdFlow} />
      ))}
      {flows.map((f) =>
        f.label ? (
          <text
            key={`${f.d}-l`}
            x={f.lx}
            y={f.ly}
            textAnchor={f.rot ? 'middle' : (f.anchor ?? 'start')}
            transform={f.rot ? `rotate(-90 ${f.lx} ${f.ly})` : undefined}
            className={styles.sdLabel}
          >
            {f.label}
          </text>
        ) : null,
      )}
    </>
  )
}

const NEWCOS = ['NewCo 1', 'NewCo 2', 'NewCo 3', 'NewCo 4', 'NewCo 5']

function Desktop() {
  const nx = (i: number) => 136 + i * 92 // 80 wide, 12 apart
  const boxes: Box[] = [
    { x: 110, y: 0, w: 230, h: 54, lines: ['High School and', 'University Partners'] },
    { x: 380, y: 0, w: 230, h: 54, lines: ['Venture and Entre', 'Partner Orgs'] },
    { x: 0, y: 150, w: 170, h: 60, lines: ['Austin Christian', 'University'] },
    { x: 265, y: 150, w: 190, h: 60, lines: ['Build Ventures'], gold: true },
    { x: 550, y: 150, w: 170, h: 60, lines: ['Investors'] },
    ...NEWCOS.map((n, i) => ({ x: nx(i), y: 298, w: 80, h: 38, lines: [n], small: true })),
  ]
  const flows: Flow[] = [
    { d: 'M225 54 V102 H330 V150', label: 'Talent', lx: 277, ly: 96, anchor: 'middle' },
    { d: 'M495 54 V102 H390 V150', label: 'Opportunities', lx: 442, ly: 96, anchor: 'middle' },
    { d: 'M265 180 H170', label: 'Donations', lx: 217, ly: 172, anchor: 'middle' },
    { d: 'M550 170 H455', label: 'Investment', lx: 502, ly: 162, anchor: 'middle' },
    { d: 'M455 192 H550', label: 'Return', lx: 502, ly: 208, anchor: 'middle' },
    { d: 'M360 210 V252', label: 'Economic growth', lx: 368, ly: 238 },
    { d: 'M360 252 H176 V298' },
    { d: 'M360 252 H544 V298' },
    { d: 'M360 252 V298' },
    { d: 'M360 252 H268 V298' },
    { d: 'M360 252 H452 V298' },
    { d: 'M620 210 V340 H602', label: 'Investment', lx: 615, ly: 275, rot: true },
    { d: 'M602 380 H650 V210', label: 'Return', lx: 662, ly: 295, rot: true },
  ]
  return (
    <svg viewBox="0 0 720 420" className={`${styles.sdSvg} ${styles.sdDesk}`} aria-hidden="true">
      <rect x={120} y={282} width={480} height={136} rx={10} className={styles.sdFrame} />
      <text x={360} y={374} textAnchor="middle" className={styles.sdTitle}>
        Portfolio Companies
      </text>
      <text x={360} y={394} textAnchor="middle" className={styles.sdSub}>
        Equity in joint ventures and studio companies
      </text>
      <Flows flows={flows} />
      <Boxes boxes={boxes} />
    </svg>
  )
}

function Phone() {
  // Three companies (not five) leave the right side of the frame free for the
  // investors' two lines and their labels.
  const nx = (i: number) => 56 + i * 86 // 76 wide, 10 apart
  const boxes: Box[] = [
    { x: 0, y: 0, w: 170, h: 50, lines: ['High School and', 'University Partners'], small: true },
    { x: 190, y: 0, w: 170, h: 50, lines: ['Venture and Entre', 'Partner Orgs'], small: true },
    { x: 95, y: 120, w: 170, h: 54, lines: ['Build Ventures'], gold: true },
    { x: 0, y: 280, w: 150, h: 54, lines: ['Austin Christian', 'University'] },
    { x: 210, y: 280, w: 150, h: 54, lines: ['Investors'] },
    ...NEWCOS.slice(0, 3).map((n, i) => ({ x: nx(i), y: 446, w: 76, h: 36, lines: [n], small: true })),
  ]
  const flows: Flow[] = [
    { d: 'M85 50 V86 H150 V120', label: 'Talent', lx: 117, ly: 81, anchor: 'middle' },
    { d: 'M275 50 V86 H210 V120', label: 'Opportunities', lx: 268, ly: 81, anchor: 'end' },
    { d: 'M110 174 V280', label: 'Donations', lx: 105, ly: 227, rot: true },
    { d: 'M236 280 V174', label: 'Investment', lx: 231, ly: 227, rot: true },
    { d: 'M258 174 V280', label: 'Return', lx: 270, ly: 227, rot: true },
    { d: 'M180 174 V414', label: 'Economic growth', lx: 175, ly: 227, rot: true },
    { d: 'M180 414 H94 V446' },
    { d: 'M180 414 H266 V446' },
    { d: 'M180 414 V446' },
    { d: 'M322 334 V430', label: 'Investment', lx: 317, ly: 382, rot: true },
    { d: 'M344 430 V334', label: 'Return', lx: 356, ly: 382, rot: true },
  ]
  return (
    <svg viewBox="0 0 360 572" className={`${styles.sdSvg} ${styles.sdPhone}`} aria-hidden="true">
      <rect x={4} y={430} width={352} height={138} rx={10} className={styles.sdFrame} />
      <text x={180} y={524} textAnchor="middle" className={styles.sdTitle}>
        Portfolio Companies
      </text>
      <text x={180} y={544} textAnchor="middle" className={styles.sdSub}>
        Equity in joint ventures and studio companies
      </text>
      <Flows flows={flows} />
      <Boxes boxes={boxes} />
    </svg>
  )
}

export function StructureDiagram() {
  return (
    <div
      className={styles.sd}
      role="img"
      aria-label="High school and university partners send talent, and venture and entrepreneurship partner organizations send opportunities, to Build Ventures, a for-profit corporation. Austin Christian University and investors own its stock: Build Ventures makes donations to the university, and investors put investment in and receive returns. Investors also invest directly in the portfolio companies and receive returns from them. Build Ventures holds equity in the portfolio companies, joint ventures and studio companies, which create economic growth."
    >
      <Desktop />
      <Phone />
    </div>
  )
}
