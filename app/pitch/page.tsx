import type { Metadata } from 'next'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { People } from '@/components/bv/Blocks'
import { HoverIndex } from '@/components/bv/HoverIndex'
import { GuideForm, UploadForm } from '@/components/forms/Forms'
import { PitchGrid, VideoStack } from '@/components/pitch/Videos'
import { RulesAccordion } from '@/components/pitch/Rules'
import { Spotlight } from '@/components/bv/Spotlight'
import { ScrambleIn } from '@/components/bv/ScrambleIn'
import { CONNOR_VIDEO } from '@/lib/data/build'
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

/** The hero's numbers, with the second one about the hackathon invitation. */
const STATS_2 = STATS.map((s, i) => (i === 1 ? { big: 'Top 10', t: 'Teams invited to the Gloo Hackathon' } : s))

const pad = (n: number) => String(n).padStart(2, '0')
const d = (i: number) => ({ '--d': i }) as React.CSSProperties

/**
 * /pitch2: /pitch as full-screen panels (see app/(v2)/layout.tsx), with its own
 * edits: How to enter and win, with the timeline near mid-screen, a sticky
 * hackathon panel over a stack of six videos, a little more room above Key
 * dates, rules that slide open one at a time, partners in the home page's
 * Ecosystem format, and small copy fixes.
 */
