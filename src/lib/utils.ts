export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** Fisher-Yates. Returns a new array; never mutates the input. */
export function shuffle<T>(input: readonly T[]): T[] {
  const out = [...input];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function pickRandom<T>(input: readonly T[], count: number): T[] {
  return shuffle(input).slice(0, count);
}

/** Cheap string hash, used to seed the deterministic shuffles below. */
export function hashString(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministic shuffle (xorshift32). Games and quizzes need an order that
 * looks random to the learner but stays *identical* across re-renders — a
 * plain Math.random shuffle inside a useMemo can be recomputed by React and
 * would reshuffle the board mid-round.
 */
export function seededShuffle<T>(input: readonly T[], seed: number): T[] {
  const out = [...input];
  let s = (seed >>> 0) || 0x9e3779b9;
  const next = () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 0x100000000;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Rotation for sticky-note cards — deterministic per index so it never
 *  jitters between renders or between server and client. */
export function tilt(index: number, amount = 1.6) {
  const pattern = [-1, 0.7, -0.4, 1, -0.8, 0.5];
  return (pattern[index % pattern.length] * amount).toFixed(2);
}

export function formatDate(iso: string, lang: "id" | "jv" = "id") {
  const months =
    lang === "jv"
      ? ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"]
      : ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const d = new Date(iso);
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** Speaks a word using the browser's speech synthesis, if available.
 *  Purely a progressive enhancement — silently no-ops when unsupported. */
export function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  } catch {
    /* ignore */
  }
}
