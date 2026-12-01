import type { Metadata } from "next";
import { NotFoundView } from "./components/NotFoundView";
import { RootShell } from "./lib/root";

// Unknown URLs bypass both root layouts, so this file brings its own <html>, styles and fonts (via RootShell).
export const metadata: Metadata = {
  title: "Page not found — Hamza Lazaar",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <NotFoundView />
    </RootShell>
  );
}
