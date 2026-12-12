import Link from "next/link";
import { Page } from "@/components/bv/Page";
import { PageHero, Section } from "@/components/bv/Section";
import bv from "@/components/bv/bv.module.css";
import { BqLegal } from "@/bq/components/swiss/SiteFooter";
import s from "./landing.module.css";

/*
 * The Builder's Quotient page (/bq) as full-screen panels: the landing
 * with the CTAs and lists stacked under their subtitles, left aligned, and the
 * sample profile lifted beside the title so each section fits one screen.
 */

const ASSESS_HREF = "/bq/assess/overview";

const STEPS = [
  ["Watch", "Observe real entrepreneurs navigating critical business moments through AI-narrated vignettes."],
  ["Think", "Analyze the situation and decide what you would do in the entrepreneur's position."],
  ["Respond", "Share your reasoning on camera. The AI captures not just what you say, but how you think."],
  ["Discover", "Receive a detailed profile of your entrepreneurial thinking across intelligence and personality domains."],
] as const;

const GETS = [
  ["How you hold up", "Your problem-solving when the pressure is on."],
  ["What you see", "Your eye for opportunity when resources are thin."],
  ["Who to study", "A real entrepreneur who thinks like you."],
] as const;

// The public sample profile at /bq/results/test-jordan-maker, summarised.
const SAMPLE = {
  tagline: "Digs deep, tests everything, finds real gold",
  matches: [
    ["Thinks like", "Dylan Patel", "SemiAnalysis"],
    ["Communicates like", "Andy Dunn", "Bonobos"],
  ],
  strengths: ["Risk assessment", "Action planning"],
  growth: ["Decision architecture", "Constraint analysis"],
} as const;

const FAQS = [
  ["How long does it take?", "About 20 minutes — the vignettes and your recorded responses."],
  ["Can I retake it?", "As many times as you like. Every attempt gets its own permanent results link. There's a two-hour wait between attempts."],
  ["Do I need to prepare?", "No."],
  ["How is it scored?", "By AI trained on data from {count} real entrepreneurs."],
  ["What happens to my video?", "It's processed securely, used solely for your profile, and never shared with third parties."],
  ["What devices work?", "A laptop or desktop, in Chrome, Firefox or Safari."],
] as const;

const pad = (n: number) => String(n).padStart(2, "0");
const d = (i: number) => ({ "--d": i }) as React.CSSProperties;