export default function PitchPage() {
  return (
    <Page>
      <div className={`${styles.fold} ${styles.foldRule}`}>
        <PageHero
          title={<>Pitch <em>Comp</em></>}
          lede="Assemble a team from your school and pitch a startup idea in a 2-minute video to win a share of $25,000 in prizes and a chance to compete at the 2027 Gloo AI Hackathon."
        />

        <section className={`${styles.stats} ${styles.statsSignal} keep-dark`}>
          {STATS_2.map((s, i) => (
            <div key={s.t} data-reveal style={d(i)}>
              <b>{s.big}</b>
              <span>{s.t}</span>
            </div>
          ))}
        </section>
      </div>

      <Section id="overview" n="01" label="Overview" title={<>The second annual <em>National High School Pitch Competition.</em></>}>
        <div className={styles.split}>
          <div className={`${styles.splitSide} ${styles.copySmall}`} data-reveal>
            <p>
              Co-hosted by Austin Christian University, ACSI, SeedTree Group and <a href="#partners">more</a> to activate the next generation of world-changing
              Christian entrepreneurs.
            </p>
            <p>
              Christian high schools compete as a team of 1–8 juniors and seniors. Each team pitches a business idea in one 2-minute video. The top ten teams are
              awarded $25k in prizes and invited to compete at the Gloo AI Hackathon in Boulder, Colorado in October 2027.
            </p>
          </div>
          <div className={styles.linkStack}>
            <a className={`${styles.bigLink} ${styles.bigLinkSolid}`} href={HOW_TO_WIN_URL} data-reveal>
              Get the How to Win guide <span aria-hidden="true">↓</span>
            </a>
            <a className={styles.bigLink} href={UPLOAD_URL} data-reveal>
              Upload your pitch video <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </Section>

      <Section id="how" n="02" label="How it works" title={<>How to enter<br /><em>and win.</em></>}>
        <div className={styles.centerRest}>
        <ol className={`${styles.timeline} ${styles.timeline4} ${styles.timelineNarrow}`}>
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
        </div>
      </Section>

      <Section id="spotlight" panel="free" n="02" label="Student spotlight">
        <Spotlight still video={CONNOR_VIDEO} title={<>This could be <em><ScrambleIn text="you." /></em></>} />
      </Section>

      <Section id="timeline" n="03" label="Timeline" tone="paper" title={<>Key <em>dates.</em></>}>
        <div className={`${styles.tableWrap} ${styles.tableDrop}`} data-reveal>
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
        <div className={styles.sectionCta} data-reveal>
          <a className={styles.stepCta} href="#guide">
            How to win <span aria-hidden="true">↓</span>
          </a>
        </div>
      </Section>

      <Section id="winners" n="04" label="2026 winners" title={<>Last year’s <em>winners.</em></>}>
        <PitchGrid items={WINNERS_2026.filter((w): w is typeof w & { video: string } => !!w.video).map((w) => ({ name: w.name, video: w.video }))} />
      </Section>

      <Section id="rules" n="05" label="Rules & rubric" title={<>Rules <em>and rubric.</em></>}>
        <RulesAccordion
          rules={[
            ...RULES.map((r) => ({
              title: r.title,
              body: (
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
              ),
            })),
            {
              title: 'Judging rubric',
              body: (
                <>
                  <div className={styles.tableWrap}>
                    <table className={`${styles.table} ${styles.dates} ${styles.rubric}`}>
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
                            <td data-score="0">{m.s0}</td>
                            <td data-score="5">{m.s5}</td>
                            <td data-score="10">{m.s10}</td>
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
                </>
              ),
            },
          ]}
        />
        <div className={styles.sectionCta} data-reveal>
          <a className={styles.stepCta} href="#guide">
            How to win <span aria-hidden="true">↓</span>
          </a>
        </div>
      </Section>

      <Section id="judges" n="06" label="Judges" tone="paper" title={<>Meet <em>the judges.</em></>}>
        <div className={styles.peopleColor}>
          <People people={JUDGES} dense />
        </div>
        <div className={styles.sectionCta} data-reveal>
          <a className={styles.stepCta} href="#guide">
            How to win <span aria-hidden="true">↓</span>
          </a>
        </div>
      </Section>

      <Section
        id="partners"
        n="07"
        label="Partners"
        title={<>Co-hosted by<br /><em>great partners.</em></>}
        lede="Build Ventures and Austin Christian University co-host the competition alongside Christian school associations, educators and ministries from across the country, all working to activate the next generation of world-changing Christian entrepreneurs."
      >
        <div className={styles.partnersIndex}>
          <HoverIndex
            label="Competition partners"
            items={PARTNERS.map((p) => ({ key: p.name, name: p.name, label: p.name, image: p.image, pos: p.pos, href: p.href }))}
          />
        </div>
      </Section>

      <Section id="hackathon" n="08" label="The Gloo AI Hackathon" tone="ink">
        <div className={styles.stickySplit}>
          <div className={styles.stickySide}>
            <h2 className={styles.secTitle} data-reveal>
              See you <em>in Colorado.</em>
            </h2>
            <div className={`${styles.splitSide} ${styles.copySmall}`} data-reveal>
              <p>
                Every fall, Christian builders from around the world descend on Boulder, Colorado to build AI for human flourishing. Our teams have taken first place two
                years in a row.
              </p>
              <p>
                This year, Build Ventures is inviting the top 10 teams to compete with us. You also won’t want to
                miss the After Party: a standout venue, live music, great food, and the sharpest young founders from across the country under one roof.
              </p>
            </div>
            <div className={styles.linkStack}>
              <a className={styles.bigLink} href={GLOO_HACKATHON_URL} target="_blank" rel="noopener noreferrer" data-reveal>
                About the hackathon <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <VideoStack videos={HACKATHON_VIDEOS} />
        </div>
      </Section>

      <Section id="guide" n="09" label="How to Win guide" tone="signal" title={<>Get the <em>How to Win</em> guide.</>}>
        <div className={styles.split}>
          <div className={`${styles.splitSide} ${styles.guideIntro}`} data-reveal>
            <p>Submit this form to access the “How to Win” Guide. It contains everything you’ll need to win:</p>
            <ol className={`${styles.guideList} ${styles.guideListOne}`}>
              {GUIDE_CONTENTS.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ol>
          </div>
          <div className={styles.schoolsForm} data-reveal>
            <GuideForm />
          </div>
        </div>
      </Section>

      <Section id="upload" n="10" label="Upload" title={<>Ready to <em>upload?</em></>}>
        <div className={styles.split}>
          <div className={styles.uploadSide}>
            <p className={styles.callout} data-reveal>
              Submissions open April 1st and close April 18th, 2027 at 11:59pm CT. A teacher uploads each team’s video and roster.
            </p>
          </div>
          <div className={styles.schoolsForm} data-reveal>
            <UploadForm />
          </div>
        </div>
      </Section>
    </Page>
  )
}
