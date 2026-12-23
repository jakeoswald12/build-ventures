import type { Metadata } from 'next'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { NominationForm } from '@/components/forms/Forms'
import { People } from '@/components/bv/Blocks'
import { AdvisorsMore } from '@/components/bv/AdvisorsMore'
import { ProjectWall } from '@/components/bv/ProjectWall'
import { Spotlight } from '@/components/bv/Spotlight'
import { ScrambleIn } from '@/components/bv/ScrambleIn'
import { RulesAccordion } from '@/components/pitch/Rules'
import { ADVISORS, ADVISOR_PHOTOS_V2, CONNOR_VIDEO } from '@/lib/data/build'
import styles from '@/components/bv/bv.module.css'

export const metadata: Metadata = {
  title: 'Builder Scholars',
  description: 'Builder Scholars: 100 of the highest-potential students in the country, from high school juniors through college seniors, building real companies alongside Christian founders.',
}

const STATS = [
  { big: '100', t: 'Builder Scholars nationwide' },
  { big: '$10K', t: 'Scholarship per Builder Scholar' },
  { big: '$1K', t: 'Scholarship for every nominee' },
  { big: '3', t: 'College credits through ACU' },
]

const PERKS = [
  { t: 'An elite portfolio', d: 'Real projects, real companies, real results. A portfolio that sets students apart long before graduation.' },
  { t: 'A powerful network', d: 'Direct access to founders, investors and mentors: the kind of relationships that open doors for decades.' },
  { t: 'Scholarship money', d: 'Students selected as Builder Scholars receive $10,000 ACU tuition scholarships. Every nominee is awarded a $1,000 scholarship toward Austin Christian University tuition.' },
  { t: 'College credit', d: 'Fully remote, project-based learning: 3 transferable college credits through Austin Christian University.' },
  { t: 'Zero admin burden', d: 'All you have to do is nominate your best and brightest. Build Ventures runs the program end to end.' },
]

const STEPS = [
  { t: 'Nominate', d: 'A teacher, administrator or student ministry leader nominates up to three students, from high school juniors through college seniors.' },
  { t: 'Interview', d: 'Each nominee completes a short, asynchronous interview.' },
  { t: 'Selection', d: '100 Builder Scholars are selected nationwide each term.' },
  { t: 'Build', d: 'Scholars join studio teams and work on a real company, roughly 5 hrs/wk.' },
  { t: 'Present', d: 'At the end of the semester, teams present their work to leadership.' },
]

/** The advisors shown first, seven across in this order; "See all advisors" opens the rest below. */
const FEATURED = ['Ethan Woo', 'Marshall Cunningham', 'Nate Steele', 'Mary Brownlee', 'Trey Achterhoff', 'Morgan Potts Gamble', 'Max Gangestad']
const FEATURED_ADVISORS = FEATURED.map((n) => ADVISORS.find((a) => a.name === n)).filter((a): a is (typeof ADVISORS)[number] => !!a)
/** Everyone else, opened in place by "See all advisors". */
const MORE_ADVISORS = ADVISORS.filter((a) => !FEATURED.includes(a.name))
/** Phones show six featured advisors (three rows of two); the seventh, Max, opens with the rest instead, and Sam is hidden there so the full grid ends on an even row (bv.module.css). */
const MORE_ADVISORS_ALL = [...FEATURED_ADVISORS.slice(6), ...MORE_ADVISORS]


/** Spring 2027 cohort, laid out like the Pitch page's key dates. */
const TIMELINE = [
  { milestone: 'Nominations due', date: 'Thu, Jan 14, 2027' },
  { milestone: 'Interviews due', date: 'Mon, Jan 18, 2027 (MLK Day)' },
  { milestone: 'Scholars announced', date: 'Wed, Jan 20, 2027' },
  { milestone: 'Program kicks off', date: 'Mon, Jan 25, 2027' },
  { milestone: 'Program concludes', date: 'Fri, Apr 30, 2027' },
]

/**
 * /builder-scholars2: /builder-scholars as full-screen panels (see
 * app/(v2)/layout.tsx), with its own edits: a hairline under the hero, the
 * benefits as rows that open (Why Builder Scholars?), the projects as a wall
 * of cards like the home hero, then the timeline with the studio disciplines
 * and a Nominate button, subtitles no wider than their titles, a shorter
 * advisors paragraph, and the nomination title beside the form.
 */
