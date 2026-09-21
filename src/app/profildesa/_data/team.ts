/*
 * The team page (sheet 32), as data both layouts draw from.
 *
 * The booklet's credits are read from the generated page text, so every name
 * stays exactly as printed. Sections added after printing are appended here.
 * Adding a section does not fit the printed spacing, so on the artboard the
 * whole list is re-spaced evenly between the same first and last lines.
 */

import { STYLES, TEXT, type Style } from "./text";

export const TEAM_PAGE = 32;

export type TeamSection = { role: string; names: string[] };

/** Credits added for the web edition of the booklet. */
const ADDED: TeamSection[] = [{ role: "Development", names: ["Akram Abdullah Al-Surabi"] }];

const blocks = TEXT[TEAM_PAGE].blocks;

/** "The Team", then each role heading (display type) followed by its names. */
export const TEAM_TITLE = blocks[0].m;

export const TEAM_SECTIONS: TeamSection[] = [
  ...blocks.slice(1).reduce<TeamSection[]>((out, b) => {
    if (b.k === "display") out.push({ role: b.m, names: [] });
    else out[out.length - 1].names.push(b.m);
    return out;
  }, []),
  ...ADDED,
];

/* ---------------------------------------------------------------- styles */

// The design tracks each printed line by a slightly different amount; one
// centred list reads better with a single value per role, so use the mean.
function uniform(kind: "display" | "body"): Style {
  const own = blocks.slice(1).filter((b) => b.k === kind).map((b) => STYLES[b.s]);
  const ls = own.reduce((sum, s) => sum + s.ls, 0) / own.length;
  return { ...own[0], ls: Math.round(ls * 100) / 100 };
}

export const TEAM_STYLE = {
  title: STYLES[blocks[0].s],
  role: uniform("display"),
  name: uniform("body"),
};

/* ------------------------------------------------------- artboard layout */

/** Horizontal centre of the printed list, in points. */
export const TEAM_X =
  Math.round((blocks.reduce((sum, b) => sum + (b.box[0] + b.box[2]) / 2, 0) / blocks.length) * 10) / 10;

const TITLE_BASE = blocks[0].lines[0].b;
const FIRST_ROLE_BASE = 214; // printed at 224; lifted slightly to make room
const LAST_NAME_BASE = 768; // clear of the corner ornament, same margin as the top
const ROLE_TO_NAME = 36;
const NAME_STEP = 31;

export type TeamLine = { text: string; b: number; style: Style };

export const TEAM_LINES: TeamLine[] = (() => {
  const inside = TEAM_SECTIONS.reduce((sum, s) => sum + ROLE_TO_NAME + (s.names.length - 1) * NAME_STEP, 0);
  const gap = (LAST_NAME_BASE - FIRST_ROLE_BASE - inside) / (TEAM_SECTIONS.length - 1);
  const lines: TeamLine[] = [{ text: TEAM_TITLE, b: TITLE_BASE, style: TEAM_STYLE.title }];
  let y = FIRST_ROLE_BASE;
  for (const s of TEAM_SECTIONS) {
    lines.push({ text: s.role, b: y, style: TEAM_STYLE.role });
    y += ROLE_TO_NAME;
    s.names.forEach((name, i) => {
      if (i > 0) y += NAME_STEP;
      lines.push({ text: name, b: y, style: TEAM_STYLE.name });
    });
    y += gap;
  }
  return lines;
})();
