"use client";

import { Children, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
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
export function WeekPicker({
  current,
  total,
  options,
}: {
  current: number;
  total: number;
  options: { n: number; href: string; draft?: boolean }[];
}) {
  const router = useRouter();
  return (
    <label className={s.picker}>
      <span className={s.pickerText}>
        Week {current} of {total}
        <ChevronDown size={22} strokeWidth={2.4} />
      </span>
      <select
        aria-label="Choose a week"
        value={current}
        onChange={(e) => {
          const o = options.find((x) => x.n === Number(e.target.value));
          if (o) router.push(o.href, { scroll: false });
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
