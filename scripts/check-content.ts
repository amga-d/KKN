/**
 * Content integrity check.
 *
 * The curriculum is hand-authored data, and the failures it can hide are the
 * quiet kind: a quiz whose "correct" answer is not among its options, a
 * build-a-sentence exercise that can never be solved, a drawing name that no
 * longer exists. TypeScript cannot catch any of those, so this does.
 *
 *   npx tsx scripts/check-content.ts
 */
import { PICTO_NAMES } from "../src/components/doodles/Pictogram";
import { CURRICULUM, LEVEL_TEST, curriculumStats } from "../src/lib/data/curriculum";
import type { Question } from "../src/lib/data/curriculum";
import { DEFAULT_POOLS, lookupWord } from "../src/lib/data/games";
import { GLOSSARY } from "../src/lib/data/glossary";
import { BADGES } from "../src/lib/data/badges";

const pictos = new Set<string>(PICTO_NAMES);

/** Loanwords that genuinely read the same in English, Indonesian and Javanese,
 *  so an identical gloss is correct rather than a missing translation. */
const SAME_IN_EVERY_LANGUAGE = new Set(["wifi", "batik", "qris", "drum"]);
const problems: string[] = [];
const fail = (where: string, what: string) => problems.push(`${where}: ${what}`);

/* -------------------------------------------------------------------------
   Questions
   ------------------------------------------------------------------------- */

function checkQuestion(where: string, q: Question, index: number) {
  const at = `${where} q${index + 1}`;

  if (q.type === "picture") {
    if (!pictos.has(q.picto)) fail(at, `unknown drawing "${q.picto}"`);
    if (!q.options.includes(q.answer)) fail(at, `answer "${q.answer}" is not among its options`);
    if (new Set(q.options).size !== q.options.length) fail(at, "duplicate options");
    if (q.options.length < 2) fail(at, "needs at least two options");
  }

  if (q.type === "translate") {
    if (q.answer < 0 || q.answer >= q.options.length) fail(at, `answer index ${q.answer} out of range`);
    const ids = q.options.map((o) => o.id);
    if (new Set(ids).size !== ids.length) fail(at, "duplicate options");
    for (const o of q.options) {
      if (!o.id.trim() || !o.jv.trim()) fail(at, "an option is missing a translation");
    }
  }

  if (q.type === "listen") {
    for (const p of q.options) if (!pictos.has(p)) fail(at, `unknown drawing "${p}"`);
    if (!q.options.includes(q.answer)) fail(at, `answer "${q.answer}" is not among its options`);
    if (new Set(q.options).size !== q.options.length) fail(at, "duplicate options");
  }

  if (q.type === "build") {
    const assembled = [...q.tiles].sort().join(" ");
    const expected = q.answer.split(" ").sort().join(" ");
    if (assembled !== expected) {
      fail(at, `tiles [${q.tiles.join(", ")}] cannot build "${q.answer}"`);
    }
    if (!q.meaning.id.trim() || !q.meaning.jv.trim()) fail(at, "missing a meaning translation");
  }
}

/* -------------------------------------------------------------------------
   Walk the curriculum
   ------------------------------------------------------------------------- */

const stageIds = new Set<string>();
const itemIds = new Set<string>();

for (const track of ["kids", "umkm"] as const) {
  CURRICULUM[track].forEach((level, li) => {
    if (!level.name.id.trim() || !level.name.jv.trim()) fail(level.id, "level name missing a language");

    level.stages.forEach((stage, si) => {
      const where = `${track} L${li + 1}.${si + 1} ${stage.id}`;

      if (stageIds.has(stage.id)) fail(where, `duplicate stage id "${stage.id}"`);
      stageIds.add(stage.id);

      if (!pictos.has(stage.picto)) fail(where, `unknown stage drawing "${stage.picto}"`);
      if (!stage.title.jv.trim() || !stage.desc.jv.trim()) fail(where, "missing Javanese title or description");

      const kinds = stage.items.map((i) => i.type);
      if (!kinds.includes("lesson")) fail(where, "has no lesson");
      if (!kinds.includes("quiz")) fail(where, "has no quiz");
      if (!kinds.includes("game")) fail(where, "has no closing mini game");

      for (const item of stage.items) {
        if (itemIds.has(item.id)) fail(where, `duplicate item id "${item.id}"`);
        itemIds.add(item.id);

        if (!item.title.jv.trim()) fail(`${where} ${item.id}`, "missing Javanese title");
        if (item.xp <= 0) fail(`${where} ${item.id}`, "xp must be positive");

        for (const c of item.cards ?? []) {
          const at = `${where} ${item.id} "${c.en}"`;
          if (c.picto && !pictos.has(c.picto)) fail(at, `unknown drawing "${c.picto}"`);
          if (!c.meaning.id.trim() || !c.meaning.jv.trim()) fail(at, "missing a meaning translation");
          if (!c.exampleEn.trim()) fail(at, "missing an English example");
          if (!c.exampleMeaning.id.trim() || !c.exampleMeaning.jv.trim()) {
            fail(at, "example missing a translation");
          }
        }

        (item.questions ?? []).forEach((q, qi) => checkQuestion(`${where} ${item.id}`, q, qi));

        if (item.type === "game") {
          if (!item.game) fail(`${where} ${item.id}`, "game item has no slug");
          const words = item.words ?? [];
          if (words.length < 4) fail(`${where} ${item.id}`, "needs at least four words");
          // Picture-based games can only use words that have a drawing.
          if (item.game === "tebak-gambar" || item.game === "memory-match") {
            for (const w of words) {
              if (!lookupWord(w).picto) {
                fail(`${where} ${item.id}`, `"${w}" has no drawing but the game shows pictures`);
              }
            }
          }
          for (const w of words) {
            const g = lookupWord(w);
            if (g.meaning.id === w && g.meaning.jv === w && !SAME_IN_EVERY_LANGUAGE.has(w)) {
              fail(`${where} ${item.id}`, `"${w}" has no Indonesian/Javanese gloss`);
            }
          }
        }
      }
    });
  });
}