export default function BuilderScholarsPage() {
  return (
    <Page>
      <div className={`${styles.fold} ${styles.foldRule}`}>
        <PageHero
          label="(Program) Builder Scholars"
          meta={['100 students nationwide', 'High school juniors through college seniors', 'Hosted by Build Ventures']}
          oneLine
          title={<>Builder <em>Scholars</em></>}
          lede="An honorary seat in the Build Ventures studio for 100 of the highest-potential Christian students in the country, from high school juniors through college seniors, building real companies shoulder to shoulder with proven Christian founders."
        />

        <section className={`${styles.stats} ${styles.statsSignal} keep-dark`}>
          {STATS.map((s, i) => (
            <div key={s.t} data-reveal style={{ '--d': i } as React.CSSProperties}>
              <b>{s.big}</b>
              <span>{s.t}</span>
            </div>
          ))}
        </section>
      </div>

      <Section n="01" label="Why join" title={<>Why Builder <em>Scholars?</em></>}>
        <RulesAccordion plusOnHover className={styles.benefitsFit} rules={PERKS.map((p) => ({ title: p.t, body: <p>{p.d}</p> }))} />
        <div className={styles.benefitsCta}>
          <a className={`${styles.bigLink} ${styles.bigLinkSolid}`} href="#nominate" data-reveal>
            Nominate students <span aria-hidden="true">↓</span>
          </a>
        </div>
      </Section>

      <Section id="projects" n="02" label="Projects">
        <div className={styles.titleFit}>
          <h2 className={styles.secTitle} data-reveal>
            Real companies,
            <br />
            <em>real experience.</em>
          </h2>
          <p className={styles.secLede} data-reveal>
            Builder Scholars work on real projects at great companies, shoulder to shoulder with proven, godly founders and executives.
          </p>
        </div>
        <ProjectWall />
      </Section>

      <Section id="spotlight" panel="free" n="03" label="Student spotlight">
        <Spotlight still video={CONNOR_VIDEO} title={<>This could be <em><ScrambleIn text="you." /></em></>} />
      </Section>

      <Section n="03" label="How it works" tone="ink">
        <div className={styles.titleFit}>
          <h2 className={styles.secTitle} data-reveal>
            From nomination
            <br />
            to <em>the studio.</em>
          </h2>
          <p className={styles.secLede} data-reveal>
            Once selected, Builder Scholars put real skills to work: research, strategy, agentic AI, branding, media, marketing and sales.
          </p>
        </div>
        <ol className={`${styles.timeline} ${styles.timelineDrop}`}>
          {STEPS.map((s, i) => (
            <li key={s.t} data-reveal style={{ '--d': i } as React.CSSProperties}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
        <div className={styles.timelineCta} data-reveal>
          <a className={styles.stepCta} href="#nominate">
            Nominate students <span aria-hidden="true">↓</span>
          </a>
        </div>
      </Section>

      <Section id="timeline" n="04" label="Timeline" tone="paper" title={<>Key <em>dates.</em></>}>
        <div className={`${styles.tableWrap} ${styles.tableDrop}`} data-reveal>
          <table className={`${styles.table} ${styles.dates}`}>
            <thead>
              <tr>
                <th scope="col">Milestone</th>
                <th scope="col">Date</th>
              </tr>
            </thead>
            <tbody>
              {TIMELINE.map((t) => (
                <tr key={t.milestone}>
                  <td>{t.milestone}</td>
                  <td>{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.sectionCta} data-reveal>
          <a className={styles.stepCta} href="#nominate">
            Nominate students <span aria-hidden="true">↓</span>
          </a>
        </div>
      </Section>

      <Section
        id="advisors"
        n="05"
        label="Project advisors"
       
        title={<>Mentorship from a <em>proven professional.</em></>}
        lede="Each team is coached week to week by a professionally excellent, mission-aligned project advisor."
      >
        <div className={`${styles.advisorsFit} ${styles.advisorsFeatured} ${styles.peopleColor} ${styles.peopleSeven}`}>
          <People people={FEATURED_ADVISORS} photos={ADVISOR_PHOTOS_V2} />
        </div>
        <AdvisorsMore>
          <div className={`${styles.advisorsFit} ${styles.peopleColor} ${styles.peopleSeven}`}>
            <People people={MORE_ADVISORS_ALL} photos={ADVISOR_PHOTOS_V2} />
          </div>
        </AdvisorsMore>
      </Section>

      <Section id="nominate" n="06" label="For schools and ministries" tone="signal">
        <div className={`${styles.split} ${styles.nominateSplit}`}>
          <div>
            <h2 className={styles.secTitle} data-reveal>
              Nominate
              <br />
              <em>your students.</em>
            </h2>
            <p className={styles.splitSide} data-reveal>
              Nominate up to three of your best and brightest, from high school juniors through college seniors. We&apos;ll reach out to each student by email and text to walk them through next
              steps.
            </p>
          </div>
          <div className={styles.schoolsForm}>
            <NominationForm />
          </div>
        </div>
      </Section>
    </Page>
  )
}
