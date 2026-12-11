import type { Metadata } from 'next'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import Link from 'next/link'
import { NominationForm } from '@/components/forms/Wireframe'
import { People, PortfolioGrid } from '@/components/bv/Blocks'
import { ADVISORS, PORTFOLIO } from '@/lib/data/build'
import styles from '@/components/bv/bv.module.css'

export const metadata: Metadata = {
  title: 'Builder Scholars',
  description: 'Builder Scholars: 100 of the highest-potential juniors and seniors in the country, building real companies alongside Christian founders.',
}

const STATS = [
  { big: '100', t: 'Builder Scholars nationwide' },
  { big: '$10K', t: 'Scholarship per Builder Scholar' },
  { big: '$1K', t: 'Scholarship for every nominee' },
  { big: '3', t: 'Transferable college credits through ACU' },
]

const PERKS = [
  { t: 'Scholarship money', d: 'Every nominee is awarded a $1,000 scholarship toward Austin Christian University tuition. Students selected as Builder Scholars receive $10,000 ACU tuition scholarships.' },
  { t: 'College credit', d: 'Fully remote, project-based learning: 3 transferable college credits through Austin Christian University.' },
  { t: 'An elite portfolio', d: 'Real projects, real companies, real results. A portfolio that sets students apart long before college applications.' },
  { t: 'A powerful network', d: 'Direct access to founders, investors and mentors: the kind of relationships that open doors for decades.' },
  { t: 'Zero admin burden', d: 'All schools have to do is nominate their best and brightest. BUILD Ventures runs the program end to end.' },
]

const STEPS = [
  { t: 'Nominate', d: 'A teacher, counselor or administrator nominates up to three juniors or seniors.' },
  { t: 'Interview', d: 'Each nominee completes a short, asynchronous interview.' },
  { t: 'Selection', d: '100 Builder Scholars are selected nationwide each term.' },
  { t: 'Build', d: 'Scholars join studio teams and work on a real company, roughly 5 hours a week.' },
  { t: 'Present', d: 'At the end of the semester, teams present their work to founders and leaders.' },
]

/** The advisors shown here, in this order (Marshall third); the Team page lists everyone. */
const FEATURED = ['Nate Steele', 'Ethan Woo', 'Marshall Cunningham', 'Mary Brownlee', 'Max Gangestad', 'Trey Achterhoff']
const FEATURED_ADVISORS = FEATURED.map((n) => ADVISORS.find((a) => a.name === n)).filter((a): a is (typeof ADVISORS)[number] => !!a)

const DISCIPLINES = ['Research', 'Strategy', 'Agentic AI', 'Branding', 'Media', 'Marketing', 'Sales']

export default function BuilderScholarsPage() {
  return (
    <Page>
      <div className={styles.fold}>
        <PageHero
          label="(Program) Builder Scholars"
          meta={['100 students nationwide', 'Juniors & seniors', 'Hosted by BUILD Ventures']}
          oneLine
          title={<>Builder <em>Scholars</em></>}
          lede="An honorary seat in the BUILD Ventures studio for 100 of the highest-potential Christian high school juniors and seniors in the country, building real companies shoulder to shoulder with proven Christian founders."
        />

        <section className={`${styles.stats} keep-dark`}>
          {STATS.map((s, i) => (
            <div key={s.t} data-reveal style={{ '--d': i } as React.CSSProperties}>
              <b>{s.big}</b>
              <span>{s.t}</span>
            </div>
          ))}
        </section>
      </div>

      <Section n="01" label="What scholars get" title={<>Learn by <em>building.</em></>}>
        <ol className={styles.needs}>
          {PERKS.map((p, i) => (
            <li key={p.t} data-reveal style={{ '--d': i } as React.CSSProperties}>
              <span className={styles.needN}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.needWho}>{p.t}</span>
              <span className={styles.needWhatSmall}>{p.d}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section n="02" label="How it works" tone="ink" title={<>From nomination to <em>the studio.</em></>}>
        <ol className={styles.timeline}>
          {STEPS.map((s, i) => (
            <li key={s.t} data-reveal style={{ '--d': i } as React.CSSProperties}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
        <div className={styles.chips} data-reveal>
          <span>Studio disciplines</span>
          {DISCIPLINES.map((d) => (
            <b key={d}>{d}</b>
          ))}
        </div>
      </Section>

      <Section
        id="projects"
        n="03"
        label="Projects"
       
        title={<>Real companies, <em>real founders.</em></>}
        lede="Scholars do real work for companies like these, and leave with a portfolio of results and founders who have seen them deliver."
      >
        <PortfolioGrid />
      </Section>

      <Section
        id="advisors"
        n="04"
        label="Project advisors"
       
        title={<>Mentorship from <em>a proven professional.</em></>}
        lede="Each project has a volunteer project advisor: professionally excellent, missionally aligned and well connected. They coach the team week to week, alongside the founder."
      >
        <People people={FEATURED_ADVISORS} six />
        <div className={styles.split} style={{ marginTop: 'clamp(24px, 4vw, 48px)' }}>
          <span />
          <Link className={styles.bigLink} href="/team#advisors" data-reveal>
            Meet all {ADVISORS.length}+ advisors <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Section>

      <Section id="nominate" n="05" label="For schools" title={<>Nominate <em>your students.</em></>}>
        <div className={styles.split}>
          <p className={styles.splitSide} data-reveal>
            Nominate up to three of your best and brightest juniors or seniors. We&apos;ll reach out to each student by email and text to walk them through next steps.
          </p>
          <div className={styles.schoolsForm}>
            <NominationForm />
          </div>
        </div>
      </Section>
    </Page>
  )
}
