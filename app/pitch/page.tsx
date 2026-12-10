import type { Metadata } from 'next'
import Link from 'next/link'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { People } from '@/components/bv/Blocks'
import { HoverIndex } from '@/components/bv/HoverIndex'
import styles from '@/components/bv/bv.module.css'
import {
  GLOO_HACKATHON_URL,
  HOW_TO_WIN_URL,
  JUDGES,
  PARTNERS,
  PRIZES,
  REGISTER_URL,
  RUBRIC,
  RUBRIC_NOTES,
  RULES,
  STATS,
  STEPS,
  TIMELINE,
  UPLOAD_URL,
  WINNERS_2026,
} from '@/lib/data/pitch'

export const metadata: Metadata = {
  title: 'Pitch Competition',
  description:
    'The 2027 National High School Pitch Competition: Christian high schools enter teams that pitch a startup in a 2-minute video. Ten schools win $2,500, the top three teams become Builder Scholars and the #1 team joins BUILD Ventures.',
}

const pad = (n: number) => String(n).padStart(2, '0')
const d = (i: number) => ({ '--d': i }) as React.CSSProperties

export default function PitchPage() {
  return (
    <Page>
      <PageHero
        label="(2027) Pitch Competition"
        meta={['Title sponsor: BUILD Ventures', 'Christian high schools', 'Juniors & seniors']}
        title={<>Pitch <em>Comp</em></>}
        lede="Bring a team from your school and pitch a startup idea in a 2-minute video. Ten schools win $2,500, the top three teams become Builder Scholars, and the #1 team joins BUILD Ventures."
      />

      <section className={`${styles.stats} keep-dark`}>
        {STATS.map((s, i) => (
          <div key={s.t} data-reveal style={d(i)}>
            <b>{s.big}</b>
            <span>{s.t}</span>
          </div>
        ))}
      </section>

      <Section id="overview" n="01" label="Overview" aside="Second annual" title={<>The National High School <em>Pitch Competition.</em></>}>
        <div className={styles.split}>
          <div className={styles.splitSide} data-reveal>
            <p>
              BUILD Ventures is the title sponsor of the second National High School Pitch Competition, hosted with Austin Christian University, ACSI, SeedTree
              Group and <a href="#partners">more</a> to activate the next generation of world-changing Christian entrepreneurs.
            </p>
            <p>
              This year Christian high schools compete as schools. Each school enters teams of 1–8 juniors and seniors, and each team pitches a business idea in one
              2-minute video. Then we’ll see you at the Gloo Hackathon in Boulder this October.
            </p>
          </div>
          <div className={styles.linkStack}>
            <a className={styles.bigLink} href={REGISTER_URL} data-reveal>
              Register your school <span aria-hidden="true">↗</span>
            </a>
            <a className={styles.bigLink} href={HOW_TO_WIN_URL} data-reveal>
              Get the How to Win guide <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Section>

      <Section id="prizes" n="02" label="What’s at stake" aside="$25,000 + seats in the studio" tone="ink" title={<>Three ways <em>to win.</em></>}>
        <ol className={styles.prizes}>
          {PRIZES.map((p, i) => (
            <li key={p.big} data-reveal style={d(i)}>
              <b>{p.big}</b>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="how" n="03" label="How it works" aside="Four steps" title={<>From registration <em>to the studio.</em></>}>
        <ol className={styles.timeline} style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
          {STEPS.map((s, i) => (
            <li key={s.t} data-reveal style={d(i)}>
              <span>{pad(i + 1)}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="timeline" n="04" label="Timeline" aside="Central Time" tone="paper" title={<>Key <em>dates.</em></>}>
        <div className={styles.tableWrap} data-reveal>
          <table className={`${styles.table} ${styles.dates}`}>
            <thead>
              <tr>
                <th scope="col">Milestone</th>
                <th scope="col">Date</th>
                <th scope="col">Time</th>
              </tr>
            </thead>
            <tbody>
              {TIMELINE.map((t) => (
                <tr key={t.milestone}>
                  <td>{t.milestone}</td>
                  <td>{t.date}</td>
                  <td>{t.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="rules" n="05" label="Rules & rubric" aside="Everything you need to compete" title={<>Rules <em>and rubric.</em></>}>
        <div className={styles.rules}>
          {RULES.map((r, i) => (
            <details key={r.title} open={i === 0} data-reveal>
              <summary>
                <span>{pad(i + 1)}</span>
                {r.title}
              </summary>
              <ul>
                {r.items.map((it) =>
                  typeof it === 'string' ? (
                    <li key={it}>{it}</li>
                  ) : (
                    <li key={it.lead}>
                      {it.lead}
                      <ul>
                        {it.sub.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </li>
                  ),
                )}
              </ul>
            </details>
          ))}
          <details data-reveal>
            <summary>
              <span>{pad(RULES.length + 1)}</span>
              Judging rubric
            </summary>
            <div className={styles.tableWrap}>
              <table className={`${styles.table} ${styles.dates}`}>
                <thead>
                  <tr>
                    <th scope="col">Criterion</th>
                    <th scope="col">0</th>
                    <th scope="col">5</th>
                    <th scope="col">10</th>
                  </tr>
                </thead>
                <tbody>
                  {RUBRIC.map((m) => (
                    <tr key={m.name}>
                      <td>
                        <b>{m.name}</b>
                        <br />
                        <small>{m.sub}</small>
                      </td>
                      <td>{m.s0}</td>
                      <td>{m.s5}</td>
                      <td>{m.s10}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul>
              {RUBRIC_NOTES.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </details>
        </div>
      </Section>

      <Section id="hackathon" n="06" label="The Gloo Hackathon" aside="October 2027 · Boulder, CO" tone="ink" title={<>See you <em>in Boulder.</em></>}>
        <div className={styles.split}>
          <div className={styles.splitSide} data-reveal>
            <p>Every fall, builders from across the country descend on Boulder to build AI that serves the Church and the world. Our teams have taken first place two years running.</p>
            <p>
              On night one, BUILD Ventures and ACU host the after party: a standout venue, live music, great food, and the sharpest young founders in the country in one
              room. Come for the competition. Stay for the people you meet.
            </p>
          </div>
          <div className={styles.linkStack}>
            <a className={styles.bigLink} href={GLOO_HACKATHON_URL} target="_blank" rel="noopener noreferrer" data-reveal>
              About the hackathon <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Section>

      <Section id="winners" n="07" label="2026 winners" aside="Watch the pitches" title={<>Last year’s <em>winners.</em></>}>
        <ul className={styles.ledger}>
          {WINNERS_2026.map((w, i) => (
            <li key={w.name} data-reveal style={d(i % 4)}>
              <span className={styles.ledgerN}>{pad(i + 1)}</span>
              <h3>{w.name}</h3>
              <span className={styles.ledgerReach}>{w.award}</span>
              <p>{w.d}</p>
              <span className={styles.ledgerPeople}>
                {w.video ? (
                  <a href={w.video} target="_blank" rel="noopener noreferrer">
                    Watch the pitch ↗
                  </a>
                ) : w.href ? (
                  <a href={w.href} target="_blank" rel="noopener noreferrer">
                    Visit the school ↗
                  </a>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="judges" n="08" label="Judges" aside="2027 panel" tone="paper" title={<>Meet <em>the judges.</em></>}>
        <People people={JUDGES} dense />
      </Section>

      <Section id="partners" n="09" label="Partners" aside="ACSI · SeedTree Group · FDE" title={<>Hosted with <em>great partners.</em></>}>
        <HoverIndex
          label="Competition partners"
          items={PARTNERS.map((p) => ({ key: p.name, name: p.name, label: p.name, image: p.image, pos: p.pos, href: p.href }))}
        />
      </Section>

      <Section id="register" n="10" label="Register" aside="For school staff" tone="ink" title={<>Register <em>your school.</em></>}>
        <div className={styles.split}>
          <div className={styles.splitSide} data-reveal>
            <p>
              <strong>Registration is for school staff.</strong> A teacher, coach, counselor or administrator registers the school once and is our contact for all of
              its teams. Students: send this page to a teacher.
            </p>
            <p>When uploads open on Thu, Apr 1, your representative submits each team’s roster and pitch video. Enter as many teams as you like.</p>
            <p>
              Have questions? <Link href="/contact">Contact your competition host, Jake Oswald.</Link>
            </p>
          </div>
          <div className={styles.linkStack}>
            <a className={styles.bigLink} href={REGISTER_URL} data-reveal>
              Register now <span aria-hidden="true">↗</span>
            </a>
            <a className={styles.bigLink} href={UPLOAD_URL} data-reveal>
              Upload a video <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Section>
    </Page>
  )
}
