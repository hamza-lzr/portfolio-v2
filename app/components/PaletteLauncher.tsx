"use client";

import { Search } from "lucide-react";
import { OPEN_PALETTE_EVENT } from "./Nav";

/** Phones get a search field that opens the command menu, instead of the full inline palette. */
export function PaletteLauncher({ label }: { label: string }) {
  return (
    <button type="button" className="palette-launcher" aria-haspopup="dialog" onClick={event => {
        // Blur first: the launcher scrolls away on phones, so no focus ring should come back to it.
        event.currentTarget.blur();
        window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
      }}>
      <Search size={16} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
