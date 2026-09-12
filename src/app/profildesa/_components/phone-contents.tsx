/*
 * The contents page (sheet 3) arranged for phones. In the booklet each entry
 * runs into a line of dots and a page number; on a narrow screen the dots
 * wrap, so here each row is the entry, a dotted leader that fills whatever
 * room is left, and the number -- linked to the sheet it refers to.
 * Entries, numbers and styles are exactly the booklet's.
 */

const ID_ENTRIES: [string, number][] = [
  ["Visi Misi Kelurahan Sardonoharjo", 1],
  ["Tentang Sardonoharjo", 3],
  ["Tentang Candikarang", 9],
  ["Tiga Dusun di Candikarang", 13],
  ["Tentang Candirejo", 19],
  ["Tiga Dusun di Candirejo", 27],
];

const EN_ENTRIES: [string, number][] = [
  ["Vision and Mission of Sardonoharjo Village", 1],
  ["About Sardonoharjo", 3],
  ["About Candikarang", 9],
  ["Three Hamlets in Candikarang", 13],
  ["About Candirejo", 19],
  ["Three Hamlets in Candirejo", 27],
];

/** Booklet page numbers start after the cover, approval and contents sheets. */
const sheetOf = (bookletPage: number) => bookletPage + 3;

function Rows({ entries, lang }: { entries: [string, number][]; lang?: "en" }) {
  return (
    <ol className="pd-toc" lang={lang}>
      {entries.map(([label, page]) => (
        <li key={label}>
          <a href={`#halaman-${sheetOf(page)}`} className={lang === "en" ? "pd-toc-row pd-it" : "pd-toc-row"}>
            <span className="pd-toc-label">{label}</span>
            <span className="pd-toc-dots" aria-hidden="true" />
            <span className="pd-toc-num">{page}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function PhoneContents() {
  return (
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
  );
}
