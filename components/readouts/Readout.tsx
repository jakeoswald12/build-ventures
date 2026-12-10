import { ArrowUpRight, Play } from "lucide-react";
import type {
  Deliverable,
  Featured,
  Meeting,
  Person,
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
  getSchool,
  publishedWeeks,
  readoutHref,
} from "@/lib/readouts/registry";
import {
  Beacon,
  FeaturedCarousel,
  LiveScreen,
  ReadoutHeader,
  RevealObserver,
  SnapScroller,
} from "./client";
import s from "./readouts.module.css";

/** The readout header. `right` is kept for older callers and no longer shown. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function TopBar({ right }: { right?: React.ReactNode }) {
  return <ReadoutHeader />;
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

/** Header titles for each section after the first, in page order. */
const SECTION_TITLES = [
  "Updates",
  "Meetings",
  "Deliverables",
  "Other Projects",
];

/** One or two questions a parent or teacher could ask this student about this week. */
function studentQuestions(
  sw: StudentWeek | undefined,
  w: Week,
  outstanding: string[],
  detail: boolean,
): string[] {
  if (!sw || sw.status === "left") return [];
  // A concern stays private to the people who can see it, so others get neutral questions.
  const hidden = !detail && sw.status === "flag";
  if (!hidden && (sw.questions?.length || sw.status === "flag"))
    return questionsFor(sw, w, outstanding).slice(0, 2);
  if (outstanding[0])
    return [`Where are you on “${outstanding[0].replace(/\.$/, "")}”?`];
  return [w.questions[2] ?? w.questions[0]].filter(Boolean);
}

/** Founder, advisor, team leader and team members, in a grid with no lonely last row. */
/** A student's school, linked to its website when we have one. */
function SchoolLink({ st }: { st: Student }) {
  const school = getSchool(st.schoolId);
  if (!school) return null;
  // "Jupiter Christian School, FL", with the state taken from the school's city.
  const state = school.city.split(",")[1]?.trim();
  const label = state ? `${school.name}, ${state}` : school.name;
  return school.url ? (
    <a href={school.url} target="_blank" rel="noreferrer">
      {label}
    </a>
  ) : (
    <>{label}</>
  );
}