function BqLanding({ founderCount }: { founderCount: number }) {
  const count = founderCount.toLocaleString("en-US");
  return (
    <>
    <Page>
      <div className={s.fold}>
        <PageHero
          title={
            <>
              Builder&apos;s <em>Quotient</em>
            </>
          }
          lede="A psychometric assessment that maps your practical intelligence, creative reasoning, and entrepreneurial topology."
        >
          <div className={s.heroRow2}>
            <div className={`${bv.linkStack} ${s.ctas}`}>
              <Link className={bv.bigLink} href={ASSESS_HREF}>
                Begin Assessment <span aria-hidden="true">→</span>
              </Link>
              <Link className={bv.bigLink} href="/bq/data">
                Explore the data <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </PageHero>

        <section className={`${bv.stats} ${bv.statsSignal} ${s.stats3} keep-dark`} aria-label="The data">
          {[
            [count, "Entrepreneurs studied"],
            ["350,000+", "Videos evaluated"],
            ["5,000+", "Real decisions extracted"],
          ].map(([num, what], i) => (
            <div key={what} data-reveal style={d(i)}>
              <b>{num}</b>
              <span>{what}</span>
            </div>
          ))}
        </section>
      </div>

      <Section id="about" n="01" label="About" title={<>A new kind <em>of exam.</em></>}>
        <div className={s.stack}>
          <p className={`${bv.callout} ${s.wideCallout}`} data-reveal>
            Real business moments, answered on camera, designed to tell you three things:
          </p>
          <ul className={`${s.gets} ${s.getsNarrow}`}>
            {GETS.map(([title, body], i) => (
              <li key={title} data-reveal style={d(i)}>
                <b>{title}</b>
                <span>{body}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="data" n="02" label="The data" tone="paper" title={<>{count} founders, <em>one framework.</em></>}>
        <div className={s.stack}>
          <p className={`${bv.callout} ${s.wideCallout}`} data-reveal>
            We analyzed hundreds of thousands of videos to find the highest-quality entrepreneurial decision-making moments — and distilled them into a
            rigorous scoring framework.
          </p>
          <div className={`${bv.linkStack} ${s.ctas}`}>
            <Link className={bv.bigLink} href="/bq/data" data-reveal>
              See the BQ Data <span aria-hidden="true">→</span>
            </Link>
            <Link className={bv.bigLink} href="/bq/data/directory" data-reveal>
              Browse all {count} founders <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Section>

      <Section id="how" n="03" label="How it works" title={<>Watch. Think. <em>Respond. Discover.</em></>}>
        <ol className={`${bv.timeline} ${bv.timeline4}`}>
          {STEPS.map(([title, body], i) => (
            <li key={title} data-reveal style={d(i)}>
              <span>{pad(i + 1)}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="discover" n="04" label="What you discover" tone="ink" title={<><em>Two intelligences,</em><br />measured from how you reason.</>}>
        <div className={s.two}>
          <div data-reveal>
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <path fill="currentColor" d="M0 0H64V16H0Z M0 24H40V40H0Z M0 48H24V64H0Z" />
            </svg>
            <h3>Practical intelligence</h3>
            <p>How you navigate real business situations—diagnosing problems, choosing strategies, and taking action.</p>
          </div>
          <div data-reveal style={d(1)}>
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <path
                fill="currentColor"
                d="M0 0H16V16H0Z M24 0H40V16H24Z M48 0H64V16H48Z M0 24H16V40H0Z M48 24H64V40H48Z M0 48H16V64H0Z M24 48H40V64H24Z M48 48H64V64H48Z"
              />
              <path fill="var(--signal)" d="M24 24H40V40H24Z" transform="rotate(45 32 32)" />
            </svg>
            <h3>Creative intelligence</h3>
            <p>How you generate novel solutions—observing patterns, reframing problems, and communicating ideas.</p>
          </div>
        </div>
      </Section>

      <Section id="results" n="05" label="What you get back">
        <div className={s.results}>
          <h2 className={`${bv.secTitle} ${s.resTitle}`}>
            Find out which founder
            <br />
            <em>you think like.</em>
          </h2>
          <div className={`${s.resSide} ${s.resLeft}`}>
            <p className={bv.callout} data-reveal>
              Twenty minutes of your reasoning, matched against {count} real entrepreneurs. This is what comes back.
            </p>
            <div className={bv.linkStack}>
              <Link className={bv.bigLink} href={ASSESS_HREF} data-reveal>
                Find your match <span aria-hidden="true">→</span>
              </Link>
              <Link className={bv.bigLink} href="/bq/results/test-jordan-maker" data-reveal>
                See the full sample <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <article className={`${s.sheet} ${s.sheetLifted} keep-dark`} aria-label="Sample Builder's Quotient profile" data-reveal>
            <header className={s.sheetHead}>
              <span>Builder&apos;s Quotient profile</span>
              <span className={s.sample}>Sample</span>
            </header>
            <div className={s.sheetArch}>
              <p className={s.k}>Jordan Maker · Archetype</p>
              <p className={s.archName}>The Prospector</p>
              <p className={s.archLine}>&ldquo;{SAMPLE.tagline}&rdquo;</p>
            </div>
            <div className={s.matches}>
              {SAMPLE.matches.map(([label, name, company]) => (
                <div key={label}>
                  <p className={s.k}>{label}</p>
                  <p className={s.matchName}>{name}</p>
                  <p className={s.matchCo}>{company}</p>
                </div>
              ))}
            </div>
            <div className={s.traits}>
              <div>
                <p className={s.k}>Strengths</p>
                <ul>
                  {SAMPLE.strengths.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className={s.k}>Growth areas</p>
                <ul>
                  {SAMPLE.growth.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <footer className={s.sheetFoot}>
              Plus your reasoning map, creative map, communication style and shareable cards. One of sixteen archetypes.
            </footer>
          </article>
        </div>
      </Section>

      <Section id="ready" n="06" label="Before you start" tone="paper" title={<><em>Three things</em> to have ready.</>}>
        <div className={s.before}>
          <div data-reveal>
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <rect x="0" y="8" width="28" height="24" fill="currentColor" />
              <path d="M28 16L40 10V30L28 24Z" fill="currentColor" />
            </svg>
            <h3>Camera &amp; Microphone</h3>
            <p>You&apos;ll record short video responses.</p>
          </div>
          <div data-reveal style={d(1)}>
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path fill="currentColor" fillRule="evenodd" d="M0 0H40V40H0Z M8 8V32H32V8Z" />
              <path fill="var(--signal)" d="M18 12H22V22H18Z M18 18H28V22H18Z" />
            </svg>
            <h3>~20 Minutes</h3>
            <p>Set aside uninterrupted time; you can&apos;t pause and resume.</p>
          </div>
          <div data-reveal style={d(2)}>
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <rect x="0" y="18" width="40" height="4" fill="currentColor" />
            </svg>
            <h3>Quiet Space</h3>
            <p>Background noise can affect recording quality.</p>
          </div>
        </div>
      </Section>

      <Section id="faq" n="07" label="FAQ" title={<>Questions<em>.</em></>}>
        <div className={bv.rules}>
          {FAQS.map(([q, raw], i) => (
            <details key={q} data-reveal>
              <summary>
                <span>{pad(i + 1)}</span>
                {q}
              </summary>
              <p className={s.answer}>{raw.replace("{count}", count)}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="begin" n="08" label="Your turn" tone="ink" title={<>Ready to find out <em>how you think?</em></>}>
        <div className={bv.split}>
          <p className={bv.callout} data-reveal>
            Take the Builder&apos;s Quotient assessment and discover your entrepreneurial intelligence profile.
          </p>
          <div className={bv.linkStack}>
            <Link className={bv.bigLink} href={ASSESS_HREF} data-reveal>
              Begin Assessment <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Section>
    </Page>
    <BqLegal />
    </>
  );
}

export { BqLanding };
