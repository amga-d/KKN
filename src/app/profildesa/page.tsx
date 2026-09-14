import type { CSSProperties, ReactNode } from "react";
import { EndPage } from "./_components/end-page";
import { FlipController } from "./_components/flip";
import { Hero } from "./_components/hero";
import { PhoneContents } from "./_components/phone-contents";
import { CoverCredits, PhoneApproval, PhoneTeam } from "./_components/phone-pages";
import { Reader } from "./_components/reader";
import { Sheet } from "./_components/sheet";
import { PageZoom } from "./_components/zoom";

/*
 * /profildesa — "Discovering The Hidden Gems of Sardonoharjo", the village
 * profile booklet by Tim Profil Desa KKN 73 Tematik Kampung Inggris, as a web
 * page.
 *
 * The markup is the booklet's sheets in reading order, grouped the way paper
 * is: sheet 2 is the first left-hand page, and every later pair (3|4, 5|6 …
 * 31|32) is one leaf, printed front and back. Phones and the reading view
 * ignore the grouping (the wrappers are display: contents) and read straight
 * down; the flipbook on laptops uses it to turn the leaves. On laptops the
 * printed cover gives way to a landscape opening screen (Hero).
 */

const PAGE_COUNT = 32;

/** [front, back] of each leaf: 3|4, 5|6 … 31|32. */
const LEAVES: [number, number][] = Array.from({ length: (PAGE_COUNT - 2) / 2 }, (_, i) => [3 + i * 2, 4 + i * 2]);

/** Pages with a hand-built phone layout (see _data/phone.ts). */
const PHONE_PAGES: Partial<Record<number, ReactNode>> = {
  2: <PhoneApproval />,
  3: <PhoneContents />,
  32: <PhoneTeam />,
};

const page = (n: number, className?: string) => (
  <Sheet key={n} n={n} label={`Halaman ${n}`} className={className}>
    {PHONE_PAGES[n]}
  </Sheet>
);

export default function ProfilDesaPage() {
  return (
    <main className="pd-book">
      <h1 className="pd-sr">Discovering The Hidden Gems of Sardonoharjo</h1>
      <Reader />
      <PageZoom />
      <Hero />

      <div className="pd-cover">
        {page(1)}
        <CoverCredits />
      </div>

      <div className="pd-flip" data-leaves={LEAVES.length} style={{ "--leaves": LEAVES.length } as CSSProperties}>
        <div className="pd-stage">
          <div className="pd-spreadbox">
            {page(2, "pd-base-left")}
            {LEAVES.map(([front, back], i) => (
              <div
                key={front}
                className="pd-leaf"
                // before the controller runs, the first spread is already right: first leaf on top, far leaves undrawn
                style={{ zIndex: 10 + LEAVES.length - i } as CSSProperties}
                data-off={i > 2 ? "" : undefined}
              >
                {page(front, "pd-face pd-front")}
                {page(back, "pd-face pd-back")}
                <div className="pd-shade pd-shade-front" aria-hidden="true" />
                <div className="pd-shade pd-shade-back" aria-hidden="true" />
              </div>
            ))}
            <EndPage />
            <div className="pd-spine" aria-hidden="true" />
            <div className="pd-cast" aria-hidden="true" />
            <div className="pd-edge pd-edge-left" aria-hidden="true" />
            <div className="pd-edge pd-edge-right" aria-hidden="true" />
          </div>
          <FlipController />
        </div>
        {Array.from({ length: LEAVES.length + 1 }, (_, k) => (
          <span key={k} className="pd-snap" style={{ "--k": k } as CSSProperties} aria-hidden="true" />
        ))}
      </div>

      <p className="pd-credit">Font Soria oleh Bydani, lisensi CC BY-ND 4.0</p>
    </main>
  );
}
