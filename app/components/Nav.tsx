"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Command, FileDown, Search } from "lucide-react";
import type { Language } from "../content";
import { homePath } from "../lib/paths";
import { rememberLanguage } from "../lib/language";
import { useIsApple } from "../lib/platform";
import { cvFiles, ui } from "../ui";
import { CommandPalette, type PaletteProps } from "./CommandPalette";

export const OPEN_PALETTE_EVENT = "palette:open";

export function Nav({ lang, anchorBase, altHref }: PaletteProps) {
  const t = ui[lang];
  const isApple = useIsApple();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  // A fresh palette (empty query, first row) each time the dialog opens.
  const [session, setSession] = useState(0);
  // Touch and mouse users should not see a focus ring on the trigger once the menu closes
  // (iOS Safari draws one when the dialog hands focus back); keyboard users keep it.
  const openedByPointer = useRef(false);

  const show = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setSession(n => n + 1);
    setOpen(true);
    dialog.showModal();
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current?.open) close();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, show);
    };
  }, [show, close]);

  // Scroll-spy: highlight the section in view and slide the indicator under its link.
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLLIElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (anchorBase) return; // case studies link back to the homepage instead
    const ids = ["projects", "experience", "writing", "about", "contact"];
    const sections = ids.map(id => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        const best = ids.find(id => (visible.get(id) ?? 0) > 0) ?? null;
        setActiveId(best);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.01] },
    );
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [anchorBase]);

  useEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;
    const link = activeId ? list.querySelector<HTMLElement>(`a[href$="#${activeId}"]`) : null;
    if (!link) {
      indicator.style.opacity = "0";
      return;
    }
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.style.opacity = "1";
  }, [activeId]);

  const links = [
    { name: t.nav.work, href: `${anchorBase}#projects` },
    { name: t.nav.experience, href: `${anchorBase}#experience` },
    { name: t.nav.writing, href: `${anchorBase}#writing` },
    { name: t.nav.about, href: `${anchorBase}#about` },
    { name: t.nav.contact, href: `${anchorBase}#contact` },
  ];
  const other: Language = lang === "fr" ? "en" : "fr";

  return (
    <>
      <a className="skip-link" href="#content">{t.skipLink}</a>
      <div className="nav-wrap">
        <header className="nav">
          <a className="brand" href={homePath(lang)} aria-label="Hamza Lazaar — home">
            <span className="brand-mark" aria-hidden="true" />
            Hamza Lazaar
          </a>
          <nav aria-label="Primary">
            <ul className="nav-links" ref={listRef}>
              <li className="nav-indicator" ref={indicatorRef} aria-hidden="true" />
              {links.map(link => (
                <li key={link.href}>
                  <a href={link.href} aria-current={activeId && link.href.endsWith(`#${activeId}`) ? "true" : undefined}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="palette-trigger"
              onPointerDown={() => (openedByPointer.current = true)}
              onClick={show}
              aria-haspopup="dialog"
              aria-keyshortcuts={isApple ? "Meta+K" : "Control+K"}
            >
              <Search size={15} aria-hidden="true" className="palette-trigger-search" />
              <span className="nav-menu-label">{t.menu}</span>
              <span className="sr-only">{t.openPalette}</span>
              <span className="kbd-group" aria-hidden="true">
                <span className="kbd">{isApple ? <Command size={11} /> : "Ctrl"}</span>
                <span className="kbd">K</span>
              </span>
            </button>
            <a
              className="lang-link"
              href={altHref}
              hrefLang={other}
              lang={other}
              onClick={() => rememberLanguage(other)}
            >
              {t.switchLanguageShort}
              <span className="sr-only"> – {t.switchLanguage}</span>
            </a>
            <a className="btn btn-primary btn-sm nav-cv" href={cvFiles.java} download title={t.navCvLabel}>
              <FileDown size={14} aria-hidden="true" />
              {t.navCv}
              <span className="sr-only"> – {t.navCvLabel}</span>
            </a>
          </div>
        </header>
      </div>
      <dialog
        ref={dialogRef}
        className="palette-dialog"
        aria-label={t.palette.title}
        onClose={() => {
          setOpen(false);
          if (openedByPointer.current && document.activeElement instanceof HTMLElement) document.activeElement.blur();
          openedByPointer.current = false;
        }}
        onClick={event => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {open && (
          <CommandPalette
            key={session}
            lang={lang}
            anchorBase={anchorBase}
            altHref={altHref}
            variant="dialog"
            onDone={close}
            autoFocus
          />
        )}
      </dialog>
    </>
  );
}
