import type { StudySlug } from "./work-content";

/**
 * One accent per project, from the design file's supporting washes (Info Blue, Success Green)
 * and the brand coral. A surface never carries more than one of them.
 */
export type Accent = "blue" | "coral" | "green";

export const projectAccent: Record<StudySlug, Accent> = {
  "hr-migration": "blue",
  "airport-badges": "coral",
  ralydev: "green",
};

export function accentFor(slug: string): Accent | undefined {
  return projectAccent[slug as StudySlug];
}
