import { ArrowUp, BookOpen } from "lucide-react";
import { sheetId } from "../_data/chapters";
import { Flower } from "./hero";

/*
 * The right-hand page facing the last sheet when the book lies open at its
 * end (flipbook only). A printed booklet ends on the inside of its back cover;
 * this page does that job, and offers the way back.
 */
export function EndPage() {
  return (
    <aside className="pd-end" aria-label="Akhir buku">
      <Flower className="pd-end-flower" />
      <div className="pd-end-body">
        <p className="pd-end-kicker">Selesai</p>
        <h2 className="pd-end-title">
          Terima kasih
          <br />
          sudah membaca
        </h2>
        <p className="pd-end-en" lang="en">
          Thank you for reading
        </p>
        <p className="pd-end-book" lang="en">
          Discovering The Hidden Gems of Sardonoharjo
        </p>
        <div className="pd-end-actions">
          <a href={`#${sheetId(1)}`} className="pd-cta pd-cta-solid">
            <ArrowUp aria-hidden="true" />
            Kembali ke sampul
          </a>
          <a href={`#${sheetId(3)}`} className="pd-cta" data-pd-contents="">
            <BookOpen aria-hidden="true" />
            Daftar isi
          </a>
        </div>
      </div>
      <p className="pd-end-credit">Font Soria oleh Bydani, lisensi CC BY-ND 4.0</p>
    </aside>
  );
}
