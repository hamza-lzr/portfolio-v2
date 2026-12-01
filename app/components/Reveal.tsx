"use client";

import { useEffect } from "react";

/** Fades [data-reveal] blocks in as they enter the viewport (without JS, everything is simply visible), and feeds the card spotlight. */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) return;

    // Anything already on screen (or above it, after a hash jump) shows immediately.
    for (const el of targets) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
    }
    root.classList.add("js-reveal");

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    targets.forEach(el => !el.classList.contains("is-visible") && observer.observe(el));

    // Count-up: numeric stats roll up from zero the first time they scroll into view.
    // The server-rendered text is the final value, so without JS (or with reduced motion) nothing changes.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const counters = reduce ? [] : Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const countUp = (el: HTMLElement) => {
      const match = (el.textContent ?? "").trim().match(/^(\D*)(\d+)(.*)$/);
      if (!match) return;
      const [, prefix, digits, suffix] = match;
      const target = Number(digits);
      const start = performance.now();
      const duration = 1100;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const countObserver = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          countObserver.unobserve(entry.target);
          countUp(entry.target as HTMLElement);
        }
      },
      { threshold: 0.6 },
    );
    counters.forEach(el => countObserver.observe(el));

    // Motion budget: .seen (permanent) lets a card's beam make its single orbit;
    // .in-view (toggled) runs diagram effects only while they are on screen.
    const motionTargets = Array.from(document.querySelectorAll<HTMLElement>(".project, .writing-card, .study-visual"));
    const motionObserver = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
          if (entry.isIntersecting) entry.target.classList.add("seen");
        }
      },
      { threshold: 0.35 },
    );
    motionTargets.forEach(el => motionObserver.observe(el));

    // Cursor spotlight: cards read the pointer position from --mx / --my.
    const onPointer = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>(".card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onPointer, { passive: true });

    // A hash jump should never land on invisible content.
    const onHash = () => targets.forEach(el => el.classList.add("is-visible"));
    window.addEventListener("hashchange", onHash);
    return () => {
      observer.disconnect();
      countObserver.disconnect();
      motionObserver.disconnect();
      document.removeEventListener("pointermove", onPointer);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  return null;
}
