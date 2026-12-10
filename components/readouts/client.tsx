"use client";

import { Children, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteMenu } from "@/components/site/SiteMenu";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
} from "lucide-react";
import { track } from "@vercel/analytics";
import s from "./readouts.module.css";

/** Records that a recipient opened a readout, and how long they stayed. */
export function Beacon({
  token,
  project,
  week,
  view,
}: {
  token?: string;
  project: string;
  week: number;
  view: string;
}) {
  useEffect(() => {
    const t0 = Date.now();
    const body = (event: string, extra: Record<string, unknown> = {}) =>
      JSON.stringify({
        event,
        token: token ?? null,
        project,
        week,
        view,
        at: new Date().toISOString(),
        ...extra,
      });
    const send = (data: string) => {
      try {
        if (navigator.sendBeacon)
          navigator.sendBeacon(
            "/api/readouts/open",
            new Blob([data], { type: "application/json" }),
          );
        else
          fetch("/api/readouts/open", {
            method: "POST",
            body: data,
            keepalive: true,
            headers: { "content-type": "application/json" },
          });
      } catch {}
    };
    send(body("open"));
    try {
      track("readout_open", {
        project,
        week,
        view,
        recipient: token ?? "none",
      });
    } catch {}
    let sent = false;
    const leave = () => {
      if (sent || document.visibilityState !== "hidden") return;
      sent = true;
      send(body("leave", { seconds: Math.round((Date.now() - t0) / 1000) }));
    };
    document.addEventListener("visibilitychange", leave);
    return () => document.removeEventListener("visibilitychange", leave);
  }, [token, project, week, view]);
  return null;
}

