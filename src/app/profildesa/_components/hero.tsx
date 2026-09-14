import Image from "next/image";
import { ArrowRight, BookOpen, ChevronDown } from "lucide-react";
import { sheetId } from "../_data/chapters";

/*
 * The opening screen on laptops and up: the booklet's cover set out in
 * landscape. Title and the village in three figures on the left; on the
 * right a collage of the places and people inside the book, in the booklet's
 * own motifs (the arch of a gate, polaroids with handwritten captions, the red
 * flower, the checkerboard). Phones and tablets keep the printed cover.
 *
 * Figures and wording come from the booklet: the village figures from its
 * "Sardonoharjo" page, the captions from its Candirejo pages, the credit from
 * its cover.
 *
 * The images load lazily on purpose: the section is display: none on phones
 * and tablets, and a lazy image that is never displayed is never downloaded.
 * On laptops the section is on screen at once, so they start immediately.
 * (Next's development build suggests eager loading for the arch photo; that
 * would make every phone download it for nothing.)
 */

const STATS: [string, string][] = [
  ["18", "Padukuhan"],
  ["986,5", "Hektare"],
  ["23.105", "Jiwa"],
];

export function Hero() {
  return (
    <section className="pd-hero" aria-labelledby="pd-hero-title">
      <div className="pd-hero-copy">
        <div className="pd-hero-top">
          <Image src="/profildesa/p01-b3.webp" alt="Universitas Islam Indonesia" width={177} height={212} unoptimized />
          <Image src="/profildesa/p01-b4.webp" alt="Kabupaten Sleman, Kalurahan Sardonoharjo" width={177} height={177} unoptimized />
          <span className="pd-hero-kicker">KKN 73 · Tematik Kampung Inggris</span>
        </div>

        <p className="pd-hero-pre" lang="en">
          Discovering the
          <br />
          Hidden Gems of
        </p>
        <h2 id="pd-hero-title" className="pd-hero-title">
          Sardonoharjo
        </h2>

        <p className="pd-hero-lead">
          Kalurahan di Kecamatan Ngaglik, Kabupaten Sleman, Daerah Istimewa Yogyakarta — tempat sejarah, tradisi, dan
          warga yang guyub bertemu.
        </p>
        <p className="pd-hero-lead-en" lang="en">
          A village in Ngaglik District, Sleman Regency, Special Region of Yogyakarta.
        </p>

        <dl className="pd-hero-stats">
          {STATS.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="pd-hero-actions">
          <a href={`#${sheetId(4)}`} className="pd-cta pd-cta-solid">
            Mulai membaca
            <ArrowRight aria-hidden="true" />
          </a>
          <a href={`#${sheetId(3)}`} className="pd-cta" data-pd-contents="">
            <BookOpen aria-hidden="true" />
            Daftar isi
          </a>
        </div>

        <p className="pd-hero-credit" lang="en">
          Written by Tim Profil Desa KKN 73 Tematik Kampung Inggris — for Sardonoharjo Village enjoyers
        </p>
      </div>

      <div className="pd-hero-art" aria-hidden="true">
        <div className="pd-hero-disc" />
        <figure className="pd-hero-arch">
          <Image src="/profildesa/p21-1.webp" alt="" fill unoptimized fetchPriority="high" sizes="32vw" />
        </figure>
        <Flower className="pd-hero-flower" />
        <figure className="pd-polaroid pd-hero-group">
          <span className="pd-polaroid-img">
            <Image src="/profildesa/p30-f1.webp" alt="" fill unoptimized sizes="320px" />
          </span>
          <figcaption>Guyub, begitulah kami</figcaption>
        </figure>
        <figure className="pd-polaroid pd-hero-gate">
          <span className="pd-polaroid-img">
            <Image src="/profildesa/p20-1.webp" alt="" fill unoptimized sizes="220px" />
          </span>
          <figcaption>Candirejo</figcaption>
        </figure>
        <div className="pd-hero-checker" />
      </div>

      <a href={`#${sheetId(2)}`} className="pd-hero-cue">
        <span className="pd-cue-book">Gulir untuk membuka buku</span>
        <span className="pd-cue-read">Gulir untuk mulai membaca</span>
        <ChevronDown aria-hidden="true" />
      </a>
    </section>
  );
}

/** The booklet's eight-petalled flower. */
export function Flower({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d="M0 -8 C 16 -34, 15 -74, 0 -98 C -15 -74, -16 -34, 0 -8 Z" transform={`rotate(${i * 45})`} />
      ))}
      <circle r="9" />
    </svg>
  );
}
