import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { RulesAccordion } from '@/components/pitch/Rules'
import { UploadForm } from '@/components/forms/Forms'
import { RubricScorer, ScriptWorksheet, StructureCards } from '@/components/pitch/HowToWin'
import { GUIDE_COOKIE } from '@/lib/forms/forms'
import { EXAMPLE_IDEAS, IDEA_STEPS, PRIZES } from '@/lib/data/how-to-win'
import { RUBRIC_NOTES, RULES, TIMELINE } from '@/lib/data/pitch'
import bv from '@/components/bv/bv.module.css'
import s from '@/components/pitch/how-to-win.module.css'

export const metadata: Metadata = {
  title: 'How to Win',
  description: 'The How to Win guide for the 2027 National High School Pitch Competition.',
  robots: { index: false, follow: false },
}

const pad = (n: number) => String(n).padStart(2, '0')

/** What's in the guide, in page order: the jump links at the top. */
const CONTENTS = [
  ['ideas', 'Example business ideas'],
  ['generator', 'Business idea generator'],
  ['structure', 'Ideal pitch video structure'],
  ['worksheet', 'Script worksheet'],
  ['rubric', 'Judging criteria and rubric'],
  ['rules', 'Rules and deadlines'],
  ['prizes', 'Prizes'],
  ['upload', 'Video upload'],
] as const

/**
 * The How to Win guide. It opens once someone fills in the guide form on /pitch
 * (which sets a cookie); anyone else is sent to that form. Unlisted and noindex.
 */
export default async function HowToWinPage() {
  const unlocked = (await cookies()).get(GUIDE_COOKIE)?.value === '1'
  if (!unlocked && process.env.NODE_ENV === 'production') redirect('/pitch#guide')

  return (
    <Page>
      <PageHero title="How to Win" lede="Everything your team needs to win the 2027 National High School Pitch Competition, from first idea to uploaded video.">
        <ol className={bv.guideList} style={{ marginTop: 28, maxWidth: 760 }}>
          {CONTENTS.map(([id, t]) => (
            <li key={id}>
              <a href={`#${id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                {t}
              </a>
            </li>
          ))}
        </ol>
      </PageHero>

      <Section id="ideas" n="01" label="Example ideas" title={<>Need an idea? <em>Start here.</em></>} lede="22 example business ideas. Borrow one, remix one, or use them to spark your own.">
        <ol className={s.ideas}>
          {EXAMPLE_IDEAS.map((idea, i) => (
            <li key={idea} data-reveal style={{ '--d': i % 3 } as React.CSSProperties}>
              <span>{pad(i + 1)}</span>
              {idea}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="generator" n="02" label="Idea generator" tone="paper" title={<>Generate <em>a good idea.</em></>} lede="Don’t have a business idea yet? Work through these four steps as a team to come up with one worth pitching.">
        <ol className={s.steps}>
          {IDEA_STEPS.map((st, i) => (
            <li key={st.t} data-reveal style={{ '--d': i } as React.CSSProperties}>
              <span className={s.num}>{pad(i + 1)}</span>
              <h3>{st.t}</h3>
              <p>{st.d}</p>
              <ul>
                {st.q.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="structure" n="03" label="Pitch structure" title={<>The ideal <em>pitch video.</em></>} lede="Two minutes or shorter, covering these five elements in order. Open each one to read an example script: Spotify, pitched in 2005.">
        <StructureCards />
      </Section>

      <Section id="worksheet" n="04" label="Script worksheet" tone="paper" title={<>Write <em>your script.</em></>} lede="Draft each part of your pitch here and watch the clock: about 300 words fits in two minutes. Print it filled in, or blank to work on paper.">
        <ScriptWorksheet />
      </Section>

      <Section id="rubric" n="05" label="Rubric" title={<>What the <em>judges look for.</em></>} lede="Every video is scored 0–10 on six criteria. Watch your pitch back and score it yourself.">
        <RubricScorer />
        <ul className={bv.copySmall} style={{ marginTop: 20, paddingLeft: '1.1em', maxWidth: '70ch' }}>
          {RUBRIC_NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </Section>

      <Section id="rules" n="06" label="Rules & deadlines" tone="paper" title={<>Rules <em>and deadlines.</em></>}>
        <div className={bv.tableWrap} style={{ marginBottom: 'clamp(28px, 4svh, 48px)' }}>
          <table className={`${bv.table} ${bv.dates}`}>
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
        <RulesAccordion
          rules={RULES.map((r) => ({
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
          }))}
        />
      </Section>

      <Section id="prizes" n="07" label="Prizes" title={<>What’s <em>at stake.</em></>} lede="$25,000 to ten schools, and an open door for every student on a winning team.">
        <ul className={s.prizes}>
          {PRIZES.map((p, i) => (
            <li key={p.award} data-reveal style={{ '--d': i } as React.CSSProperties}>
              <small>{p.award}</small>
              <b>{p.prize}</b>
              <p>{p.d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="upload" n="08" label="Upload" tone="signal" title={<>Upload <em>your pitch.</em></>}>
        <div className={bv.split}>
          <div className={bv.splitSide}>
            <p data-reveal>Submissions open April 1st and close April 18th, 2027 at 11:59pm CT. A teacher uploads each team’s video and roster.</p>
          </div>
          <div className={bv.schoolsForm} data-reveal>
            <UploadForm />
          </div>
        </div>
      </Section>
    </Page>
  )
}