/** A screenshot in a device frame that becomes the live site once it scrolls into view. */
export function LiveScreen({
  src,
  shot,
  full,
  alt,
  width,
}: {
  src?: string;
  shot?: string;
  full?: string;
  alt: string;
  width: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [boxH, setBoxH] = useState(0);
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setScale(el.clientWidth / width);
      setBoxH(el.clientHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  useEffect(() => {
    const el = box.current;
    if (!el || !src) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLive(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  const h = boxH / (scale || 1);
  if (!src && full) {
    return (
      <div className={s.scrollShot}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={full} alt={alt} />
      </div>
    );
  }
  return (
    <div ref={box} style={{ position: "absolute", inset: 0 }}>
      {shot ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className={s.shot}
          src={shot}
          alt={alt}
          style={{ opacity: loaded ? 0 : 1, transition: "opacity .4s" }}
        />
      ) : null}
      {live && src && scale > 0 ? (
        <iframe
          className={s.live}
          src={src}
          title={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{
            width,
            height: h,
            transform: `scale(${scale})`,
            opacity: loaded ? 1 : 0,
            transition: "opacity .4s",
          }}
          sandbox="allow-scripts allow-same-origin allow-popups"
        />
      ) : null}
    </div>
  );
}

/** "Week 12 of 14" as a dropdown that jumps to another week. */
/** The section in view right now, so a week switch can land on the same one. */
const sectionInView = () => {
  const els = [...document.querySelectorAll<HTMLElement>("[data-snap]")];
  const mid = window.innerHeight / 2;
  return els.find((el) => {
    const r = el.getBoundingClientRect();
    return r.top <= mid && r.bottom > mid;
  })?.id;
};

export function WeekPicker({
  current,
  total,
  options,
  compact,
  dates,
}: {
  current: number;
  total: number;
  options: { n: number; href: string; draft?: boolean }[];
  compact?: boolean;
  /** Shown under the week in the compact header version. */
  dates?: string;
}) {
  const router = useRouter();
  // After a week switch, put the reader back on the section they were reading.
  useEffect(() => {
    let id: string | null = null;
    try {
      id = sessionStorage.getItem("readout-section");
      sessionStorage.removeItem("readout-section");
    } catch {}
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
  }, [current]);
  return (
    <label className={`${s.picker} ${compact ? s.pickerCompact : ""}`}>
      <span className={s.pickerText}>
        {dates ? (
          <span className={s.pickerStack}>
            <span>
              Week {current} of {total}
            </span>
            <span className={s.topDates}>{dates}</span>
          </span>
        ) : (
          <>
            Week {current} of {total}
          </>
        )}
        <ChevronDown size={compact ? 16 : 22} strokeWidth={2.4} />
      </span>
      <select
        aria-label="Choose a week"
        value={current}
        onChange={(e) => {
          const o = options.find((x) => x.n === Number(e.target.value));
          if (!o) return;
          try {
            const id = sectionInView();
            if (id) sessionStorage.setItem("readout-section", id);
          } catch {}
          router.push(o.href, { scroll: false });
        }}
      >
        {options.map((o) => (
          <option key={o.n} value={o.n}>
            Week {o.n} of {total}
            {o.draft ? " (draft)" : ""}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Light / dark switch. The choice is remembered in this browser. */
export function ThemeToggle() {
  const flip = () => {
    const dark = document.documentElement.classList.toggle("readout-dark");
    try {
      localStorage.setItem("readout-theme", dark ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      type="button"
      className={s.themeToggle}
      onClick={flip}
      aria-label="Switch between light and dark mode"
    >
      <span className={s.toDark}>
        <Moon size={17} />
      </span>
      <span className={s.toLight}>
        <Sun size={17} />
      </span>
    </button>
  );
}

/** Light/dark switch inside the hamburger sheet; shown on phones only. */
export function ThemeMenuItem() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("readout-dark"));
  }, []);
  const flip = () => {
    const d = document.documentElement.classList.toggle("readout-dark");
    try {
      localStorage.setItem("readout-theme", d ? "dark" : "light");
    } catch {}
    setDark(d);
  };
  return (
    <button type="button" className={s.themeMenu} onClick={flip}>
      {dark ? <Sun size={14} /> : <Moon size={14} />}
      {dark ? "Light mode" : "Dark mode"}
    </button>
  );
}

/** Reveals each section's pieces as they scroll into view, with a short stagger. */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const groups = [
      s.heroGrid,
      s.lists,
      s.teamGrid,
      s.stops,
      s.deliverables,
      s.students,
      s.qCard,
      s.otherGrid,
      s.otherText,
      s.featureText,
    ];
    const singles = [
      s.h2,
      s.picker,
      s.weekDates,
      s.teamCard,
      s.track,
      s.other,
      s.sources,
    ];
    const els: HTMLElement[] = [];
    singles.forEach((c) =>
      document
        .querySelectorAll<HTMLElement>(`.${c}`)
        .forEach((el) => els.push(el)),
    );
    groups.forEach((c) =>
      document.querySelectorAll<HTMLElement>(`.${c}`).forEach((g) =>
        Array.from(g.children).forEach((el, i) => {
          (el as HTMLElement).style.setProperty("--i", String(Math.min(i, 8)));
          els.push(el as HTMLElement);
        }),
      ),
    );
    els.forEach((el) => {
      // Anything already on screen animates in right away; the rest waits for its turn.
      el.dataset.reveal = "";
    });
    root.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add(s.isIn);
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    requestAnimationFrame(() => els.forEach((el) => io.observe(el)));
    return () => io.disconnect();
  }, []);
  return null;
}

/** Featured projects: one at a time, arrows on either side, advances every 4.5 seconds. */
export function FeaturedCarousel({
  children,
  interval = 4500,
}: {
  children: React.ReactNode;
  interval?: number;
}) {
  const slides = Children.toArray(children);
  const n = slides.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (n < 2 || paused) return;
    const t = window.setTimeout(() => setI((x) => (x + 1) % n), interval);
    return () => window.clearTimeout(t);
  }, [i, n, paused, interval]);
  const go = (d: number) => setI((x) => (x + d + n) % n);
  return (
    <div
      className={s.carousel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {n > 1 ? (
        <button
          type="button"
          className={`${s.carouselArrow} ${s.carouselPrev}`}
          onClick={() => go(-1)}
          aria-label="Previous project"
        >
          <ChevronLeft size={22} />
        </button>
      ) : null}
      <div className={s.carouselTrack}>
        {slides.map((slide, k) => (
          <div
            key={k}
            className={`${s.carouselSlide} ${k === i ? s.carouselOn : ""}`}
            aria-hidden={k !== i}
          >
            {slide}
          </div>
        ))}
      </div>
      {n > 1 ? (
        <button
          type="button"
          className={`${s.carouselArrow} ${s.carouselNext}`}
          onClick={() => go(1)}
          aria-label="Next project"
        >
          <ChevronRight size={22} />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Full-width header. BUILD sits far left; the theme toggle and the site menu sit far right.
 * On a page with sections, the BUILD mark lifts out as you leave the first section and the
 * current section's title lifts in, and the reverse on the way back up.
 */
export function ReadoutHeader({
  titles = [],
  week,
  name,
}: {
  titles?: string[];
  /** Shown in place of BUILD on the first section: the project's name. */
  name?: string;
  week?: {
    current: number;
    total: number;
    options: { n: number; href: string; draft?: boolean }[];
    dates: string;
  };
}) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!titles.length) return;
    const els = [...document.querySelectorAll<HTMLElement>("[data-snap]")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setActive(els.indexOf(e.target as HTMLElement));
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [titles.length]);
  const pos = (i: number) =>
    i < active ? s.hUp : i > active ? s.hDown : s.hOn;
  const names = [name ?? "Top", ...titles];
  const goTo = (i: number) => {
    const el = document.querySelectorAll<HTMLElement>("[data-snap]")[i];
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: "smooth" });
  };
  return (
    <>
      {titles.length ? (
        <nav className={s.rail} aria-label="Sections">
          {names.map((t, i) => (
            <button
              key={t}
              type="button"
              className={`${s.railTick} ${i === active ? s.railOn : ""}`}
              onClick={() => goTo(i)}
              aria-label={t}
              aria-current={i === active ? "true" : undefined}
            >
              <span />
            </button>
          ))}
        </nav>
      ) : null}
      <header className={s.top}>
        <div className={s.hStack}>
          {name ? (
            <span
              className={`${s.hTitle} ${s.hItem} ${pos(0)}`}
              aria-hidden={active !== 0}
            >
              {name}
            </span>
          ) : (
            <Link
              href="/"
              className={`${s.mark} ${s.hItem} ${pos(0)}`}
              aria-label="BUILD Ventures"
              tabIndex={active === 0 ? 0 : -1}
            >
              BUILD
            </Link>
          )}
          {titles.map((t, i) => (
            <span
              key={t}
              className={`${s.hTitle} ${s.hItem} ${pos(i + 1)}`}
              aria-hidden={active !== i + 1}
            >
              {t}
            </span>
          ))}
        </div>
        <div className={s.topRight}>
          {week ? (
            <div className={s.topWeek}>
              <WeekPicker
                compact
                current={week.current}
                total={week.total}
                options={week.options}
                dates={week.dates}
              />
            </div>
          ) : null}
          <span className={s.themeDesk}>
            <ThemeToggle />
          </span>
          <SiteMenu className={s.topBurger} extra={<ThemeMenuItem />} />
        </div>
      </header>
    </>
  );
}

/**
 * Snaps between the page's sections. Short sections jump to the next one on any scroll;
 * a section taller than the screen scrolls freely and moves on once its end is in view.
 * Done in script because CSS snapping can trap the reader at the end of a tall section.
 */
/**
 * Waterside-style scrolling. The browser does the snapping itself (CSS scroll-snap in the
 * stylesheet), so momentum glides and lands softly instead of being corrected after you stop.
 * This adds what CSS can't: section-by-section keyboard paging, and a gentle reveal as each
 * section comes into view.
 */
export function SnapScroller({ header = 64 }: { header?: number }) {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const secs = [...document.querySelectorAll<HTMLElement>("[data-snap]")];
    root.classList.add("readout-js");
    secs[0]?.setAttribute("data-in", "");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) e.target.setAttribute("data-in", "");
        }),
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    secs.forEach((el) => io.observe(el));

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (/input|textarea|select/i.test(t.tagName) || t.isContentEditable)
      )
        return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      const dir =
        k === "ArrowDown" ||
        k === "PageDown" ||
        (k === " " && !e.shiftKey) ||
        k === "j"
          ? 1
          : k === "ArrowUp" ||
              k === "PageUp" ||
              (k === " " && e.shiftKey) ||
              k === "k"
            ? -1
            : 0;
      if (!dir) return;
      e.preventDefault();
      const y = window.scrollY + header + 8;
      let idx = 0;
      secs.forEach((el, i) => {
        if (el.getBoundingClientRect().top + window.scrollY <= y) idx = i;
      });
      const n = Math.min(secs.length - 1, Math.max(0, idx + dir));
      secs[n].scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
      root.classList.remove("readout-js");
    };
  }, [header]);
  return null;
}