/* -------------------------------------------------------------------------
   Placement tests, free-play pools, badges, glossary
   ------------------------------------------------------------------------- */

for (const track of ["kids", "umkm"] as const) {
  LEVEL_TEST[track].forEach((q, i) => checkQuestion(`${track} placement test`, q, i));
}

for (const slug of ["word-scramble", "memory-match", "tebak-gambar"] as const) {
  for (const track of ["kids", "umkm"] as const) {
    const pool = DEFAULT_POOLS[slug][track];
    if (pool.length < 6) fail(`${slug}/${track}`, "free-play pool is too small");
    for (const w of pool) {
      const g = lookupWord(w);
      if ((slug === "tebak-gambar" || slug === "memory-match") && !g.picto) {
        fail(`${slug}/${track}`, `"${w}" has no drawing`);
      }
      if (g.meaning.id === w && g.meaning.jv === w && !SAME_IN_EVERY_LANGUAGE.has(w)) {
        fail(`${slug}/${track}`, `"${w}" has no gloss`);
      }
    }
  }
}

const badgeIds = new Set<string>();
for (const b of BADGES) {
  if (badgeIds.has(b.id)) fail("badges", `duplicate id "${b.id}"`);
  badgeIds.add(b.id);
  if (!b.name.jv.trim() || !b.howTo.jv.trim()) fail(`badge ${b.id}`, "missing Javanese text");
}

for (const e of GLOSSARY) {
  if (e.picto && !pictos.has(e.picto)) fail(`glossary ${e.en}`, `unknown drawing "${e.picto}"`);
}

/* -------------------------------------------------------------------------
   Report
   ------------------------------------------------------------------------- */

const stats = curriculumStats();
const usedDrawings = new Set<string>();
for (const e of GLOSSARY) if (e.picto) usedDrawings.add(e.picto);
for (const pool of Object.values(DEFAULT_POOLS)) {
  for (const w of [...pool.kids, ...pool.umkm]) {
    const g = lookupWord(w);
    if (g.picto) usedDrawings.add(g.picto);
  }
}
for (const track of ["kids", "umkm"] as const) {
  for (const level of CURRICULUM[track]) {
    for (const stage of level.stages) {
      usedDrawings.add(stage.picto);
      for (const item of stage.items) {
        for (const w of item.words ?? []) {
          const g = lookupWord(w);
          if (g.picto) usedDrawings.add(g.picto);
        }
        for (const q of item.questions ?? []) {
          if (q.type === "picture") usedDrawings.add(q.picto);
          if (q.type === "listen") for (const o of q.options) usedDrawings.add(o);
        }
      }
    }
  }
}
const unusedPictos = PICTO_NAMES.filter((n) => !usedDrawings.has(n));

console.log("Content check");
console.log("  levels     ", stats.levels);
console.log("  stages     ", stats.stages);
console.log("  items      ", stats.items);
console.log("  cards      ", stats.words);
console.log("  questions  ", stats.questions);
console.log("  badges     ", BADGES.length);
console.log("  drawings   ", PICTO_NAMES.length, `(${unusedPictos.length} not yet used in content)`);
if (unusedPictos.length) console.log("             unused:", unusedPictos.join(", "));
console.log("  glossary   ", GLOSSARY.length);

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error("  ✗ " + p);
  process.exit(1);
}
console.log("\nNo problems found.");
