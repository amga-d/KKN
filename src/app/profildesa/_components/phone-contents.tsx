import { MAIN_CHAPTERS, sheetId } from "../_data/chapters";
import { TEXT } from "../_data/text";
import { at } from "./sheet";

/*
 * The contents page (sheet 3), made usable.
 *
 * Phones: each row is the entry, a dotted leader that fills whatever room is
 * left, and the page number. Wide screens: the printed page stays as drawn,
 * with every row made a link over the artwork. Either way a row opens the
 * chapter it names (chapters.ts holds the sheet each one starts on).
 */

const ID_ENTRIES = MAIN_CHAPTERS.map((c) => c.title);
const EN_ENTRIES = MAIN_CHAPTERS.map((c) => c.en ?? c.title);
const PRINTED_PAGES = [1, 3, 9, 13, 19, 27];

function Rows({ entries, lang }: { entries: string[]; lang?: "en" }) {
  return (
    <ol className="pd-toc" lang={lang}>
      {entries.map((label, i) => (
        <li key={label}>
          <a href={`#${sheetId(MAIN_CHAPTERS[i].start)}`} className={lang === "en" ? "pd-toc-row pd-it" : "pd-toc-row"}>
            <span className="pd-toc-label">{label}</span>
            <span className="pd-toc-dots" aria-hidden="true" />
            <span className="pd-toc-num">{PRINTED_PAGES[i]}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function PhoneContents() {
  return (
    <>
      <div className="pd-m pd-flow">
        <h2 className="pd-k-display pd-display" style={{ ["--fs-pt" as string]: 48 }}>
          Daftar Isi
        </h2>
        <Rows entries={ID_ENTRIES} />
        <div className="pd-checker" aria-hidden="true" />
        <h2 className="pd-k-display pd-display" style={{ ["--fs-pt" as string]: 48 }}>
          List of Contents
        </h2>
        <Rows entries={EN_ENTRIES} lang="en" />
      </div>
      <ContentsHotspots />
    </>
  );
}

/**
 * Links laid over the printed contents rows. The rows are found from the
 * page-number figures down the right edge: the first six are the Indonesian
 * list, the next six the English one.
 */
function ContentsHotspots() {
  const figures = TEXT[3].blocks
    .filter((b) => /^\d+$/.test(b.m.trim()))
    .sort((a, b) => a.box[1] - b.box[1]);
  return (
    <nav className="pd-d pd-hotspots" aria-label="Daftar isi">
      {figures.map((b, i) => {
        const chapter = MAIN_CHAPTERS[i % MAIN_CHAPTERS.length];
        const [, y0, , y1] = b.box;
        return (
          <a
            key={i}
            href={`#${sheetId(chapter.start)}`}
            className="pd-abs pd-hot"
            style={at(32, y0 - 9, 531, y1 - y0 + 18)}
            aria-label={i < MAIN_CHAPTERS.length ? chapter.title : chapter.en}
          />
        );
      })}
    </nav>
  );
}
