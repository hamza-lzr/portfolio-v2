"use client";

import { useEffect } from "react";

/** Fades [data-reveal] blocks in as they enter the viewport. Without JS, everything is simply visible. */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window) || targets.length === 0) return;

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

    // A hash jump should never land on invisible content.
    const onHash = () => targets.forEach(el => el.classList.add("is-visible"));
    window.addEventListener("hashchange", onHash);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  return null;
}
