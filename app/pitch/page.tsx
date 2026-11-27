import type { Metadata } from 'next'
import { Plain, styles } from '@/components/site/Plain'

export const metadata: Metadata = {
  title: 'Pitch Competition',
  description: 'The 2027 National High School Pitch Competition, with BUILD Ventures as title sponsor.',
}

const ACU_PITCH = 'https://www.austinchristianuniversity.org/pitch'

const PRIZES = [
  { big: 'Top 10', t: '$2,500 to each school', d: '$25,000 split across ten schools, to fund a startup, an entrepreneurship program, the team, or a trip to the Gloo Hackathon.' },
  { big: 'Top 3', t: 'Builder Scholars seats', d: 'Every student on the three highest-scoring teams is invited to be a Builder Scholar.' },
  { big: '#1', t: 'Join BUILD Ventures', d: 'The winning team joins the studio: product help, investor and mentor introductions. Free, no equity, no IP.' },
]

export default function PitchPage() {
  return (
    <Plain
      eyebrow="2027 · Title sponsor: BUILD Ventures"
      title={<>Pitch <em>Competition</em></>}
      lede="Christian high schools enter teams of juniors and seniors, and each team pitches a startup idea in a 2-minute video. Hosted by Austin Christian University with ACSI and SeedTree Group."
    >
      <section className={styles.section}>
        <div className={styles.cards}>
          {PRIZES.map((p) => (
            <div key={p.big} className={styles.card}>
              <div className={styles.big}>{p.big}</div>
              <h3 style={{ marginTop: 12 }}>{p.t}</h3>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
        <div className={styles.btnRow}>
          <a className={styles.btn} href={ACU_PITCH}>See the competition →</a>
          <a className={`${styles.btn} ${styles.btnGhost}`} href={`${ACU_PITCH}#register`}>Register your school</a>
        </div>
      </section>
    </Plain>
  )
}
