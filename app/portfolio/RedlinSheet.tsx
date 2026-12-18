/**
 * Redlin's card: a drawing sheet with the check's three revision clouds, drawn
 * here (after the draft site's sample sheet A-201) instead of a product photo.
 */
const RED = '#ff4f12'

function cloud(cx: number, cy: number, rx: number, ry: number) {
  const n = 14
  let d = ''
  for (let k = 0; k <= n; k++) {
    const a = (k / n) * Math.PI * 2 - Math.PI / 2
    const x = (cx + rx * Math.cos(a)).toFixed(1)
    const y = (cy + ry * Math.sin(a)).toFixed(1)
    d += k === 0 ? `M${x} ${y}` : ` A${((rx * Math.PI) / n * 0.62).toFixed(1)} ${((ry * Math.PI) / n * 0.62).toFixed(1)} 0 0 1 ${x} ${y}`
  }
  return d
}

export function RedlinSheet() {
  const pins: [number, number, number, number, number, number, string][] = [
    [320, 316, 40, 34, 264, 262, '1'],
    [680, 199, 32, 26, 712, 146, '2'],
    [800, 451, 56, 30, 866, 404, '3'],
  ]
  return (
    <svg viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A floor plan sheet with three findings clouded in red">
      <rect width="1000" height="625" fill="#ecebe5" />
      <g stroke="#0e0e0c" strokeWidth="0.8" strokeDasharray="18 5 3 5" opacity="0.35">
        {[120, 320, 520, 720, 880].map((x) => (
          <line key={x} x1={x} y1="52" x2={x} y2="560" />
        ))}
        {[110, 250, 390, 520].map((y) => (
          <line key={y} x1="62" y1={y} x2="940" y2={y} />
        ))}
      </g>
      <g fill="#ffffff" stroke="#0e0e0c" strokeWidth="1.1">
        {[120, 320, 520, 720, 880].map((x) => (
          <circle key={x} cx={x} cy="34" r="14" />
        ))}
        {[110, 250, 390, 520].map((y) => (
          <circle key={y} cx="44" cy={y} r="14" />
        ))}
      </g>
      <g fontFamily="ui-monospace, Menlo, monospace" fontSize="12" fontWeight="500" fill="#0e0e0c" textAnchor="middle">
        {['A', 'B', 'C', 'D', 'E'].map((l, i) => (
          <text key={l} x={[120, 320, 520, 720, 880][i]} y="38">
            {l}
          </text>
        ))}
        {['1', '2', '3', '4'].map((l, i) => (
          <text key={l} x="44" y={[114, 254, 394, 524][i]}>
            {l}
          </text>
        ))}
      </g>
      <path fill="#0e0e0c" fillRule="evenodd" d="M113 103H887V527H113Z M127 117V513H873V117Z" />
      <g fill="#0e0e0c">
        <rect x="516" y="117" width="8" height="133" />
        <rect x="127" y="246" width="746" height="8" />
        <rect x="316" y="254" width="8" height="259" />
        <rect x="716" y="117" width="8" height="396" />
        <rect x="724" y="386" width="149" height="8" />
      </g>
      <g fill="#ecebe5">
        <rect x="196" y="244" width="40" height="12" />
        <rect x="314" y="296" width="12" height="40" />
        <rect x="600" y="244" width="40" height="12" />
        <rect x="714" y="436" width="12" height="40" />
      </g>
      <g fontFamily="ui-monospace, Menlo, monospace" fontSize="10" fontWeight="500" fill="#0e0e0c" textAnchor="middle">
        <rect x="180" y="160" width="76" height="30" fill="#ffffff" stroke="#0e0e0c" />
        <text x="218" y="173">LOCKER</text>
        <text x="218" y="185">112</text>
        <rect x="562" y="140" width="76" height="30" fill="#ffffff" stroke="#0e0e0c" />
        <text x="600" y="153">STAFF</text>
        <text x="600" y="165">114</text>
        <path d="M680 186l18 13-18 13-18-13z" fill="#ffffff" stroke="#0e0e0c" />
        <text x="680" y="202" fontSize="8">LVT-2</text>
        <rect x="758" y="300" width="76" height="30" fill="#ffffff" stroke="#0e0e0c" />
        <text x="796" y="313">MECH</text>
        <text x="796" y="325">122</text>
        <rect x="762" y="436" width="76" height="30" fill="#ffffff" stroke="#0e0e0c" />
        <text x="800" y="449">MECH</text>
        <text x="800" y="461">122</text>
        <rect x="176" y="420" width="88" height="30" fill="#ffffff" stroke="#0e0e0c" />
        <text x="220" y="433">CORRIDOR</text>
        <text x="220" y="445">110</text>
      </g>
      {pins.map(([cx, cy, rx, ry, px, py, n]) => (
        <g key={n}>
          <path d={cloud(cx, cy, rx, ry)} fill="none" stroke={RED} strokeWidth="2.6" />
          <line x1={cx + (px > cx ? rx * 0.7 : -rx * 0.7)} y1={cy - ry * 0.7} x2={px} y2={py} stroke={RED} strokeWidth="1.6" />
          <circle cx={px} cy={py} r="12" fill={RED} />
          <text x={px} y={py + 4} fontFamily="ui-monospace, Menlo, monospace" fontSize="12" fontWeight="700" fill="#0e0e0c" textAnchor="middle">
            {n}
          </text>
        </g>
      ))}
      <g fontFamily="ui-monospace, Menlo, monospace" fontSize="10" fill="#0e0e0c">
        <rect x="0" y="575" width="1000" height="50" fill="#0e0e0c" />
        <text x="24" y="605" fill="#ecebe5" letterSpacing="1.5">
          A-201 · FLOOR PLAN · CHECKED AGAINST PROTOTYPE + NOTICES
        </text>
        <text x="976" y="605" fill={RED} letterSpacing="1.5" textAnchor="end">
          3 FOR REVIEW
        </text>
      </g>
    </svg>
  )
}
