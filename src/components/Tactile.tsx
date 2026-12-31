"use client";

import { useEffect } from "react";

const TILT = ".pcard, .portrait, .gallery figure";
const PRESS = ".btn, .dock-tile, .filter, .notif, .routes a, .pcard, summary";
const MAX_DEG = 5;

/**
 * Weight for things you can touch. With a mouse, cards lean towards the
 * pointer and catch the light. On phones that support it, a press gives a
 * short tick. One set of listeners for the whole site; the look is in CSS.
 */
export default function Tactile() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let held: HTMLElement | null = null;
    const drop = () => {
      held?.style.removeProperty("--rx");
      held?.style.removeProperty("--ry");
      held = null;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element).closest?.<HTMLElement>(TILT) ?? null;
      if (el !== held) drop();
      if (!el) return;
      held = el;
      const r = el.getBoundingClientRect();
      const x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
      const y = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
      el.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_DEG}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_DEG}deg`);
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
    };
    // On click, not pointerdown, so scrolling with a thumb stays silent.
    const press = (e: MouseEvent) => {
      if ((e as PointerEvent).pointerType === "touch" && (e.target as Element).closest(PRESS)) navigator.vibrate?.(8);
    };
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", drop);
    addEventListener("click", press);
    return () => {
      drop();
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", drop);
      removeEventListener("click", press);
    };
  }, []);
  return null;
}
