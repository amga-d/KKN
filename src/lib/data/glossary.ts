import type { PictoName } from "@/components/doodles/Pictogram";
import { CURRICULUM, type Bi, type Stage, type Level } from "@/lib/data/curriculum";
import type { Track } from "@/lib/providers";

/**
 * The learner-facing dictionary is *derived* from the curriculum rather than
 * maintained separately — every word a learner can look up is a word some
 * lesson actually teaches, and adding a card automatically adds an entry.
 */
export interface GlossaryEntry {
  en: string;
  picto?: PictoName;
  meaning: Bi;
  exampleEn: string;
  exampleMeaning: Bi;
  track: Track;
  levelName: Bi;
  stageId: string;
  stageTitle: Bi;
  lessonId: string;
  /** A single word, or a whole phrase the learner is meant to say. */
  kind: "word" | "phrase";
}

function build(): GlossaryEntry[] {
  const out: GlossaryEntry[] = [];
  const seen = new Set<string>();

  for (const track of ["kids", "umkm"] as Track[]) {
    for (const level of CURRICULUM[track] as Level[]) {
      for (const stage of level.stages as Stage[]) {
        for (const item of stage.items) {
          for (const c of item.cards ?? []) {
            const key = `${track}:${c.en.toLowerCase()}`;
            if (seen.has(key)) continue;
            seen.add(key);
            out.push({
              en: c.en,
              picto: c.picto,
              meaning: c.meaning,
              exampleEn: c.exampleEn,
              exampleMeaning: c.exampleMeaning,
              track,
              levelName: level.name,
              stageId: stage.id,
              stageTitle: stage.title,
              lessonId: item.id,
              kind: /^[A-Za-z']+$/.test(c.en) ? "word" : "phrase",
            });
          }
        }
      }
    }
  }

  return out.sort((a, b) => a.en.localeCompare(b.en, "en"));
}

export const GLOSSARY: GlossaryEntry[] = build();

/** First letters present in the glossary, for the A–Z jump strip. */
export const GLOSSARY_LETTERS = Array.from(
  new Set(GLOSSARY.map((e) => e.en.charAt(0).toUpperCase())),
).sort();

export function glossaryFor(track: Track) {
  return GLOSSARY.filter((e) => e.track === track);
}
