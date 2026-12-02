"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search, X } from "lucide-react";
import type { Language } from "../content";
import { buildPaletteItems, filterItems, groupOrder, type PaletteItem } from "../lib/palette-items";
import { rememberLanguage } from "../lib/language";
import { ui } from "../ui";
import { BrandMark } from "./BrandMark";

export interface PaletteProps {
  lang: Language;
  /** "" on the homepage, or the homepage path when the palette lives on a case study. */
  anchorBase: string;
  /** The same page in the other language. */
  altHref: string;
}

const EMAIL = "lazaarhamza@gmail.com";

/** Follow an item the way a link would, so downloads and new tabs behave natively. */
function follow(item: PaletteItem, router: ReturnType<typeof useRouter>) {
  if (!item.href) return;
  if (item.setsLang) rememberLanguage(item.setsLang);
  const isAppRoute = item.href.startsWith("/") && !item.download && !item.href.startsWith("/demos");
  if (isAppRoute) {
    router.push(item.href);
    return;
  }
  const link = document.createElement("a");
  link.href = item.href;
  if (item.external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  if (item.download) link.download = "";
  if (item.hrefLang) link.hreflang = item.hrefLang;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function CommandPalette({
  lang,
  anchorBase,
  altHref,
  variant,
  onDone,
  autoFocus = false,
  demo = false,
}: PaletteProps & { variant: "inline" | "dialog"; onDone?: () => void; autoFocus?: boolean; demo?: boolean }) {
  const t = ui[lang].palette;
  const router = useRouter();
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const items = useMemo(() => buildPaletteItems(lang, { anchorBase, altHref }), [lang, anchorBase, altHref]);
  const visible = useMemo(() => {
    const matches = filterItems(items, query);
    return groupOrder.flatMap(group => matches.filter(item => item.group === group));
  }, [items, query]);
  const activeIndex = Math.min(active, Math.max(visible.length - 1, 0));
  const activeItem = visible[activeIndex];
  const optionId = (item: PaletteItem) => `${baseId}-${item.id}`;

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  // One-time demo: the first time the palette scrolls into view, type a query, show the result, then clear it.
  // Any interaction with the palette cancels it.
  const rootRef = useRef<HTMLDivElement>(null);
  const demoTimers = useRef<number[]>([]);
  const demoRunning = useRef(false);
  const stopDemo = () => {
    demoTimers.current.forEach(window.clearTimeout);
    demoTimers.current = [];
    if (demoRunning.current) {
      demoRunning.current = false;
      setQuery("");
      setActive(0);
    }
  };
  useEffect(() => {
    const root = rootRef.current;
    if (!demo || !root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const word = "badge";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        demoRunning.current = true;
        const at = (delay: number, fn: () => void) => demoTimers.current.push(window.setTimeout(fn, delay));
        // Start once the page has settled, so the filtering is not mistaken for a load-time layout shift.
        let time = 2400;
        for (let i = 1; i <= word.length; i++) {
          at((time += 110), () => setQuery(word.slice(0, i)));
        }
        at((time += 1800), () => {});
        for (let i = word.length - 1; i >= 0; i--) {
          at((time += 45), () => setQuery(word.slice(0, i)));
        }
        at(time + 10, () => {
          demoRunning.current = false;
        });
      },
      { threshold: 0.7 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      demoTimers.current.forEach(window.clearTimeout);
    };
  }, [demo]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Keep the highlighted row in view inside the list without scrolling the page.
  const revealOption = (index: number) => {
    const list = listRef.current;
    const option = visible[index] && document.getElementById(optionId(visible[index]));
    if (!list || !option) return;
    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;
    if (top < list.scrollTop + 36) list.scrollTop = Math.max(0, top - 36);
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 8;
  };

  const move = (index: number) => {
    if (visible.length === 0) return;
    const next = (index + visible.length) % visible.length;
    setActive(next);
    revealOption(next);
  };

  const run = async (item: PaletteItem | undefined) => {
    if (!item) return;
    if (item.action === "copy-email") {
      try {
        await navigator.clipboard.writeText(EMAIL);
        setToast(t.copied);
      } catch {
        window.location.href = `mailto:${EMAIL}`;
      }
      return;
    }
    onDone?.();
    follow(item, router);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        move(activeIndex + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        move(activeIndex - 1);
        break;
      case "Home":
        if (!query) {
          event.preventDefault();
          move(0);
        }
        break;
      case "End":
        if (!query) {
          event.preventDefault();
          move(visible.length - 1);
        }
        break;
      case "Enter":
        event.preventDefault();
        void run(activeItem);
        break;
      case "Escape":
        if (variant === "inline" && query) {
          event.preventDefault();
          setQuery("");
          setActive(0);
        }
        break;
    }
  };

  const listId = `${baseId}-list`;

  return (
    <div className="window palette" data-variant={variant} ref={rootRef} onPointerDown={stopDemo} onFocusCapture={stopDemo}>
      <div className="palette-search">
        <Search size={18} aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label={t.title}
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeItem ? optionId(activeItem) : undefined}
          placeholder={t.placeholder}
          value={query}
          onChange={event => {
            setQuery(event.target.value);
            setActive(0);
            if (listRef.current) listRef.current.scrollTop = 0;
          }}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
        />
        {variant === "dialog" && (
          <button type="button" className="kbd palette-close" onClick={onDone} aria-label={t.close}>
            <span className="palette-close-label">esc</span>
            <X size={12} className="palette-close-icon" aria-hidden="true" />
          </button>
        )}
      </div>
      <div ref={listRef} id={listId} role="listbox" aria-label={t.title} className="palette-list" tabIndex={-1}>
        {visible.length === 0 && <p className="palette-empty">{t.empty}</p>}
        {groupOrder.map(group => {
          const groupItems = visible.filter(item => item.group === group);
          if (groupItems.length === 0) return null;
          const labelId = `${baseId}-group-${group}`;
          return (
            <div key={group} role="group" aria-labelledby={labelId}>
              <div id={labelId} className="palette-group-label">
                {t.groups[group]}
              </div>
              {groupItems.map(item => {
                const index = visible.indexOf(item);
                const Icon = "img" in item.icon ? null : item.icon;
                return (
                  <div
                    key={item.id}
                    id={optionId(item)}
                    role="option"
                    aria-selected={index === activeIndex}
                    className="palette-item"
                    onMouseMove={() => index !== activeIndex && setActive(index)}
                    onMouseDown={event => event.preventDefault()}
                    onClick={() => void run(item)}
                  >
                    <span className="palette-item-icon" aria-hidden="true">
                      {Icon ? <Icon size={15} /> : "img" in item.icon && <img src={item.icon.img} alt="" width={28} height={28} />}
                    </span>
                    <span className="palette-item-text">
                      <span className="palette-item-title" lang={item.hrefLang}>{item.title}</span>
                      {item.subtitle && <span className="palette-item-subtitle">{item.subtitle}</span>}
                    </span>
                    <span className="palette-item-kind">{t.kinds[item.kind]}</span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      <div className="palette-footer">
        <span className="palette-footer-brand" aria-live="polite">
          <BrandMark />
          {toast ? <span className="palette-toast">{toast}</span> : <span>{variant === "inline" ? t.tryIt : "Hamza Lazaar"}</span>}
        </span>
        <span className="palette-keys" aria-hidden="true">
          <span>
            {t.open} <span className="kbd"><CornerDownLeft size={11} /></span>
          </span>
          <span className="palette-key-nav">
            {t.navigate} <span className="kbd">↑</span>
            <span className="kbd">↓</span>
          </span>
        </span>
      </div>
    </div>
  );
}
