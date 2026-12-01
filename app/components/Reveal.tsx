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
      document.removeEventListener("pointermove", onPointer);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  return null;
}
