import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type {
  Deliverable,
  Featured,
  Product,
  Project,
  Recipient,
  Student,
  StudentWeek,
  TeamMember,
  Week,
} from "@/lib/readouts/types";
import { FEATURED } from "@/lib/readouts/featured";
import {
  canSeeDetail,
  fmtDay,
  fmtLong,
  progress,
  publishedWeeks,
  readoutHref,
} from "@/lib/readouts/registry";
import { Beacon, LiveScreen, ThemeToggle, WeekPicker } from "./client";
import s from "./readouts.module.css";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function TopBar({ right }: { right?: React.ReactNode }) {
  return (
    <div className={s.top}>
      <Link href="/" className={s.mark} aria-label="BUILD Ventures">
        BUILD
      </Link>
      <ThemeToggle />
    </div>
  );
}

function Avatar({
  name,
  photo,
  size = 48,
}: {
  name: string;
  photo?: string;
  size?: number;
}) {
  const initials = name
    .split(" ")
    .map((x) => x[0])
    .slice(0, 2)
    .join("");
  return photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={s.avatar}
      src={photo}
      alt={name}
      width={size}
      height={size}
      style={{ width: size, height: size }}
    />
  ) : (
    <span
      className={s.avatar}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials}
    </span>
  );
}

function Team({ team }: { team: TeamMember[] }) {
  return (
    <ul className={s.team}>
      {team.map((m) => (
        <li key={m.name} className={s.memberCard}>
          <span className={s.avatarWrap}>
            <Avatar name={m.name} photo={m.photo} size={44} />
            {m.linkedin ? (
              <a
                className={s.inBadge}
                href={m.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${m.name} on LinkedIn`}
              >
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
  );
}

/** Three questions for a parent or teacher, tied to what this student did this week. */
function questionsFor(
  sw: StudentWeek | undefined,
  w: Week,
  outstanding: string[],
): string[] {
  // Two questions about this week's work, one about the project at large (always the week's third).
  let qs = sw?.questions?.length
    ? [sw.questions[0], sw.questions[1], w.questions[2]]
    : [...w.questions];
  if (sw?.status === "flag" && sw.lastUpdate) {
    qs = [
      `How’s your project going? I noticed you haven’t posted an update to your team since ${sw.lastUpdate}.`,
      outstanding[0]
        ? `Where are you on “${outstanding[0].replace(/\.$/, "")}”?`
        : "What have you been asked to work on next?",
      "Is anything getting in the way?",
    ];
  }
  const missed = sw?.missed?.[0]?.match(/^(\w{3} \d{1,2}) meeting/);
  if (missed && !qs.some((q) => q.includes("missed")))
    qs = [
      `I saw you missed the ${missed[1]} team meeting. Did you catch up on what you missed?`,
      qs[0],
      qs[2],
    ];
  return qs;
}

const STATE_ABBR: Record<string, string> = {
  Alabama: "AL",
  Alaska: "AK",
  Arizona: "AZ",
  Arkansas: "AR",
  California: "CA",
  Colorado: "CO",
  Connecticut: "CT",
  Delaware: "DE",
  Florida: "FL",
  Georgia: "GA",
  Hawaii: "HI",
  Idaho: "ID",
  Illinois: "IL",
  Indiana: "IN",
  Iowa: "IA",
  Kansas: "KS",
  Kentucky: "KY",
  Louisiana: "LA",
  Maine: "ME",
  Maryland: "MD",
  Massachusetts: "MA",
  Michigan: "MI",
  Minnesota: "MN",
  Mississippi: "MS",
  Missouri: "MO",
  Montana: "MT",
  Nebraska: "NE",
  Nevada: "NV",
  "New Hampshire": "NH",
  "New Jersey": "NJ",
  "New Mexico": "NM",
  "New York": "NY",
  "North Carolina": "NC",
  "North Dakota": "ND",
  Ohio: "OH",
  Oklahoma: "OK",
  Oregon: "OR",
  Pennsylvania: "PA",
  "Rhode Island": "RI",
  "South Carolina": "SC",
  "South Dakota": "SD",
  Tennessee: "TN",
  Texas: "TX",
  Utah: "UT",
  Vermont: "VT",
  Virginia: "VA",
  Washington: "WA",
  "West Virginia": "WV",
  Wisconsin: "WI",
  Wyoming: "WY",
};

/** Founder, advisor, team leader and team members, in a grid with no lonely last row. */
function TeamGrid({ p, roster }: { p: Project; roster: Student[] }) {
  const people = [
    ...p.team.map((m) => ({
      key: m.name,
      name: m.name,
      role: m.role,
      state: m.state,
      photo: m.photo,
      linkedin: m.linkedin,
    })),
    ...roster
      .filter((st) => !st.leftWeek)
      .sort(
        (a, b) =>
          Number(b.role === "Team leader") - Number(a.role === "Team leader"),
      )
      .map((st) => ({
        key: st.id,
        name: st.name,
        role: st.role === "Team leader" ? "Team Leader" : "Team Member",
        state: st.state,
        photo: st.photo,
        linkedin: st.linkedin,
      })),
  ];
  const n = people.length;
  const cols = [5, 4, 3].reduce((best, c) => {
    const fill = (n % c || c) / c;
    const bestFill = (n % best || best) / best;
    return fill > bestFill ? c : best;
  }, 5);
  return (
    <section className={s.section}>
      <h2 className={s.h2}>Team</h2>
      <div className={s.teamCard}>
        <ul
          className={s.teamGrid}
          style={{ ["--cols" as string]: Math.min(cols, n) }}
        >
          {people.map((m) => (
            <li key={m.key} className={s.teamPerson}>
              <span className={s.avatarWrap}>
                <Avatar name={m.name} photo={m.photo} size={64} />
                {m.linkedin ? (
                  <a
                    className={s.inBadge}
                    href={m.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${m.name} on LinkedIn`}
                  >
                    in
                  </a>
                ) : null}
              </span>
              <b>{m.name}</b>
              <span>
                {m.role}
                {m.state ? ` · ${STATE_ABBR[m.state] ?? m.state}` : ""}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Checkpoints({ p, week }: { p: Project; week: number }) {
  const { total } = progress(p, week);
  const current = p.milestones.find(
    (m) =>
      !(m.doneWeek && m.doneWeek <= week) &&
      m.startedWeek &&
      m.startedWeek <= week,
  );
  const lastDone = p.milestones.reduce(
    (acc, m, i) => (m.doneWeek && m.doneWeek <= week ? i : acc),
    -1,
  );
  const fill = lastDone < 0 ? 0 : (lastDone / (total - 1)) * 100;
  const edge = `${50 / total}%`;
  return (
    <div className={s.track}>
      <div
        className={s.trackBar}
        style={{ marginLeft: edge, marginRight: edge }}
      >
        <div className={s.trackFill} style={{ width: `${fill}%` }} />
      </div>
      <ol
        className={s.stops}
        style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
      >
        {p.milestones.map((m, i) => {
          const isDone = !!m.doneWeek && m.doneWeek <= week;
          const isNow = !isDone && current?.id === m.id;
          const isNew = isDone && m.doneWeek === week;
          const cls = [
            s.stop,
            isDone ? s.stopDone : "",
            isNow ? s.stopNow : "",
            isNew ? s.stopNew : "",
          ].join(" ");
          return (
            <li key={m.id} className={cls} title={m.detail}>
              <span className={s.dot}>{isDone ? "✓" : i + 1}</span>
              <span className={s.stopLabel}>{m.title}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Devices({
  name,
  embed,
  image,
  full,
}: {
  name: string;
  embed?: string;
  image: { phone: string; laptop: string };
  full?: { phone: string; laptop: string };
}) {
  return (
    <div className={`${s.devices} ${s.devicesBoth}`}>
      <div className={s.laptop}>
        <div className={s.laptopScreen}>
          <LiveScreen
            src={embed}
            shot={image.laptop}
            full={full?.laptop}
            alt={`${name} on a laptop`}
            width={1440}
          />
        </div>
        <div className={s.laptopBase} />
      </div>
      <div className={s.phone}>
        <LiveScreen
          src={embed}
          shot={image.phone}
          full={full?.phone}
          alt={`${name} on a phone`}
          width={390}
        />
      </div>
    </div>
  );
}

function Buttons({
  links,
  light,
}: {
  links: { label: string; url: string }[];
  light?: boolean;
}) {
  return (
    <div className={s.btnRow}>
      {links.map((l, i) => (
        <a
          key={l.url}
          className={[
            s.btn,
            i > 0 ? s.btnGhost : "",
            light ? s.btnLight : "",
          ].join(" ")}
          href={l.url}
          target="_blank"
          rel="noreferrer"
        >
          {l.label} <ArrowUpRight size={16} />
        </a>
      ))}
    </div>
  );
}

function ProductCard({
  product,
  team,
}: {
  product: Product;
  team: TeamMember[];
}) {
  return (
    <section className={s.hero}>
      <div className={s.heroGrid}>
        <Devices
          name={product.name}
          embed={product.embed}
          image={product.image}
        />
        <div className={s.featureText}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${s.logo} ${product.darkenLogo ? s.logoDark : ""}`}
            src={product.logo}
            alt={`${product.name} logo`}
          />
          <p className={s.muted}>{product.oneLine}</p>
          <Buttons links={product.links} />
          <Team team={team} />
        </div>
      </div>
    </section>
  );
}

type DStatus = "complete" | "progress" | "scoped";
const deliverableStatus = (d: Deliverable, week: number): DStatus =>
  d.doneWeek && d.doneWeek <= week
    ? "complete"
    : d.startedWeek && d.startedWeek <= week
      ? "progress"
      : "scoped";
const D_LABEL: Record<DStatus, string> = {
  complete: "Complete",
  progress: "In progress",
  scoped: "Scoped",
};

function Deliverables({ p, week }: { p: Project; week: number }) {
  if (!p.deliverables.length) return null;
  const order: Record<DStatus, number> = {
    complete: 0,
    progress: 1,
    scoped: 2,
  };
  const items = [...p.deliverables].sort(
    (a, b) =>
      order[deliverableStatus(a, week)] - order[deliverableStatus(b, week)],
  );
  return (
    <section className={s.section}>
      <h2 className={s.h2}>Deliverables</h2>
      <div className={s.deliverables}>
        {items.map((d) => {
          const st = deliverableStatus(d, week);
          return (
            <article key={d.id} className={s.deliverable}>
              <div className={s.dVisual}>
                {st !== "scoped" && d.media?.length ? (
                  d.media.map((m) =>
                    m.type === "video" ? (
                      <video
                        key={m.src}
                        src={m.src}
                        controls
                        preload="none"
                        playsInline
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={m.src} src={m.src} alt={m.caption ?? d.title} />
                    ),
                  )
                ) : (
                  <div className={s.dPlaceholder} aria-hidden />
                )}
              </div>
              <span
                className={`${s.chip} ${s.dTag} ${st === "complete" ? s.chipComplete : st === "progress" ? s.chipProgress : s.chipScoped}`}
              >
                {D_LABEL[st]}
              </span>
              <div className={s.dBody}>
                <h3>{d.title}</h3>
                <p className={s.muted}>{d.detail}</p>
                {st !== "scoped" && d.url ? (
                  <a
                    className={s.btn}
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {d.cta ?? "View it"} <ArrowUpRight size={16} />
                  </a>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** Work a student still owes: assigned tasks not done, plus their deliverables in progress. */
function outstandingFor(
  p: Project,
  st: Student,
  sw: StudentWeek,
  week: number,
): string[] {
  const tasks = (sw.assigned ?? [])
    .filter((t) => t.done !== true)
    .map((t) => t.task);
  const open = p.deliverables
    .filter(
      (d) => d.by?.includes(st.id) && deliverableStatus(d, week) === "progress",
    )
    .map((d) => d.title);
  return [...tasks, ...open];
}

function StudentCard({
  st,
  sw,
  mine,
  detail,
  outstanding,
}: {
  st: Student;
  sw: StudentWeek;
  mine: boolean;
  detail: boolean;
  outstanding: string[];
}) {
  const flagged = sw.status === "flag" && detail;
  const left = sw.status === "left";
  const cls = [
    s.student,
    mine ? s.studentMine : "",
    flagged ? s.studentFlag : "",
    left ? s.studentLeft : "",
  ].join(" ");
  const seen = [
    sw.lastUpdate ? `Last seen ${sw.lastUpdate}` : null,
    ...(sw.missed ?? []).map((m) => `Missed the ${m.replace(/ \(.*\)$/, "")}`),
  ].filter(Boolean);
  return (
    <article className={cls} id={`student-${st.id}`}>
      <div className={s.sHead}>
        <Avatar name={st.name} photo={st.photo} size={56} />
        <div className={s.sWho}>
          <h3 className={s.sName}>{st.name}</h3>
          <p className={s.sLine}>
            {st.line} · {st.role}
          </p>
          {!left && seen.length ? (
            <p className={s.sSeen}>{seen.join(" · ")}</p>
          ) : null}
        </div>
        {sw.status === "standout" ? (
          <span className={`${s.chip} ${s.chipStandout}`}>Standout</span>
        ) : null}
        {flagged ? (
          <span className={`${s.chip} ${s.chipFlag}`}>Concern</span>
        ) : null}
      </div>

      {left ? <p className={s.empty}>{st.leftNote}</p> : null}

      {!left ? (
        <div className={s.sCols}>
          <div className={s.sBlock}>
            <h4>Completed this week</h4>
            {sw.did.length ? (
              <ul>
                {sw.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            ) : (
              <p className={`${s.none} ${s.noneBad}`}>None</p>
            )}
          </div>
          <div className={s.sBlock}>
            <h4>Outstanding</h4>
            {outstanding.length ? (
              <ul>
                {outstanding.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            ) : (
              <p className={`${s.none} ${s.noneGood}`}>None</p>
            )}
          </div>
        </div>
      ) : null}

      {sw.clip ? (
        <div className={s.sBlock}>
          <h4>From the call</h4>
          <div className={s.clip}>
            <video
              src={sw.clip.src}
              poster={sw.clip.poster}
              controls
              preload="none"
              playsInline
            />
          </div>
          <p className={s.clipText}>
            {sw.clip.meeting} · {sw.clip.summary}
          </p>
        </div>
      ) : null}
    </article>
  );
}

function Lists({ w }: { w: Week }) {
  const blocks: [string, string, string[]][] = [
    ["✅", "Wins", w.wins],
    ["⚠️", "Risks", [...w.problems, ...w.concerns]],
    ["📋", "Next", w.next],
  ];
  const shown = blocks.filter(([, , items]) => items.length);
  if (!shown.length) return null;
  return (
    <div className={s.lists}>
      {shown.map(([emoji, title, items]) => (
        <div key={title} className={s.list}>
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
  );
}

function FeaturedCard({ f }: { f: Featured }) {
  return (
    <section className={`${s.section} ${s.ruled}`}>
      <div className={s.other}>
        <h2 className={s.otherLabel}>Another BUILD project</h2>
        <div className={s.otherGrid}>
          <Devices
            name={f.name}
            embed={f.embed}
            image={f.image}
            full={f.fullImage}
          />
          <div className={s.otherText}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.otherLogo} src={f.logo} alt={f.name} />
            <p className={s.otherOne}>{f.oneLine}</p>
            <ul>
              {f.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Buttons links={f.links} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Readout({
  p,
  w,
  viewer,
  previewLabel,
}: {
  p: Project;
  w: Week;
  viewer?: Recipient;
  previewLabel?: string;
}) {
  const staff = viewer?.role === "staff";
  const weeks = publishedWeeks(p, staff);
  const roster = p.students.filter(
    (st) =>
      st.joinedWeek <= w.n &&
      (!st.leftWeek || st.leftWeek >= w.n) &&
      w.students[st.id],
  );
  const mineIds = viewer && viewer.role !== "staff" ? viewer.students : [];
  // Team leader first, then by contribution: standouts, active, no update, concerns, left.
  const rank = { standout: 0, active: 1, quiet: 2, flag: 3, left: 4 } as const;
  const score = (st: Student) => {
    const sw = w.students[st.id];
    return (
      (st.role === "Team leader" ? -100 : 0) +
      rank[sw.status] * 10 -
      Math.min(sw.messages, 9)
    );
  };
  const ordered = [...roster].sort((a, b) => score(a) - score(b));
  const mine = roster.filter((st) => mineIds.includes(st.id));
  const featured = w.featured ? FEATURED[w.featured] : undefined;
  const ownFlag =
    viewer?.role === "student"
      ? mine.map((st) => w.students[st.id]).find((x) => x?.flag)
      : undefined;
  const prev = weeks.filter((x) => x.n < w.n).at(-1);
  const out = (st: Student) => outstandingFor(p, st, w.students[st.id], w.n);

  return (
    <main className={s.page}>
      <Beacon
        token={viewer?.token}
        project={`${p.term}/${p.slug}`}
        week={w.n}
        view={viewer?.role ?? "public"}
      />
      <TopBar right={previewLabel ?? `${p.termLabel} readout`} />

      <header className={s.head}>
        <h1 className={s.srOnly}>{p.name}</h1>
        <ProductCard product={p.product} team={p.team} />
        {w.status === "draft" ? (
          <div className={`${s.banner} ${s.bannerDraft}`}>
            This week is a draft waiting for review. It goes out Friday
            afternoon once approved.
          </div>
        ) : null}
        {ownFlag ? (
          <div className={`${s.banner} ${s.bannerFlag}`}>
            <strong>Heads-up before Friday.</strong> Your card is marked as a
            concern: {ownFlag.flag} Your parents and teacher will see this in
            Friday’s update. Post a work update in your team’s Slack channel
            before Friday at 9 am to clear it.
          </div>
        ) : null}
      </header>

      <section className={s.section}>
        <WeekPicker
          current={w.n}
          total={p.termWeeks}
          options={[...weeks]
            .reverse()
            .map((x) => ({
              n: x.n,
              href: readoutHref(p, { w: x.n, r: viewer?.token }),
              draft: x.status === "draft",
            }))}
        />
        <p className={s.weekDates}>
          {fmtDay(w.start)} – {fmtDay(w.end)} ·{" "}
          {w.status === "draft"
            ? "Draft, not sent"
            : `Published ${fmtLong(w.published)}`}
        </p>
        <p className={`${s.summary} ${w.noChange ? s.summaryNoChange : ""}`}>
          {w.summary}
        </p>
        {w.noChange && prev ? (
          <p className={s.sub} style={{ marginTop: 12 }}>
            Nothing else has changed since{" "}
            <Link
              href={readoutHref(p, { w: prev.n, r: viewer?.token })}
              scroll={false}
            >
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
              {w.founderNote.by}, {p.founder.title.toLowerCase()} of{" "}
              {p.founder.company} · {w.founderNote.source}
            </footer>
          </blockquote>
        ) : null}
      </section>

      <TeamGrid p={p} roster={roster} />

      <section className={s.section}>
        <h2 className={s.h2}>Progress</h2>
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
                  {m.unit ?? ""}
                </b>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <Deliverables p={p} week={w.n} />

      <section className={s.section}>
        <h2 className={s.h2}>Student updates</h2>
        <div className={s.students}>
          {ordered.map((st) => (
            <StudentCard
              key={st.id}
              st={st}
              sw={w.students[st.id]}
              mine={mineIds.includes(st.id)}
              detail={canSeeDetail(viewer, st.id)}
              outstanding={out(st)}
            />
          ))}
        </div>
      </section>

      {viewer?.role !== "staff" && viewer?.role !== "student" ? (
        <section className={s.section}>
          {mine.length ? (
            mine.map((st) => (
              <div key={st.id} className={s.qGroup}>
                <h2 className={s.h2}>
                  {mine.length > 1
                    ? `Questions to ask ${st.first}`
                    : "Questions to ask your student"}
                </h2>
                <ul className={s.qCard}>
                  {questionsFor(w.students[st.id], w, out(st)).map((qq) => (
                    <li key={qq}>{qq}</li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <>
              <h2 className={s.h2}>Questions to ask your student</h2>
              <ul className={s.qCard}>
                {w.questions.map((qq) => (
                  <li key={qq}>{qq}</li>
                ))}
              </ul>
            </>
          )}
        </section>
      ) : null}

      {featured ? <FeaturedCard f={featured} /> : null}

      {staff ? (
        <section className={s.section}>
          <h2 className={s.h2}>Sources</h2>
          <p className={s.sub}>
            Staff only. Every line above comes from one of these.
          </p>
          <ul className={s.sources}>
            {w.sources.map((src, i) => (
              <li key={i}>
                <span>{src.channel}</span>
                <span>{src.date}</span>
                <span>
                  {src.by}: {src.note}{" "}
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
        <span>
          Questions? Reply to the email or write to{" "}
          <a href="mailto:jake@buildventures.com">jake@buildventures.com</a>.
        </span>
      </footer>
    </main>
  );
}
