/**
 * Atmospheric notebook marginalia — arrows, squiggles, circled scribbles.
 * These are mood, not icons: monoline, deliberately imperfect, and always
 * rendered at low opacity behind or beside real content.
 */

type S = { className?: string; strokeWidth?: number };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
};

export function ArrowCurve({ className = "", strokeWidth = 2 }: S) {
  return (
    <svg viewBox="0 0 120 60" className={className} strokeWidth={strokeWidth} {...base}>
      <path d="M4 44c22-30 58-40 108-30" />
      <path d="M112 14l-14-2M112 14l-5 13" />
    </svg>
  );
}

export function ArrowDown({ className = "", strokeWidth = 2 }: S) {
  return (
    <svg viewBox="0 0 60 110" className={className} strokeWidth={strokeWidth} {...base}>
      <path d="M14 4c22 20 30 44 24 70-2 9-6 16-11 20" />
      <path d="M27 94l-13 2M27 94l2-14" />
    </svg>
  );
}

export function Squiggle({ className = "", strokeWidth = 2 }: S) {
  return (
    <svg viewBox="0 0 160 24" className={className} strokeWidth={strokeWidth} {...base}>
      <path d="M2 14c14-16 26 12 40-2s26 14 40 0 26 12 38-2" />
    </svg>
  );
}

export function Scribble({ className = "", strokeWidth = 2 }: S) {
  return (
    <svg viewBox="0 0 140 60" className={className} strokeWidth={strokeWidth} {...base}>
      <path d="M8 40c18-14 40-22 62-24M14 48c26-18 54-28 84-30M30 54c22-14 46-22 72-26" />
    </svg>
  );
}

export function CircleMark({ className = "", strokeWidth = 2 }: S) {
  return (
    <svg viewBox="0 0 180 80" className={className} strokeWidth={strokeWidth} {...base}>
      <path d="M92 6C42 4 8 20 6 40c-2 22 40 36 90 34 44-2 78-16 78-36 0-18-30-30-74-32" />
      <path d="M20 52C34 66 60 74 96 74" />
    </svg>
  );
}

export function StarBurst({ className = "", strokeWidth = 2 }: S) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth={strokeWidth} {...base}>
      <path d="M24 4v40M4 24h40M10 10l28 28M38 10 10 38" />
    </svg>
  );
}

export function PaperScrap({ className = "", strokeWidth = 1.6 }: S) {
  return (
    <svg viewBox="0 0 120 90" className={className} strokeWidth={strokeWidth} {...base}>
      <path d="M8 12 104 4l10 74-98 8z" />
      <path d="M22 26h64M22 38h74M22 50h52M22 62h68" />
    </svg>
  );
}

/** Rolling hills + a village roofline — a nod to Sardonoharjo itself. */
export function VillageLine({ className = "", strokeWidth = 1.8 }: S) {
  return (
    <svg viewBox="0 0 420 110" className={className} strokeWidth={strokeWidth} {...base}>
      <path d="M0 96c40-30 70-14 96-4 24 9 42-24 74-24 30 0 44 24 70 22 28-2 44-30 76-28 30 2 62 24 104 12" />
      <path d="M120 96V72l16-12 16 12v24" />
      <path d="M112 60l24-18 24 18" />
      <path d="M262 96V78l13-10 13 10v18" />
      <path d="M256 68l19-14 19 14" />
      <path d="M196 96V64" />
      <circle cx="196" cy="52" r="12" />
      <path d="M340 96V70" />
      <circle cx="340" cy="58" r="14" />
      <path d="M40 34c8-6 16-6 24 0" />
      <path d="M366 26c8-6 16-6 24 0" />
    </svg>
  );
}

/** A learner sketch used on auth + onboarding side panels. */
export function StudyingFigure({ className = "", strokeWidth = 2 }: S) {
  return (
    <svg viewBox="0 0 200 180" className={className} strokeWidth={strokeWidth} {...base}>
      <circle cx="72" cy="46" r="20" />
      <path d="M60 40c2-3 6-3 8 0M78 40c2-3 6-3 8 0" />
      <path d="M66 56c4 4 10 4 14 0" />
      <path d="M52 40c-4-18 12-28 24-24s22 14 18 26" />
      <path d="M72 66v22" />
      <path d="M72 88c-22 2-34 14-36 40M72 88c24 2 36 14 38 40" />
      <path d="M48 108 24 132M96 108l26 20" />
      <path d="M110 128h74l10 40h-84z" />
      <path d="M124 140h50M124 152h58" />
      <path d="M150 128c0-16 8-26 22-30" />
      <path d="M172 98c6-4 14-2 16 4s-4 12-12 10" />
      <path d="M14 168h172" />
    </svg>
  );
}

/** Trophy sketch for level completion + leaderboard headers. */
export function TrophySketch({ className = "", strokeWidth = 2 }: S) {
  return (
    <svg viewBox="0 0 120 130" className={className} strokeWidth={strokeWidth} {...base}>
      <path d="M34 12h52v34c0 16-12 26-26 26S34 62 34 46z" />
      <path d="M34 20H18v12c0 12 8 18 16 18M86 20h16v12c0 12-8 18-16 18" />
      <path d="M60 72v22M42 116h36l-4-22H46z" />
      <path d="M28 126h64" />
      <path d="M60 30l5 10 11 1-8 8 2 11-10-6-10 6 2-11-8-8 11-1z" />
    </svg>
  );
}
