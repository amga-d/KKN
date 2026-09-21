/*
 * The booklet's chapters, for navigation: the reading bar, the contents menu
 * and the links on the contents page all come from this one list.
 *
 * Titles are the booklet's own contents entries. `start` is the sheet a
 * chapter opens on. The printed contents gives page numbers, but the printed
 * page numbering skips two pages after Sardonoharjo, so mapping those numbers
 * to sheets by arithmetic sends three of the six entries to the wrong sheet;
 * the sheets are listed here directly instead.
 */

export type Chapter = {
  title: string;
  en?: string;
  start: number;
  /** photo for the contents menu (a file in /public/profildesa) */
  cover?: string;
  /** front matter and the credits are listed more quietly than chapters */
  minor?: true;
};

export const SHEET_COUNT = 32;

export const CHAPTERS: Chapter[] = [
  { title: "Sampul", en: "Cover", start: 1, minor: true },
  { title: "Lembar Pengesahan", en: "Approval sheet", start: 2, minor: true },
  { title: "Daftar Isi", en: "List of Contents", start: 3, minor: true },
  {
    title: "Visi Misi Kelurahan Sardonoharjo",
    en: "Vision and Mission of Sardonoharjo Village",
    start: 4,
    cover: "p04-f1.webp",
  },
  { title: "Tentang Sardonoharjo", en: "About Sardonoharjo", start: 6, cover: "p06-b1.webp" },
  { title: "Tentang Candikarang", en: "About Candikarang", start: 12, cover: "p12-f1.webp" },
  { title: "Tiga Dusun di Candikarang", en: "Three Hamlets in Candikarang", start: 14, cover: "p14-1.webp" },
  { title: "Tentang Candirejo", en: "About Candirejo", start: 20, cover: "p20-1.webp" },
  { title: "Tiga Dusun di Candirejo", en: "Three Hamlets in Candirejo", start: 28, cover: "p28-1.webp" },
  { title: "The Team", en: "Tim penyusun", start: 32, minor: true },
];

/** The chapters proper, in order — the entries of the printed contents page. */
export const MAIN_CHAPTERS = CHAPTERS.filter((c) => !c.minor);

/** The chapter a sheet belongs to. */
export function chapterOf(sheet: number): Chapter {
  let current = CHAPTERS[0];
  for (const c of CHAPTERS) if (c.start <= sheet) current = c;
  return current;
}

export const sheetId = (sheet: number) => `halaman-${sheet}`;
