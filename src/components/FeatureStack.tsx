"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { project } from "@/data/projects";

// Award winners first, then the studio.
const ITEMS = ["sunny", "travelio", "fraudlens", "bluenet", "blackreef"].map((s) => project(s)!);
const N = ITEMS.length;
const AUTO_MS = 4500;
const SWIPE_PX = 70;
// The opening: first card after a beat, then one every INTRO_MS.
const INTRO_FIRST_MS = 500;
const INTRO_MS = 650;

/**
 * The hero's featured projects as an iPhone-style notification stack,
 * pinned bottom right. When the page opens they arrive one at a time, last
 * one on top. Then the front card sits there with the next two peeking out
 * underneath, and every few seconds a new one drops in from above. Swipe the front card sideways to fling it away. Tap the stack to
 * fan it out into a list, then tap a card to open its case study.
 */
export default function FeatureStack() {
  // N means nothing has arrived yet; the intro counts it down to 0.
  const [front, setFront] = useState(N);
  const [intro, setIntro] = useState(true);
  const [nudge, setNudge] = useState(false);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [fling, setFling] = useState<{ i: number; dir: 1 | -1 } | null>(null);
  const [arriving, setArriving] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; dx: number; id: number } | null>(null);
  const dragged = useRef(false);

  const advance = useCallback(
    (flingDir?: 1 | -1) => {
      if (flingDir) setFling({ i: front, dir: flingDir });
      const nxt = (front + 1) % N;
      setArriving(nxt);
      setFront(nxt);
    },
    [front],
  );

  useEffect(() => {
    if (fling === null && arriving === null) return;
    const t = setTimeout(() => {
      setFling(null);
      setArriving(null);
    }, 500);
    return () => clearTimeout(t);
  }, [fling, arriving]);

  const endIntro = useCallback(() => {
    if (!intro) return;
    setIntro(false);
    setFront(0);
  }, [intro]);

  useEffect(() => {
    if (!intro) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(
      () => {
        if (still || front === 0) {
          endIntro();
          setNudge(!still);
          return;
        }
        setArriving(front - 1);
        setFront(front - 1);
      },
      still ? 0 : front === N ? INTRO_FIRST_MS : INTRO_MS,
    );
    return () => clearTimeout(t);
  }, [intro, front, endIntro]);

  // A new notification every few seconds, unless you're looking at them.
  useEffect(() => {
    if (intro || open || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => advance(), AUTO_MS);
    return () => clearInterval(t);
  }, [intro, open, paused, advance]);

  // An open stack closes on Escape or a tap anywhere else.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onDown);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const onDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (open || intro || e.button !== 0) return;
    setNudge(false);
    drag.current = { x: e.clientX, dx: 0, id: e.pointerId };
    dragged.current = false;
  };
  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.dx = e.clientX - d.x;
    if (!dragged.current && Math.abs(d.dx) > 6) {
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.classList.add("held");
    }
    // 1:1 while held, like a notification under your thumb.
    if (dragged.current) e.currentTarget.style.translate = `${d.dx}px 0`;
  };
  const onUp = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const d = drag.current;
    drag.current = null;
    const el = e.currentTarget;
    el.classList.remove("held");
    el.style.translate = "";
    if (d && dragged.current && Math.abs(d.dx) > SWIPE_PX) advance(d.dx > 0 ? 1 : -1);
  };

  return (
    <div
      ref={root}
      className="fstack"
      data-open={open || undefined}
      data-nudge={nudge || undefined}
      style={{ ["--n" as string]: N }}
      role="group"
      aria-label="Featured projects"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={(e) => {
        // Keyboard only: reshuffling between a finger going down and up would lose the tap.
        if (e.target.matches(":focus-visible")) endIntro();
        setPaused(true);
      }}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (!open && e.key === "ArrowRight") advance();
      }}
    >
      <p className="fstack-hint" data-on={(!intro && !open) || undefined}>
        <span className="hint-touch">Swipe for the next, tap to see all {N}</span>
        <span className="hint-mouse">Click to see all {N}</span>
        <button type="button" className="hint-mouse" onClick={() => advance(1)} disabled={intro || open}>
          Next
        </button>
      </p>
      <button type="button" className="fstack-less" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} aria-hidden={!open}>
        Show less
      </button>
      {ITEMS.map((p, i) => {
        const waiting = intro && i < front;
        const depth = (i - front + N) % N;
        const shown = !waiting && (open || depth === 0);
        const cls = [
          "notif",
          waiting ? "waiting" : "",
          fling?.i === i ? (fling.dir > 0 ? "fling-r" : "fling-l") : "",
          arriving === i && !open ? "arrive" : "",
        ].join(" ");
        return (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className={cls}
            data-depth={open ? depth : Math.min(depth, 3)}
            style={{ ["--d" as string]: depth }}
            aria-hidden={!shown}
            tabIndex={shown ? 0 : -1}
            aria-label={open ? `${p.name}, open the case study` : `${p.name}. Show all ${N} featured projects`}
            draggable={false}
            onPointerDown={depth === 0 ? onDown : undefined}
            onPointerMove={depth === 0 ? onMove : undefined}
            onPointerUp={depth === 0 ? onUp : undefined}
            onPointerCancel={depth === 0 ? onUp : undefined}
            onClick={(e) => {
              if (open) return; // fanned out: a tap opens the case study
              e.preventDefault();
              if (dragged.current) {
                dragged.current = false;
                return;
              }
              endIntro();
              setNudge(false);
              setOpen(true);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.icon ?? p.image.replace(/\.jpg$/, "-800.webp")} alt="" className="notif-icon" draggable={false} />
            <span className="notif-text">
              <span className="notif-top">
                <span className="notif-title">{p.name}</span>
                <span className="notif-when">{p.year}</span>
              </span>
              <span className="notif-body">{p.award ?? p.kind}</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
