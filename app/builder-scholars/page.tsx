import type { Metadata } from 'next'
import { Plain, styles } from '@/components/site/Plain'
import { NominationForm } from '@/components/forms/Wireframe'

export const metadata: Metadata = {
  title: 'Builder Scholars',
  description: 'Builder Scholars: 100 of the highest-potential juniors and seniors in the country, building real companies alongside Christian founders.',
}

const PERKS = [
  { t: 'Scholarship money', d: 'Every nominee is awarded a $1,000 scholarship. Students selected as Builder Scholars receive $10,000 scholarships.' },
  { t: 'Dual college credit', d: 'Fully remote, project-based learning: 3 transferable college credits through Austin Christian University, plus high school credit at participating schools.' },
  { t: 'An elite portfolio', d: 'Real projects, real companies, real results. A portfolio that sets students apart long before college applications.' },
  { t: 'A powerful network', d: 'Direct access to founders, investors and mentors: the kind of relationships that open doors for decades.' },
  { t: 'Zero admin burden', d: "Schools just nominate. BUILD Ventures runs the program end to end." },
]

const STEPS = [
  { t: 'Nominate', d: 'A teacher, counselor or administrator nominates up to three juniors or seniors.' },
  { t: 'Interview', d: 'Each nominee completes a short, asynchronous interview.' },
  { t: 'Selection', d: '100 Builder Scholars are selected nationwide this spring.' },
  { t: 'Build', d: 'In the fall cohort, scholars join studio teams and work on a real company, roughly 3 hours a week.' },
  { t: 'Present', d: 'At the end of the semester, teams present their work to founders and leaders.' },
]

const DISCIPLINES = ['Research', 'Strategy', 'UX/UI', 'Software', 'Branding', 'Media', 'Marketing', 'Sales']

export default function BuilderScholarsPage() {
  return (
    <Plain
      eyebrow="Builder Scholars · 100 students nationwide"
      title={<>Builder <em>Scholars</em></>}
      lede="An honorary seat in the BUILD Ventures studio for 100 of the highest-potential Christian high school juniors and seniors in the country, building real companies shoulder to shoulder with proven Christian founders."
    >
      <section className={styles.section}>
        <div className={styles.split}>
          <div>
            <p className={styles.eyebrow}>What scholars get</p>
            <h2 className={styles.h2}>Learn by building.</h2>
          </div>
          <div className={styles.cards}>
            {PERKS.map((p) => (
              <div key={p.t} className={styles.card}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.split}>
          <div>
            <p className={styles.eyebrow}>How it works</p>
            <h2 className={styles.h2}>From nomination to the studio.</h2>
            <p className={styles.lede} style={{ marginTop: 0 }}>Studio disciplines: {DISCIPLINES.join(' · ')}.</p>
          </div>
          <ol className={styles.steps}>
            {STEPS.map((s) => (
              <li key={s.t}>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.split}>
          <div>
            <p className={styles.eyebrow}>A second way in</p>
            <h2 className={styles.h2}>Win your seat.</h2>
          </div>
          <div className={styles.callout}>
            <p style={{ margin: 0 }}>
              <strong>Top 3 teams in the National High School Pitch Competition</strong> skip nomination and interviews: every student on those
              teams is invited to be a Builder Scholar.
            </p>
            <div className={styles.btnRow}>
              <a className={`${styles.btn} ${styles.btnGhost}`} href="/pitch">About the competition →</a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="nominate">
        <div className={styles.split}>
          <div>
            <p className={styles.eyebrow}>For schools</p>
            <h2 className={styles.h2}>Nominate your students.</h2>
            <p className={styles.body}>
              Space is limited. Nominate up to three of your best and brightest juniors or seniors. We&apos;ll reach out to each student by email
              and text to walk them through next steps.
            </p>
          </div>
          <NominationForm />
        </div>
      </section>
    </Plain>
  )
}
