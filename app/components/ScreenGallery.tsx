"use client";

import Image from "next/image";
import { useState } from "react";
import type { Language } from "../content";
import type { Screen } from "../work-media";
import { AppWindow } from "./AppWindow";

/** One large window, with the other screens as buttons that swap it. */
export function ScreenGallery({ screens, lang, caption }: { screens: Screen[]; lang: Language; caption: string }) {
  const [active, setActive] = useState(0);
  const screen = screens[active];
  return (
    <div className="screen-gallery">
      <AppWindow title={screen.path}>
        <Image src={screen.src} alt={screen.alt[lang]} width={1363} height={815} sizes="(max-width: 820px) 100vw, 1100px" priority={active === 0} />
      </AppWindow>
      <div className="screen-tabs" role="group" aria-label={caption}>
        {screens.map((s, index) => (
          <button key={s.src} type="button" className="screen-tab" aria-pressed={index === active} onClick={() => setActive(index)}>
            <Image src={s.src} alt="" width={1363} height={815} sizes="200px" />
            <span>{s.label[lang]}</span>
          </button>
        ))}
      </div>
      <p className="screen-caption">{caption}</p>
    </div>
  );
}
