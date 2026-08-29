import type { PictoName } from "@/components/doodles/Pictogram";
import type { Track } from "@/lib/providers";

export type { Track };

/* ==========================================================================
   Content model
   Level  ->  Stage  ->  Item (lesson | quiz | game)
   Mirrors the Duolingo shape: a level is a belt, a stage is a unit on the
   path, and every stage closes with a mini game.
   ========================================================================== */

export interface Bi {
  id: string;
  jv: string;
}

export type Accent = "yellow" | "mint" | "teal" | "blush" | "terracotta";
export type ItemType = "lesson" | "quiz" | "game";
export type GameSlug = "word-scramble" | "memory-match" | "tebak-gambar";

export interface VocabCard {
  en: string;
  picto?: PictoName;
  meaning: Bi;
  exampleEn: string;
  exampleMeaning: Bi;
  tip?: Bi;
}

export type Question =
  /** Pictogram shown, learner picks the English word. */
  | { type: "picture"; picto: PictoName; options: string[]; answer: string }
  /** English word shown, learner picks the meaning in their own language. */
  | { type: "translate"; en: string; options: Bi[]; answer: number }
  /** Word is spoken aloud, learner picks the matching picture. */
  | { type: "listen"; en: string; options: PictoName[]; answer: PictoName }
  /** Learner assembles an English sentence from word tiles. */
  | { type: "build"; meaning: Bi; tiles: string[]; answer: string };

export interface PathItem {
  id: string;
  type: ItemType;
  title: Bi;
  xp: number;
  minutes: number;
  cards?: VocabCard[];
  questions?: Question[];
  game?: GameSlug;
  words?: string[];
}

export interface Stage {
  id: string;
  title: Bi;
  desc: Bi;
  accent: Accent;
  picto: PictoName;
  items: PathItem[];
  published?: boolean;
}

export interface Level {
  id: string;
  name: Bi;
  cefr: string;
  blurb: Bi;
  stages: Stage[];
}

/* ==========================================================================
   Small authoring helpers so the data below stays readable
   ========================================================================== */

export const XP = { lesson: 20, quiz: 30, game: 15 };

export const card = (
  en: string,
  picto: PictoName | undefined,
  mId: string,
  mJv: string,
  exEn: string,
  exId: string,
  exJv: string,
  tip?: [string, string],
): VocabCard => ({
  en,
  picto,
  meaning: { id: mId, jv: mJv },
  exampleEn: exEn,
  exampleMeaning: { id: exId, jv: exJv },
  tip: tip ? { id: tip[0], jv: tip[1] } : undefined,
});

export const lesson = (id: string, tId: string, tJv: string, cards: VocabCard[]): PathItem => ({
  id,
  type: "lesson",
  title: { id: tId, jv: tJv },
  xp: XP.lesson,
  minutes: Math.max(3, Math.round(cards.length * 0.8)),
  cards,
});

export const quiz = (id: string, tId: string, tJv: string, questions: Question[]): PathItem => ({
  id,
  type: "quiz",
  title: { id: tId, jv: tJv },
  xp: XP.quiz,
  minutes: Math.max(2, Math.round(questions.length * 0.5)),
  questions,
});

export const game = (id: string, tId: string, tJv: string, slug: GameSlug, words: string[]): PathItem => ({
  id,
  type: "game",
  title: { id: tId, jv: tJv },
  xp: XP.game,
  minutes: 3,
  game: slug,
  words,
});

/* ==========================================================================
   KIDS TRACK — usia 6+
   ========================================================================== */