/** A small round photo with a LinkedIn badge, name and role: the founder and advisor in the hero. */
function PersonChip({ m }: { m: Person }) {
  return (
    <div className={s.member}>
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
  team = [],
}: {
  product: Product;
  team?: TeamMember[];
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
          {team.length ? (
            <div className={s.heroPeople}>
              {team.map((m) => (
                <PersonChip key={m.name} m={m} />
              ))}
            </div>
          ) : null}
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

/** The latest percent-complete estimate on or before this week. */
function pctFor(d: Deliverable, week: number): number | undefined {
  if (!d.progress) return undefined;
  const weeks = Object.keys(d.progress)
    .map(Number)
    .filter((n) => n <= week)
    .sort((a, b) => b - a);
  return weeks.length ? d.progress[weeks[0]] : undefined;
}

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
                {st === "progress" && pctFor(d, week) !== undefined
                  ? `${pctFor(d, week)}% complete`
                  : D_LABEL[st]}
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

type StudentRow = {
  st: Student;
  sw: StudentWeek;
  mine: boolean;
  detail: boolean;
  outstanding: string[];
  questions: string[];
};

/** Who each student is sits to the left; their week sits in one shared table to the right. */
/** Days between a "Nov 23" style date and the week's last day (YYYY-MM-DD). */
function daysSince(lastSeen: string | undefined, weekEnd: string): number {
  if (!lastSeen) return Infinity;
  const end = new Date(`${weekEnd}T12:00:00`);
  let seen = new Date(`${lastSeen}, ${end.getFullYear()} 12:00:00`);
  if (Number.isNaN(seen.getTime())) return 0;
  if (seen > end)
    seen = new Date(`${lastSeen}, ${end.getFullYear() - 1} 12:00:00`);
  return Math.round((end.getTime() - seen.getTime()) / 86400000);
}

/** A student not seen for more than this many days is marked Disengaged. */
const DISENGAGED_AFTER_DAYS = 7;

function StudentTable({
  rows,
  showQuestions,
  weekEnd,
}: {
  rows: StudentRow[];
  showQuestions: boolean;
  weekEnd: string;
}) {
  const heads = [
    "Completed This Week",
    "Outstanding",
    ...(showQuestions ? ["Questions to Ask"] : []),
  ];
  const list = (items: string[]) => (
    <ul>
      {(items.length ? items : ["None"]).map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
  return (
    <div className={s.sTable} style={{ ["--n" as string]: heads.length }}>
      <div className={`${s.sRow} ${s.sRowHead}`}>
        <div className={s.sCells}>
          {["Student", ...heads].map((h) => (
            <span key={h} className={s.sCell}>
              {h}
            </span>
          ))}
        </div>
      </div>
      {rows.map(({ st, sw, mine, outstanding, questions }) => {
        const left = sw.status === "left";
        const away =
          !left && daysSince(sw.lastUpdate, weekEnd) > DISENGAGED_AFTER_DAYS;
        return (
          <div
            key={st.id}
            id={`student-${st.id}`}
            className={[
              s.sRow,
              mine ? s.sRowMine : "",
              left ? s.sRowLeft : "",
              away ? s.sRowAway : "",
              !left && !away && sw.lastUpdate ? s.sRowStar : "",
            ].join(" ")}
          >
            <div className={s.sCells}>
              <div className={`${s.sCell} ${s.sInfo}`}>
                <span className={s.sPhotoWrap}>
                  <span className={s.sPhoto}>
                    {st.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={st.photo} alt={st.name} loading="lazy" />
                    ) : (
                      st.name
                        .split(" ")
                        .map((x) => x[0])
                        .slice(0, 2)
                        .join("")
                    )}
                  </span>
                  {st.linkedin ? (
                    <a
                      className={s.sIn}
                      href={st.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${st.name} on LinkedIn`}
                    >
                      in
                    </a>
                  ) : null}
                </span>
                <div className={s.sInfoText}>
                  <b>{st.name}</b>
                  <span>
                    {st.role === "Team leader" ? "Team Leader" : "Team Member"}
                  </span>
                  <span className={s.sSchool}>
                    <SchoolLink st={st} />
                  </span>
                  {!left ? (
                    <span
                      className={`${s.chip} ${s.sChip} ${away ? s.chipAway : sw.lastUpdate ? s.chipStandout : s.chipSeen}`}
                    >
                      {sw.lastUpdate
                        ? `Last seen ${sw.lastUpdate}`
                        : "No updates yet"}
                    </span>
                  ) : null}
                </div>
              </div>
              {left ? (
                <div className={`${s.sCell} ${s.sCellWide}`}>{st.leftNote}</div>
              ) : (
                <>
                  <div className={s.sCell} data-label={heads[0]}>
                    {list(sw.did)}
                  </div>
                  <div className={s.sCell} data-label={heads[1]}>
                    {list(outstanding)}
                  </div>
                  {showQuestions ? (
                    <div className={s.sCell} data-label={heads[2]}>
                      {list(questions)}
                    </div>
                  ) : null}
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** "Tue, Dec 8" from YYYY-MM-DD. */
function meetingDay(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** This week's internal and external calls, side by side, with who came and who didn't. */
function Meetings({
  p,
  w,
  roster,
}: {
  p: Project;
  w: Week;
  roster: Student[];
}) {
  const advisors = p.team
    .filter((m) => m.role === "Advisor")
    .map((m) => m.name);
  const founders = p.team
    .filter((m) => m.role === "Founder")
    .map((m) => m.name);
  const students = roster
    .filter(
      (st) => st.joinedWeek <= w.n && !(st.leftWeek && st.leftWeek <= w.n),
    )
    .map((st) => st.name);
  const kinds: Meeting["kind"][] = ["internal", "external"];
  const names = (items: string[] | undefined, fallback: string) => (
    <ul>
      {(items?.length ? items : [fallback]).map((x) => (
        <li key={x} className={items?.length ? "" : s.mNone}>
          {x}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={s.meetings}>
      {kinds.map((kind) => {
        const m = w.meetings?.find((x) => x.kind === kind);
        // Advisors and students are on every call; the founder only joins the external one.
        const expected = [
          ...(kind === "external" ? founders : []),
          ...advisors,
          ...students,
        ];
        const absent =
          m?.absent ??
          (m?.attended
            ? expected.filter((n) => !m.attended!.includes(n))
            : undefined);
        const label = kind === "internal" ? "Internal" : "External";
        return (
          <article key={kind} className={s.meeting}>
            <div className={s.mVideo}>
              {m?.video ? (
                <video
                  src={m.video}
                  poster={m.poster}
                  controls
                  preload="none"
                  playsInline
                />
              ) : (
                <div className={s.mEmpty}>
                  <Play size={22} aria-hidden />
                  <span>
                    {m
                      ? "Recording not connected yet"
                      : "No call on file this week"}
                  </span>
                </div>
              )}
            </div>
            <h3 className={s.mTitle}>
              {label}
              {m?.sample ? <em className={s.mSample}>Sample</em> : null}
              {m ? (
                <span>
                  {meetingDay(m.date)}
                  {m.time ? `, ${m.time}` : ""}
                  {m.minutes ? ` · ${m.minutes} min` : ""}
                </span>
              ) : null}
            </h3>
            {m?.summary ? <p className={s.mSummary}>{m.summary}</p> : null}
            {m ? (
              <div className={s.mCols}>
                <div>
                  <h4>In attendance</h4>
                  {names(m.attended, "Not tracked yet")}
                </div>
                <div>
                  <h4>Absent</h4>
                  {names(absent, m.attended ? "None" : "Not tracked yet")}
                </div>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}

function Lists({ w }: { w: Week }) {
  const blocks: [string, string, string[]][] = [
    ["win", "Wins", [...w.done, ...w.wins]],
    ["risk", "Concerns", [...w.problems, ...w.concerns]],
    ["next", "Next", w.next],
  ];
  const shown = blocks.filter(([, , items]) => items.length);
  if (!shown.length) return null;
  return (
    <div className={s.lists}>
      {shown.map(([tone, title, items]) => (
        <div key={title} className={`${s.list} ${s[tone]}`}>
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

function FeaturedSlide({ f }: { f: Featured }) {
  return (
    <div className={s.other}>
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
          <p className={s.otherOne}>{f.about}</p>
          <Buttons links={f.links} />
          {/* Always rendered, even when empty, so every slide keeps the same layout. */}
          <div className={s.heroPeople}>
            {(f.people ?? []).map((m) => (
              <PersonChip key={m.name} m={m} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedProjects({ items }: { items: Featured[] }) {
  if (!items.length) return null;
  return (
    <section className={s.section}>
      <FeaturedCarousel>
        {items.map((f) => (
          <FeaturedSlide key={f.slug} f={f} />
        ))}
      </FeaturedCarousel>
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
  // This week's pick first, then the rest of the term's featured projects.
  const featured = [
    ...(w.featured && FEATURED[w.featured] ? [FEATURED[w.featured]] : []),
    ...Object.values(FEATURED).filter((f) => f.slug !== w.featured),
  ].filter((f) => f.slug !== p.slug);
  const ownFlag =
    viewer?.role === "student"
      ? mine.map((st) => w.students[st.id]).find((x) => x?.flag)
      : undefined;
  const out = (st: Student) => outstandingFor(p, st, w.students[st.id], w.n);

  return (
    <main className={`${s.page} ${s.snapPage}`}>
      <Beacon
        token={viewer?.token}
        project={`${p.term}/${p.slug}`}
        week={w.n}
        view={viewer?.role ?? "public"}
      />
      <RevealObserver />
      <SnapScroller />
      <ReadoutHeader
        name={p.name}
        titles={SECTION_TITLES}
        week={{
          current: w.n,
          total: p.termWeeks,
          options: [...weeks].reverse().map((x) => ({
            n: x.n,
            href: readoutHref(p, { w: x.n, r: viewer?.token }),
            draft: x.status === "draft",
          })),
          dates: `${fmtDay(w.start)} – ${fmtDay(w.end)}${w.status === "draft" ? " · Draft" : ""}`,
        }}
      />

      <section className={s.snap} data-snap id="overview">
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
      </section>

      <section className={s.snap} data-snap id="updates">
        <section className={s.section}>
          <StudentTable
            weekEnd={w.end}
            rows={ordered.map((st) => ({
              st,
              sw: w.students[st.id],
              mine: mineIds.includes(st.id),
              detail: canSeeDetail(viewer, st.id),
              outstanding: out(st),
              questions:
                viewer?.role === "student"
                  ? []
                  : studentQuestions(
                      w.students[st.id],
                      w,
                      out(st),
                      canSeeDetail(viewer, st.id),
                    ),
            }))}
            showQuestions={viewer?.role !== "student"}
          />
        </section>
      </section>

      <section className={s.snap} data-snap id="meetings">
        <section className={s.section}>
          <Meetings p={p} w={w} roster={roster} />
        </section>
      </section>

      <section className={s.snap} data-snap id="deliverables">
        <Deliverables p={p} week={w.n} />
      </section>

      <section className={s.snap} data-snap id="featured">
        <FeaturedProjects items={featured} />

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
            Questions? Contact Jake Oswald at{" "}
            <a href="mailto:jake@build.ventures">jake@build.ventures</a>.
          </span>
        </footer>
      </section>
    </main>
  );
}
