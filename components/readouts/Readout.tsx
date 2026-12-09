import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project, Recipient, Showcase, Student, StudentWeek, TeamMember, Week } from '@/lib/readouts/types'
import { FEATURED } from '@/lib/readouts/featured'
import { canSeeDetail, fmtDay, fmtLong, progress, publishedWeeks, readoutHref } from '@/lib/readouts/registry'
import { Beacon, LiveScreen, WeekPicker } from './client'
import s from './readouts.module.css'

export function TopBar({ right }: { right?: React.ReactNode }) {
  return (
    <div className={s.top}>
      <Link href="/" className={s.mark} aria-label="BUILD Ventures">
        BUILD
      </Link>
      <span>{right}</span>
    </div>
  )
}

function Avatar({ name, photo, size = 48 }: { name: string; photo?: string; size?: number }) {
  const initials = name.split(' ').map((x) => x[0]).slice(0, 2).join('')
  return photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={s.avatar} src={photo} alt={name} width={size} height={size} style={{ width: size, height: size }} />
  ) : (
    <span className={s.avatar} style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden>
      {initials}
    </span>
  )
}

function Team({ team }: { team: TeamMember[] }) {
  return (
    <ul className={s.team}>
      {team.map((m) => (
        <li key={m.name} className={s.member}>
          <span className={s.avatarWrap}>
            <Avatar name={m.name} photo={m.photo} size={44} />
            {m.linkedin ? (
              <a className={s.inBadge} href={m.linkedin} target="_blank" rel="noreferrer" aria-label={`${m.name} on LinkedIn`}>
                in
              </a>
            ) : null}
          </span>
          <div className={s.memberText}>
            <b>{m.name}</b>
            <span>{m.role}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Three questions for a parent or teacher, tied to what this student did this week. */
function questionsFor(sw: StudentWeek | undefined, w: Week): string[] {
  if (sw?.questions?.length) return sw.questions
  let qs = [...w.questions]
  if (sw?.status === 'flag' && sw.lastUpdate) {
    qs = [
      `How’s your project going? I noticed you haven’t posted an update to your team since ${sw.lastUpdate}.`,
      'What are you working on for CARE right now?',
      'Is anything getting in the way?',
    ]
  }
  const missed = sw?.missed?.[0]?.match(/^(\w{3} \d{1,2}) meeting/)
  if (missed) qs = [`I saw you missed the ${missed[1]} team meeting. Did you catch up on what you missed?`, ...qs].slice(0, 3)
  return qs
}

const STATUS_LABEL: Record<StudentWeek['status'], string> = {
  active: 'Active',
  standout: 'Standout contributor',
  flag: 'Not contributing',
  quiet: 'No update this week',
  left: 'Left the team',
}

function Checkpoints({ p, week }: { p: Project; week: number }) {
  const { done, total, pct } = progress(p, week)
  const current = p.milestones.find((m) => !(m.doneWeek && m.doneWeek <= week) && m.startedWeek && m.startedWeek <= week)
  const lastDone = p.milestones.reduce((acc, m, i) => (m.doneWeek && m.doneWeek <= week ? i : acc), -1)
  const fill = lastDone < 0 ? 0 : (lastDone / (total - 1)) * 100
  const edge = `${50 / total}%`
  return (
    <div className={s.track}>
      <div className={s.trackBar} style={{ marginLeft: edge, marginRight: edge }}>
        <div className={s.trackFill} style={{ width: `${fill}%` }} />
      </div>
      <ol className={s.stops} style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
        {p.milestones.map((m, i) => {
          const isDone = !!m.doneWeek && m.doneWeek <= week
          const isNow = !isDone && current?.id === m.id
          const isNew = isDone && m.doneWeek === week
          const cls = [s.stop, isDone ? s.stopDone : '', isNow ? s.stopNow : '', isNew ? s.stopNew : ''].join(' ')
          return (
            <li key={m.id} className={cls} title={m.detail}>
              <span className={s.dot}>{isDone ? '✓' : i + 1}</span>
              <span className={s.stopLabel}>
                {m.title}
                <span className={s.stopWhen}>
                  {isDone ? (isNew ? `Done this week` : `Done week ${m.doneWeek}`) : isNow ? 'In progress' : 'Not started'}
                </span>
              </span>
            </li>
          )
        })}
      </ol>
      <p className={s.trackSum}>
        <b>
          {done} of {total} checkpoints done
        </b>{' '}
        ({pct}%) · Week {week} of {p.termWeeks}
        {current ? ` · Working on: ${current.title.toLowerCase()}` : ''}
      </p>
    </div>
  )
}

function Devices({ item }: { item: Showcase }) {
  const both = item.device === 'both'
  return (
    <div className={`${s.devices} ${both ? s.devicesBoth : ''}`}>
      {item.device !== 'phone' && (
        <div className={s.laptop}>
          <div className={s.laptopScreen}>
            <LiveScreen src={item.embed} shot={item.image?.laptop} alt={`${item.title} on a laptop`} width={1440} />
          </div>
          <div className={s.laptopBase} />
        </div>
      )}
      {item.device !== 'laptop' && (
        <div className={s.phone}>
          <LiveScreen src={item.embed} shot={item.image?.phone} alt={`${item.title} on a phone`} width={390} />
        </div>
      )}
    </div>
  )
}

function ShowcaseSection({ p, week, names }: { p: Project; week: number; names: Record<string, string> }) {
  const items = p.showcase.filter((i) => i.addedWeek <= week)
  if (!items.length) return null
  const framed = items.filter((i) => i.device)
  const rest = items.filter((i) => !i.device)
  const by = (i: Showcase) => (i.by?.length ? `By ${i.by.map((id) => names[id]).join(', ')}` : null)
  return (
    <section className={s.section}>
      <h2 className={s.h2}>What the team has built</h2>
      <div className={s.showcase}>
        {framed.map((i) => (
          <div key={i.id} className={s.feature}>
            <Devices item={i} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {i.addedWeek === week ? <span className={`${s.tag} ${s.tagNew}`}>New this week</span> : null}
              <h3>{i.title}</h3>
              <p className={s.muted}>{i.detail}</p>
              {by(i) ? <p className={s.muted}>{by(i)}</p> : null}
              <div className={s.btnRow}>
                {i.url ? (
                  <a className={s.btn} href={i.url} target="_blank" rel="noreferrer">
                    {i.cta ?? 'View it'} <ArrowUpRight size={16} />
                  </a>
                ) : null}
                {i.embed && i.embed !== i.url ? (
                  <a className={`${s.btn} ${s.btnGhost}`} href={i.embed} target="_blank" rel="noreferrer">
                    View the website <ArrowUpRight size={16} />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ))}
        {rest.length ? (
          <div className={s.cardGrid}>
            {rest.map((i) => (
              <div key={i.id} className={s.card}>
                {i.addedWeek === week ? <span className={`${s.tag} ${s.tagNew}`}>New this week</span> : <span className={s.tag}>Week {i.addedWeek}</span>}
                <h3>{i.title}</h3>
                <p className={s.muted}>{i.detail}</p>
                {by(i) ? <p className={s.muted}>{by(i)}</p> : null}
                {i.kind === 'video' && !i.url ? <div className={s.placeholder}>{i.note}</div> : i.note ? <p className={s.muted}>{i.note}</p> : null}
                {i.posts?.length ? (
                  <div className={s.posts}>
                    {i.posts.map((post) => (
                      <a key={post.url} className={s.post} href={post.url} target="_blank" rel="noreferrer">
                        <img src={post.image} alt="" />
                        <span>{post.caption}</span>
                      </a>
                    ))}
                  </div>
                ) : null}
                {i.url ? (
                  <a className={s.btn} href={i.url} target="_blank" rel="noreferrer">
                    {i.cta ?? 'View it'} <ArrowUpRight size={16} />
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}

function StudentCard({ st, sw, mine, detail }: { st: Student; sw: StudentWeek; mine: boolean; detail: boolean }) {
  // Without permission a flag shows as a plain "no update", never as a warning.
  const status = sw.status === 'flag' && !detail ? 'quiet' : sw.status
  const chip =
    status === 'standout' ? s.chipStandout : status === 'flag' ? s.chipFlag : status === 'quiet' ? s.chipQuiet : status === 'left' ? s.chipLeft : s.chipActive
  const cls = [s.student, mine ? s.studentMine : '', status === 'flag' ? s.studentFlag : '', status === 'left' ? s.studentLeft : ''].join(' ')
  return (
    <article className={cls} id={`student-${st.id}`}>
      <div className={s.sHead}>
        <Avatar name={st.name} photo={st.photo} size={52} />
        <div className={s.sWho}>
          <h3 className={s.sName}>{st.name}</h3>
          <p className={s.sLine}>
            {st.line} · {st.role}
          </p>
        </div>
        <span className={`${s.chip} ${chip}`}>{STATUS_LABEL[status]}</span>
      </div>

      {status === 'left' ? <p className={s.empty}>{st.leftNote}</p> : null}

      {detail && sw.flag ? (
        <div className={s.alert}>
          <strong>Not contributing.</strong> {sw.flag}
        </div>
      ) : null}
      {sw.standout ? (
        <div className={s.praise}>
          <strong>Standout.</strong> {sw.standout}
        </div>
      ) : null}

      {status !== 'left' ? (
        sw.did.length ? (
          <div className={s.sBlock}>
            <h4>Done this week</h4>
            <ul>
              {sw.did.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className={s.empty}>No work update this week.</p>
        )
      ) : null}

      {sw.assigned?.length ? (
        <div className={s.sBlock}>
          <h4>Assigned</h4>
          {sw.assigned.map((t) => (
            <div key={t.task} className={s.task}>
              <span className={`${s.taskState} ${t.done ? s.taskDone : t.done === false ? s.taskMissed : ''}`}>
                {t.done ? 'Done' : t.done === false ? 'Not done' : 'Not reported'}
              </span>
              <span>{t.task}</span>
            </div>
          ))}
        </div>
      ) : null}

      {sw.clip ? (
        <div className={s.sBlock}>
          <h4>From the call</h4>
          <div className={s.clip}>
            <video src={sw.clip.src} poster={sw.clip.poster} controls preload="none" playsInline />
          </div>
          <p className={s.clipText}>
            {sw.clip.meeting} · {sw.clip.summary}
          </p>
        </div>
      ) : null}

      {status !== 'left' ? (
        <div className={s.facts}>
          <span>
            Last work update: <b>{sw.lastUpdate ?? '—'}</b>
          </span>
          {detail || mine ? (
            <span>
              Messages this week: <b>{sw.messages}</b>
            </span>
          ) : null}
          {sw.missed?.length ? (
            <span>
              Missed: <b>{sw.missed.join('; ')}</b>
            </span>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}

function Lists({ w }: { w: Week }) {
  const blocks: [string, string, string[], string?][] = [
    ['✅', 'Wins', w.wins],
    ['⚠️', 'Risks', [...w.problems, ...w.concerns]],
    ['📋', 'Next', w.next],
  ]
  const shown = blocks.filter(([, , items]) => items.length)
  if (!shown.length) return null
  return (
    <div className={s.lists}>
      {shown.map(([emoji, title, items, extra]) => (
        <div key={title} className={`${s.list} ${extra ?? ''}`}>
          <span className={s.emoji} aria-hidden>
            {emoji}
          </span>
          <h3>{title}</h3>
          <ul>
            {items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function Readout({ p, w, viewer, previewLabel }: { p: Project; w: Week; viewer?: Recipient; previewLabel?: string }) {
  const staff = viewer?.role === 'staff'
  const weeks = publishedWeeks(p, staff)
  const names = Object.fromEntries(p.students.map((x) => [x.id, x.name]))
  const roster = p.students.filter((st) => st.joinedWeek <= w.n && (!st.leftWeek || st.leftWeek >= w.n) && w.students[st.id])
  const mineIds = viewer && viewer.role !== 'staff' ? viewer.students : []
  // Team leader first, then by contribution: standouts, active, no update, not contributing, left.
  const rank = { standout: 0, active: 1, quiet: 2, flag: 3, left: 4 } as const
  const score = (st: Student) => {
    const sw = w.students[st.id]
    return (st.role === 'Team leader' ? -100 : 0) + rank[sw.status] * 10 - Math.min(sw.messages, 9)
  }
  const ordered = [...roster].sort((a, b) => score(a) - score(b))
  const mine = roster.filter((st) => mineIds.includes(st.id))
  const featured = w.featured ? FEATURED[w.featured] : undefined
  const ownFlag = viewer?.role === 'student' ? mine.map((st) => w.students[st.id]).find((x) => x?.flag) : undefined
  const prev = weeks.filter((x) => x.n < w.n).at(-1)

  return (
    <main className={s.page}>
      <Beacon token={viewer?.token} project={`${p.term}/${p.slug}`} week={w.n} view={viewer?.role ?? 'public'} />
      <TopBar right={previewLabel ?? `${p.termLabel} readout`} />

      <header className={s.head}>
        <div className={s.headGrid}>
          <div>
            <h1 className={s.title}>{p.name}</h1>
            <p className={s.lede}>{p.oneLine}</p>
          </div>
          <Team team={p.team} />
        </div>

        {w.status === 'draft' ? (
          <div className={`${s.banner} ${s.bannerDraft}`}>
            This week is a draft waiting for review. It goes out Friday afternoon once approved.
          </div>
        ) : null}
        {ownFlag ? (
          <div className={`${s.banner} ${s.bannerFlag}`}>
            <strong>Heads-up before Friday.</strong> Your card is marked “Not contributing”: {ownFlag.flag} Your parents and teacher will see this in Friday’s
            update. Post a work update in your team’s Slack channel before Friday at 9 am to clear it.
          </div>
        ) : null}
      </header>


      <section className={s.section}>
        <WeekPicker
          current={w.n}
          total={p.termWeeks}
          options={[...weeks].reverse().map((x) => ({ n: x.n, href: readoutHref(p, { w: x.n, r: viewer?.token }), draft: x.status === 'draft' }))}
        />
        <p className={s.weekDates}>
          {fmtDay(w.start)} – {fmtDay(w.end)} · {w.status === 'draft' ? 'Draft, not sent' : `Published ${fmtLong(w.published)}`}
        </p>
        <p className={`${s.summary} ${w.noChange ? s.summaryNoChange : ''}`}>{w.summary}</p>
        {w.noChange && prev ? (
          <p className={s.sub} style={{ marginTop: 12 }}>
            Nothing else has changed since{' '}
            <Link href={readoutHref(p, { w: prev.n, r: viewer?.token })} scroll={false}>
              week {prev.n}
            </Link>
            .
          </p>
        ) : null}
        <Lists w={w} />
        {w.founderNote ? (
          <blockquote className={s.quote}>
            <p>“{w.founderNote.quote}”</p>
            <footer>
              {w.founderNote.by}, {p.founder.title.toLowerCase()} of {p.founder.company} · {w.founderNote.source}
            </footer>
          </blockquote>
        ) : null}
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>Progress this term</h2>
        <Checkpoints p={p} week={w.n} />
      </section>

      {w.metrics?.length ? (
        <section className={s.section}>
          <h2 className={s.h2}>Numbers</h2>
          <div className={s.stats}>
            {w.metrics.map((m) => (
              <div key={m.label} className={s.stat}>
                <b>
                  {m.value.toLocaleString()}
                  {m.unit ?? ''}
                </b>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <ShowcaseSection p={p} week={w.n} names={names} />

      <section className={s.section}>
        <h2 className={s.h2}>Students</h2>
        <div className={s.students}>
          {ordered.map((st) => (
            <StudentCard key={st.id} st={st} sw={w.students[st.id]} mine={mineIds.includes(st.id)} detail={canSeeDetail(viewer, st.id)} />
          ))}
        </div>
      </section>

      {viewer?.role !== 'staff' ? (
        <section className={s.section}>
          {mine.length && viewer?.role !== 'student' ? (
            mine.map((st) => {
              const qs = questionsFor(w.students[st.id], w)
              return (
                <div key={st.id} className={s.qGroup}>
                  <h2 className={s.h2}>Questions to ask {st.first} this week</h2>
                  <ul className={s.qCard}>
                    {qs.map((qq) => (
                      <li key={qq}>{qq}</li>
                    ))}
                  </ul>
                </div>
              )
            })
          ) : viewer?.role === 'student' ? null : (
            <>
              <h2 className={s.h2}>Questions to ask your student this week</h2>
              <ul className={s.qCard}>
                {w.questions.map((qq) => (
                  <li key={qq}>{qq}</li>
                ))}
              </ul>
            </>
          )}
        </section>
      ) : null}

      {featured ? (
        <section className={s.section}>
          <div className={s.other}>
            <h2 className={s.h2}>Another BUILD project</h2>
            <p className={s.otherName}>{featured.name}</p>
            <p className={s.otherOne}>{featured.oneLine}</p>
            <ul>
              {featured.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            {featured.note ? <p className={s.otherNote}>{featured.note}</p> : null}
            <p className={s.otherNote}>As of {featured.asOf}.</p>
          </div>
        </section>
      ) : null}

      {staff ? (
        <section className={s.section}>
          <h2 className={s.h2}>Sources</h2>
          <p className={s.sub}>Staff only. Every line above comes from one of these.</p>
          <ul className={s.sources}>
            {w.sources.map((src, i) => (
              <li key={i}>
                <span>{src.channel}</span>
                <span>{src.date}</span>
                <span>
                  {src.by}: {src.note}{' '}
                  {src.url ? (
                    <a href={src.url} target="_blank" rel="noreferrer">
                      Open
                    </a>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <footer className={s.foot}>
        <span>BUILD Ventures sends this readout every Friday during the term.</span>
        <span>
          Questions? Reply to the email or write to <a href="mailto:jake@buildventures.com">jake@buildventures.com</a>.
        </span>
      </footer>
    </main>
  )
}
