import type { Metadata } from 'next'
import Link from 'next/link'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { People } from '@/components/bv/Blocks'
import { HoverIndex } from '@/components/bv/HoverIndex'
import { GuideForm } from '@/components/forms/Wireframe'
import { PitchGrid, VideoGallery } from '@/components/pitch/Videos'
import styles from '@/components/bv/bv.module.css'
import {
  GLOO_HACKATHON_URL,
  GUIDE_CONTENTS,
  HACKATHON_VIDEOS,
  HOW_TO_WIN_URL,
  JUDGES,
  PARTNERS,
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
    'The 2027 National High School Pitch Competition: Christian high school teams pitch a startup in a 2-minute video for $25,000 in prizes and a chance to compete at the 2027 Gloo AI Hackathon.',
}

const pad = (n: number) => String(n).padStart(2, '0')
const d = (i: number) => ({ '--d': i }) as React.CSSProperties

export default function PitchPage() {
  return (
    <Page>
      <div className={styles.fold}>
        <PageHero
          title={<>Pitch <em>Comp</em></>}
          lede="Assemble a team from your school and pitch a startup idea in a 2-minute video to win a share of $25,000 in prizes and a chance to compete at the 2027 Gloo AI Hackathon."
        />

        <section className={`${styles.stats} ${styles.statsSignal} keep-dark`}>
          {STATS.map((s, i) => (
            <div key={s.t} data-reveal style={d(i)}>
              <b>{s.big}</b>
              <span>{s.t}</span>
            </div>
          ))}
        </section>
      </div>

      <Section id="overview" n="01" label="Overview" title={<>The second annual <em>National High School Pitch Competition.</em></>}>
        <div className={styles.split}>
          <div className={styles.splitSide} data-reveal>
            <p>
              Hosted by Austin Christian University, ACSI, SeedTree Group and <a href="#partners">more</a> to activate the next generation of world-changing Christian
              entrepreneurs.
            </p>
            <p>
              Christian high schools compete as schools. Each school enters teams of 1–8 juniors and seniors, and each team pitches a business idea in one 2-minute
              video. The top ten teams are invited to compete at the Gloo AI Hackathon in Boulder this October.
            </p>
          </div>
          <div className={styles.linkStack}>
            <a className={styles.bigLink} href={HOW_TO_WIN_URL} data-reveal>
              Get the How to Win guide <span aria-hidden="true">↓</span>
            </a>
            <a className={styles.bigLink} href={UPLOAD_URL} data-reveal>
              Upload your pitch video <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Section>

      <Section id="how" n="02" label="How it works" title={<>From idea <em>to Boulder.</em></>}>
        <ol className={styles.timeline} style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
          {STEPS.map((s, i) => (
            <li key={s.t} data-reveal style={d(i)}>
              <span>{pad(i + 1)}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              {i === 0 ? (
                <a className={styles.stepCta} href="#guide">
                  How to win <span aria-hidden="true">↓</span>
                </a>
              ) : null}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="hackathon" n="03" label="The Gloo AI Hackathon" tone="ink" title={<>See you <em>in Boulder.</em></>}>
        <div className={styles.split}>
          <div className={styles.splitSide} data-reveal>
            <p>
              Every fall, Christian builders from around the world descend on Boulder, Colorado to build AI for human flourishing. Our teams have taken first place two
              years in a row.
            </p>
            <p>
              This year, BUILD Ventures and ACU are inviting the top ten pitch competition teams to compete with us at the Gloo AI Hackathon. You also won’t want to miss
              the After Party: a standout venue, live music, great food, and the sharpest young founders from across the country under one roof.
            </p>
          </div>
          <span />
        </div>
        <VideoGallery videos={HACKATHON_VIDEOS} />
        <div className={styles.split} style={{ marginTop: 'clamp(28px, 4vw, 48px)' }}>
          <span />
          <div className={styles.linkStack}>
            <a className={styles.bigLink} href={GLOO_HACKATHON_URL} target="_blank" rel="noopener noreferrer" data-reveal>
              About the hackathon <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Section>

      <Section id="timeline" n="04" label="Timeline" tone="paper" title={<>Key <em>dates.</em></>}>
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

      <Section id="rules" n="05" label="Rules & rubric" title={<>Rules <em>and rubric.</em></>}>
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

      <Section id="winners" n="06" label="2026 winners" title={<>Last year’s <em>winners.</em></>}>
        <PitchGrid items={WINNERS_2026.filter((w): w is typeof w & { video: string } => !!w.video).map((w) => ({ name: w.name, video: w.video }))} />
      </Section>

      <Section id="judges" n="07" label="Judges" tone="paper" title={<>Meet <em>the judges.</em></>}>
        <People people={JUDGES} dense />
      </Section>

      <Section id="partners" n="08" label="Partners" title={<>Hosted with <em>great partners.</em></>}>
        <HoverIndex
          label="Competition partners"
          items={PARTNERS.map((p) => ({ key: p.name, name: p.name, label: p.name, image: p.image, pos: p.pos, href: p.href }))}
        />
      </Section>

      <Section id="guide" n="09" label="How to Win guide" title={<>Get the <em>How to Win guide.</em></>}>
        <div className={styles.split}>
          <div className={`${styles.splitSide} ${styles.guideIntro}`} data-reveal>
            <p>Everything a team needs to pitch and win, in one guide. A teacher, coach or administrator fills out the form to get it.</p>
            <ol className={styles.guideList}>
              {GUIDE_CONTENTS.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ol>
            <p className={styles.guideAsk}>
              Questions? <Link href="/contact">Talk to Jake Oswald</Link>, your competition host.
            </p>
          </div>
          <div className={styles.schoolsForm} data-reveal>
            <GuideForm />
          </div>
        </div>
      </Section>

      <Section id="upload" n="10" label="Upload" tone="signal" title={<>Ready to <em>upload?</em></>}>
        <div className={styles.split}>
          <p className={styles.callout} data-reveal>
            Submissions open Apr 1 and close Apr 18, 2027 at 11:59pm CT. A teacher uploads each team’s video and roster.
          </p>
          <div className={styles.linkStack}>
            <a className={styles.bigLink} href={UPLOAD_URL} data-reveal>
              Upload your pitch video <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Section>
    </Page>
  )
}
