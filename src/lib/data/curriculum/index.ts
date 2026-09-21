import type { Track } from "@/lib/providers";
import { KIDS_LEVELS } from "@/lib/data/curriculum/kids";
import { UMKM_LEVELS } from "@/lib/data/curriculum/umkm";
import type { Bi, Level, PathItem, Question, Stage } from "@/lib/data/curriculum/types";

export * from "@/lib/data/curriculum/types";

/* ==========================================================================
   Exports + lookups
   ========================================================================== */

export const CURRICULUM: Record<Track, Level[]> = {
  kids: KIDS_LEVELS,
  umkm: UMKM_LEVELS,
};

export const TRACK_LABEL: Record<Track, Bi> = {
  kids: { id: "Anak 6+", jv: "Bocah 6+" },
  umkm: { id: "UMKM", jv: "UMKM" },
};

const allItems = new Map<string, { item: PathItem; stage: Stage; level: Level; track: Track }>();
for (const track of ["kids", "umkm"] as Track[]) {
  for (const level of CURRICULUM[track]) {
    for (const stage of level.stages) {
      for (const item of stage.items) {
        allItems.set(item.id, { item, stage, level, track });
      }
    }
  }
}

export function findItem(itemId: string) {
  return allItems.get(itemId);
}

const allStages = new Map<string, { stage: Stage; level: Level; track: Track; index: number }>();
for (const track of ["kids", "umkm"] as Track[]) {
  for (const level of CURRICULUM[track]) {
    level.stages.forEach((stage, index) => {
      allStages.set(stage.id, { stage, level, track, index });
    });
  }
}

export function findStage(stageId: string) {
  return allStages.get(stageId);
}

export function stageItemIds(stage: Stage) {
  return stage.items.map((i) => i.id);
}

/** The next unfinished item in a stage, or null when the stage is complete. */
export function nextItemInStage(stage: Stage, completed: string[]) {
  return stage.items.find((i) => !completed.includes(i.id)) ?? null;
}

/** A stage unlocks once every item of the preceding stage is done. */
export function stageUnlocked(level: Level, stageIndex: number, completed: string[]) {
  if (stageIndex === 0) return true;
  const prev = level.stages[stageIndex - 1];
  return prev.items.every((i) => completed.includes(i.id));
}

/** Every item of a level finished? */
export function levelComplete(level: Level, completed: string[]) {
  return level.stages.every((s) => s.items.every((i) => completed.includes(i.id)));
}

/**
 * A level opens when it is the first one, when a placement test explicitly
 * unlocked it, or — the case that matters most — when the learner has actually
 * finished the level before it.
 */
export function levelUnlocked(
  levels: Level[],
  index: number,
  completed: string[],
  explicitlyUnlocked: number[],
) {
  if (index === 0) return true;
  if (explicitlyUnlocked.includes(index)) return true;
  return levelComplete(levels[index - 1], completed);
}

/** Totals used by the marketing pages and the admin console. */
export function curriculumStats() {
  let stages = 0;
  let items = 0;
  let words = 0;
  let questions = 0;
  for (const track of ["kids", "umkm"] as Track[]) {
    for (const level of CURRICULUM[track]) {
      stages += level.stages.length;
      for (const stage of level.stages) {
        items += stage.items.length;
        for (const item of stage.items) {
          words += item.cards?.length ?? 0;
          questions += item.questions?.length ?? 0;
        }
      }
    }
  }
  return { levels: CURRICULUM.kids.length + CURRICULUM.umkm.length, stages, items, words, questions };
}

/* --------------------------------------------------------------------------
   Placement test — one shared test that decides which level to open
   -------------------------------------------------------------------------- */

/**
 * Build a placement test by drawing random questions from a specific level's
 * own quizzes, so every attempt is different instead of the old fixed set.
 * Falls back to the curated LEVEL_TEST when a level has no quiz questions yet
 * (e.g. an empty or fully-drafted level).
 */
export function buildPlacementTest(track: Track, levelIndex: number, count = 6): Question[] {
  const level = CURRICULUM[track][levelIndex];
  const pool: Question[] = [];
  if (level) {
    for (const stage of level.stages) {
      for (const item of stage.items) {
        if (item.questions?.length) pool.push(...item.questions);
      }
    }
  }

  const source = pool.length > 0 ? pool : LEVEL_TEST[track];

  // Fisher–Yates shuffle, then take up to `count` (never more than exist).
  const shuffled = [...source];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export const LEVEL_TEST: Record<Track, Question[]> = {
  kids: [
    { type: "picture", picto: "cat", options: ["dog", "cat", "cow", "bird"], answer: "cat" },
    {
      type: "translate",
      en: "flower",
      options: [
        { id: "pohon", jv: "wit" },
        { id: "bunga", jv: "kembang" },
        { id: "bintang", jv: "lintang" },
        { id: "hujan", jv: "udan" },
      ],
      answer: 1,
    },
    { type: "picture", picto: "bed", options: ["chair", "table", "bed", "door"], answer: "bed" },
    {
      type: "build",
      meaning: { id: "Aku punya tiga buku.", jv: "Aku duwe buku telu." },
      tiles: ["I", "have", "three", "books"],
      answer: "I have three books",
    },
    { type: "listen", en: "house", options: ["book", "house", "chair", "clock"], answer: "house" },
    {
      type: "build",
      meaning: { id: "Bajuku putih.", jv: "Klambiku putih." },
      tiles: ["My", "shirt", "is", "white"],
      answer: "My shirt is white",
    },
    {
      type: "build",
      meaning: { id: "Aku bangun jam lima.", jv: "Aku tangi jam lima." },
      tiles: ["I", "wake", "up", "at", "five"],
      answer: "I wake up at five",
    },
    {
      type: "build",
      meaning: { id: "Kampungku tenang.", jv: "Kampungku tentrem." },
      tiles: ["My", "village", "is", "quiet"],
      answer: "My village is quiet",
    },
  ],
  umkm: [
    {
      type: "translate",
      en: "Welcome!",
      options: [
        { id: "Selamat datang!", jv: "Sugeng rawuh!" },
        { id: "Sampai jumpa!", jv: "Sugeng pepanggihan!" },
        { id: "Terima kasih!", jv: "Matur nuwun!" },
        { id: "Silakan!", jv: "Mangga!" },
      ],
      answer: 0,
    },
    {
      type: "build",
      meaning: { id: "Berapa harganya ini?", jv: "Iki regane pinten?" },
      tiles: ["How", "much", "is", "this"],
      answer: "How much is this",
    },
    { type: "picture", picto: "basket", options: ["box", "bag", "basket", "money"], answer: "basket" },
    { type: "picture", picto: "receipt", options: ["receipt", "calendar", "phone", "scale"], answer: "receipt" },
    {
      type: "build",
      meaning: { id: "Bisa kami antar.", jv: "Saged kula anter." },
      tiles: ["We", "can", "deliver"],
      answer: "We can deliver",
    },
    {
      type: "build",
      meaning: { id: "Pesanan Anda sudah siap.", jv: "Pesenanipun sampun siyap." },
      tiles: ["Your", "order", "is", "ready"],
      answer: "Your order is ready",
    },
    {
      type: "build",
      meaning: { id: "Saya sarankan yang ini.", jv: "Kula sarani ingkang menika." },
      tiles: ["I", "recommend", "this", "one"],
      answer: "I recommend this one",
    },
    {
      type: "build",
      meaning: { id: "Kami pakai bambu lokal.", jv: "Kula ngangge pring lokal." },
      tiles: ["We", "use", "local", "bamboo"],
      answer: "We use local bamboo",
    },
  ],
};
