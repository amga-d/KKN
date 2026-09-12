import { PhoneContents } from "./_components/phone-contents";
import { Sheet } from "./_components/sheet";

/*
 * /profildesa — "Discovering The Hidden Gems of Sardonoharjo", the village
 * profile booklet by Tim Profil Desa KKN 73 Tematik Kampung Inggris, as a web
 * page. Laid out the way the printed booklet opens: the cover on its own, then
 * two-page spreads, then the back page on its own.
 */

const PAGE_COUNT = 32;

const SPREADS: number[][] = [
  [1],
  ...Array.from({ length: (PAGE_COUNT - 2) / 2 }, (_, i) => [2 + i * 2, 3 + i * 2]),
  [PAGE_COUNT],
];

export default function ProfilDesaPage() {
  return (
    <main className="pd-book">
      <h1 className="pd-sr">Discovering The Hidden Gems of Sardonoharjo</h1>
      {SPREADS.map((pages) => (
        <div key={pages[0]} className="pd-spread">
          {pages.map((n) => (
            <Sheet key={n} n={n} label={`Halaman ${n}`}>
              {n === 3 ? <PhoneContents /> : null}
            </Sheet>
          ))}
        </div>
      ))}
      <p className="pd-credit">Font Soria oleh Bydani, lisensi CC BY-ND 4.0</p>
    </main>
  );
}
