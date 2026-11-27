import type { Metadata } from 'next'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import styles from '@/components/bv/bv.module.css'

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
    <Page>
      <PageHero
        label="(2027) Pitch Competition"
        meta={['Title sponsor: BUILD Ventures', 'Christian high schools', '2-minute video']}
        title={<>Pitch <em>Comp</em></>}
        lede="Christian high schools enter teams of juniors and seniors, and each team pitches a startup idea in a 2-minute video. Hosted by Austin Christian University with ACSI and SeedTree Group."
      />
      <Section n="01" label="What's at stake" aside="$25,000 + seats in the studio" tone="ink" title={<>Three ways <em>to win.</em></>}>
        <ol className={styles.prizes}>
          {PRIZES.map((p, i) => (
            <li key={p.big} data-reveal style={{ '--d': i } as React.CSSProperties}>
              <b>{p.big}</b>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section n="02" label="Enter" aside="austinchristianuniversity.org/pitch" title={<>Register <em>your school.</em></>}>
        <div className={styles.split}>
          <p className={styles.splitSide} data-reveal>The competition, its timeline and registration live on Austin Christian University&apos;s site.</p>
          <div className={styles.linkStack}>
            <a className={styles.bigLink} href={ACU_PITCH} data-reveal>
              See the competition <span aria-hidden="true">↗</span>
            </a>
            <a className={styles.bigLink} href={`${ACU_PITCH}#register`} data-reveal>
              Register your school <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Section>
    </Page>
  )
}
