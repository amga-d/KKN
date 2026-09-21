/*
 * How the booklet is arranged on phones, on top of the generated page data.
 *
 * text.ts is generated from the PDF and holds every word exactly as designed,
 * plus an automatic phone reading order. That order is right for most pages;
 * this file holds the few human decisions a generator cannot make: where a
 * translation belongs, which photos are too tall for a phone screen, and which
 * pages are better rebuilt by hand. It never changes a word — it only chooses
 * order and framing.
 */

import type { PageText } from "./text";

/** Pages whose phone layout is a hand-built component instead of the flow. */
export const PHONE_MODE: Partial<Record<number, PageText["phone"]>> = {
  2: "custom", // approval sheet: each signature stays paired with its title
  32: "custom", // the team
};

/**
 * Reading-order corrections, as positions in the page's generated `flow`.
 * Only pages listed here are reordered.
 */
export const PHONE_ORDER: Partial<Record<number, number[]>> = {
  // the English mission sits at the foot of the printed page; on a phone it
  // belongs straight after the Indonesian paragraph it translates
  4: [0, 1, 2, 3, 8, 4, 5, 6, 7],
  // each heading's Indonesian tagline sits right under the heading, and the
  // paragraph that wraps around the second photo is kept in one piece
  5: [0, 1, 3, 2, 4, 5, 7, 6, 9, 10, 8],
  // open on the photo, then the paragraph and its translation together
  25: [1, 0, 3, 2],
};

/**
 * Framing for phone photos. A phone column is narrow, so a portrait crop that
 * suits an A4 page becomes a photo taller than the screen: anything taller
 * than 4:5 is shown at 4:5, and `pos` keeps the subject in frame.
 * `keep` exempts framed composites (polaroids, captioned maps) whose edges
 * carry handwriting that must not be cropped.
 */
export const PHONE_TALLEST = 0.8;

export const PHONE_PHOTO: Record<string, { pos?: string; keep?: true }> = {
  "p10-f1.webp": { pos: "50% 100%" }, // keep the arch ornament at the foot
  "p25-f1.webp": { pos: "50% 45%" },
  "p26-f1.webp": { keep: true }, // polaroid pair with handwritten captions
};

/**
 * A line break from the design is kept on phones only when every line of the
 * block fits a phone line comfortably; longer lines are left to wrap, or a
 * break chosen for an A4 column lands mid-line on a phone.
 */
export const PHONE_BREAK_MAX = 32;
