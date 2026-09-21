/*
 * Geometry of the flipbook (the book view on laptop-sized screens), shared by
 * the flip controller and the reading bar.
 *
 * The book is a tall scroll section with a sticky stage. Scrolling one screen
 * height turns one leaf; resting positions are whole screen heights, and each
 * is a scroll-snap point, so one gesture turns one page.
 *
 *   spread 0      sheet 2  | sheet 3
 *   spread k      sheet 2k+2 | sheet 2k+3   (the back and front of adjacent leaves)
 *   spread 15     sheet 32 | the closing page
 */

/** Laptop and up, with enough height for a readable two-page spread. Keep in step with profildesa.css. */
export const FLIP_MQ = "(min-width: 1024px) and (min-height: 560px)";

export function flipActive(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia(FLIP_MQ).matches &&
    document.querySelector(".pd-root")?.getAttribute("data-view") === "book"
  );
}

export function flipSection(): HTMLElement | null {
  return document.querySelector<HTMLElement>(".pd-flip");
}

/** Document scroll offset where the book's first spread rests. */
export function flipTop(): number {
  const el = flipSection();
  return el ? el.getBoundingClientRect().top + window.scrollY : 0;
}

/** How many leaves the book has; also the index of its last spread. */
export function leafCount(): number {
  return Number(flipSection()?.dataset.leaves ?? 0);
}

/** Turn progress: 0 at the first spread, 1 per leaf turned. */
export function flipProgress(): number {
  const el = flipSection();
  if (!el) return 0;
  const p = -el.getBoundingClientRect().top / window.innerHeight;
  return Math.min(Math.max(p, 0), leafCount());
}

/** The spread that shows a sheet. */
export const spreadOf = (sheet: number) => (sheet <= 2 ? 0 : Math.floor((sheet - 2) / 2));

/** The left-hand sheet of a spread. */
export const leftOf = (spread: number) => 2 * spread + 2;

/** Scroll offset at which a spread lies open. */
export const spreadY = (spread: number) => flipTop() + spread * window.innerHeight;

/** True while the cover, above the book, is what is on screen. */
export const onBookCover = () => window.scrollY < flipTop() - window.innerHeight / 2;

/* -------------------------------------------------------------- page turns */

let glide = 0;
let glideTarget: number | null = null;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** The spread a turn in progress is heading to, or the one lying open. */
export function restingSpread(): number {
  if (glideTarget !== null) return glideTarget;
  return onBookCover() ? -1 : Math.round(flipProgress());
}

export const isGliding = () => glideTarget !== null;

/**
 * Scroll to a spread with an eased page turn. Snapping is paused while the
 * page moves (the browser would otherwise pull each step back to a resting
 * place) and restored on arrival. -1 is the opening screen above the book.
 */
export function glideToSpread(spread: number) {
  const last = leafCount();
  const target = Math.min(Math.max(spread, -1), last);
  const top = target < 0 ? 0 : spreadY(target);
  const html = document.documentElement;
  cancelAnimationFrame(glide);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    glideTarget = null;
    window.scrollTo({ top, behavior: "auto" });
    return;
  }
  const from = window.scrollY;
  const distance = top - from;
  if (Math.abs(distance) < 1) {
    glideTarget = null;
    return;
  }
  // one page turns in about 0.75s; a long jump riffles through the pages, capped at 1.6s
  const pages = Math.abs(distance) / window.innerHeight;
  const duration = Math.min(750 + (pages - 1) * 90, 1600);
  glideTarget = target;
  html.style.scrollSnapType = "none";
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min((now - start) / duration, 1);
    window.scrollTo({ top: from + distance * ease(t), behavior: "instant" });
    if (t < 1) {
      glide = requestAnimationFrame(step);
    } else {
      glideTarget = null;
      html.style.scrollSnapType = "";
    }
  };
  glide = requestAnimationFrame(step);
}
