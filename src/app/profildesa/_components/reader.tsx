"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, BookOpen, Columns2, TextAlignStart, X } from "lucide-react";
import { CHAPTERS, MAIN_CHAPTERS, SHEET_COUNT, chapterOf, sheetId, type Chapter } from "../_data/chapters";
import { flipActive, flipProgress, glideToSpread, leftOf, onBookCover, spreadOf, spreadY } from "./flip-geometry";

/*
 * The reading chrome around the booklet: where you are, how far you have
 * read, and a way to jump anywhere.
 *
 *  - Wide screens: a slim bar across the top, always there, with a switch
 *    between the booklet's pages ("Buku") and a reading column ("Baca").
 *  - Phones: a pill at the bottom, in reach of a thumb. It steps aside while
 *    you scroll down to read and comes back the moment you scroll up, and it
 *    stays out of the way while the cover is on screen.
 *
 * Every in-page link to a sheet (the contents page, the cover's buttons, the
 * menu) goes through here, so all jumps scroll the same smooth way. In the
 * flipbook a jump scrolls to the spread that shows the sheet, so the pages
 * turn on the way there.
 */

const PHONE = "(max-width: 767.98px)";
const PREFIX = "#halaman-";
const VIEW_KEY = "pd-view";

/** "book": the booklet's own pages and spreads. "read": the reflowed reading column. */
type View = "book" | "read";

function storedView(): View {
  try {
    return window.localStorage.getItem(VIEW_KEY) === "read" ? "read" : "book";
  } catch {
    return "book";
  }
}

/** The sheet being read: the one crossing a line 40% down the screen. */
function sheetInView(): HTMLElement | null {
  const line = window.innerHeight * 0.4;
  for (const el of document.querySelectorAll<HTMLElement>("[data-pd-page]")) {
    const r = el.getBoundingClientRect();
    if (r.top <= line && r.bottom > line) return el;
  }
  return null;
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The sheet the reader is at, in whichever layout is showing; null on the opening screen. */
function currentPlace(): number | null {
  if (flipActive()) return onBookCover() ? null : leftOf(Math.round(flipProgress()));
  const el = sheetInView();
  return el ? Number(el.dataset.pdPage) : null;
}

/** Bring a sheet to the top of the screen (in the flipbook: open the spread that shows it). */
function scrollToSheet(n: number, behavior: ScrollBehavior) {
  if (flipActive()) {
    // animated jumps turn the pages on the way; instant ones (view switches) just open the spread
    if (behavior === "smooth") glideToSpread(n <= 1 ? -1 : spreadOf(n));
    else window.scrollTo({ top: n <= 1 ? 0 : spreadY(spreadOf(n)), behavior: "auto" });
  } else if (n <= 1) {
    window.scrollTo({ top: 0, behavior });
  } else {
    document.getElementById(sheetId(n))?.scrollIntoView({ behavior, block: "start" });
  }
}

/** True while the landscape opening screen (laptops) fills the reading line. */
function heroInView(): boolean {
  const hero = document.querySelector<HTMLElement>(".pd-hero");
  if (!hero || hero.offsetParent === null) return false;
  return hero.getBoundingClientRect().bottom > window.innerHeight * 0.4;
}

export function Reader() {
  const [sheet, setSheet] = useState(1);
  const [onCover, setOnCover] = useState(true);
  const [tucked, setTucked] = useState(false);
  const [phone, setPhone] = useState(false);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("book");
  const [flipping, setFlipping] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  // after a jump the page scrolls down on its own; that is not the reader asking to hide the bar
  const calmUntil = useRef(0);

  const chapter = chapterOf(sheet);

  const go = useCallback((n: number) => {
    calmUntil.current = performance.now() + 1400;
    setTucked(false);
    scrollToSheet(n, reducedMotion() ? "auto" : "smooth");
    history.replaceState(null, "", n <= 1 ? window.location.pathname : `#${sheetId(n)}`);
  }, []);

  const closeMenu = useCallback(() => {
    dialog.current?.close();
    setOpen(false);
  }, []);

  /** Switch views without losing the reader's place: the sheet being read stays on screen. */
  const applyView = useCallback((next: View) => {
    const root = document.querySelector<HTMLElement>(".pd-root");
    setView(next);
    if (!root || root.dataset.view === next) return;
    const place = window.scrollY > 0 ? currentPlace() : null;
    root.dataset.view = next;
    if (place) scrollToSheet(place, "auto");
  }, []);

  const chooseView = (next: View) => {
    try {
      window.localStorage.setItem(VIEW_KEY, next);
    } catch {
      /* private mode: the choice lasts for this visit */
    }
    applyView(next);
  };

  // phone or wide layout; phones always read the reflowed column
  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const sync = () => {
      setPhone(mq.matches);
      applyView(mq.matches ? "read" : storedView());
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [applyView]);

  // which sheet is being read: the first of those crossing a band just above the middle of
  // the screen (in a two-page spread both pages cross it; the left-hand one is reported)
  useEffect(() => {
    const crossing = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const n = Number((e.target as HTMLElement).dataset.pdPage);
          if (e.isIntersecting) crossing.add(n);
          else crossing.delete(n);
        }
        // in the flipbook every page sits on the same stage; the scroll position says where the reader is
        if (crossing.size && !flipActive() && !heroInView()) setSheet(Math.min(...crossing));
      },
      { rootMargin: "-38% 0px -60% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-pd-page]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // reading progress, cover detection and the phone pill's hide-on-scroll
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;

      // measured on screen, not by offsetTop: a sheet's offset parent changes while its spread animates
      const cover = document.getElementById(sheetId(1))?.getBoundingClientRect();
      setOnCover(cover ? cover.top + cover.height * 0.7 > 0 : false);

      const book = flipActive();
      setFlipping(book);
      if (book) setSheet(onBookCover() ? 1 : leftOf(Math.round(flipProgress())));
      else if (heroInView()) setSheet(1);

      if (performance.now() < calmUntil.current) {
        setTucked(false);
      } else if (y > last + 10) {
        setTucked(true);
      } else if (y < last - 10) {
        setTucked(false);
      }
      if (Math.abs(y - last) > 10) last = y;
      // at the very end there is nothing left to read past: bring the pill back
      if (y >= max - 4) setTucked(false);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // in-page links to sheets, and anything marked to open the contents menu
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target instanceof Element ? e.target : null;
      const opener = target?.closest("[data-pd-contents]");
      if (opener) {
        e.preventDefault();
        setOpen(true);
        return;
      }
      const link = target?.closest<HTMLAnchorElement>(`a[href^="${PREFIX}"]`);
      if (!link) return;
      const n = Number(link.getAttribute("href")!.slice(PREFIX.length));
      if (!Number.isInteger(n) || n < 1 || n > SHEET_COUNT) return;
      e.preventDefault();
      closeMenu();
      // let the dialog release the page before scrolling it
      requestAnimationFrame(() => go(n));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [go, closeMenu]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
  }, [open]);

  const pillAway = phone && (onCover || tucked) && !open;
  // an open book shows two pages at once
  const pageLabel = flipping && sheet >= 2 && sheet < SHEET_COUNT ? `${sheet}–${sheet + 1}` : String(sheet);

  return (
    <>
      <div className="pd-progress" data-cover={phone && onCover ? "" : undefined} aria-hidden="true">
        <span ref={progress} />
      </div>

      <div className="pd-bar" data-away={pillAway ? "" : undefined} inert={pillAway}>
        <a className="pd-bar-brand" href={`${PREFIX}1`}>
          Profil Desa <span>Sardonoharjo</span>
        </a>
        <div className="pd-view" role="group" aria-label="Tampilan halaman">
          <button type="button" aria-pressed={view === "book"} onClick={() => chooseView("book")}>
            <Columns2 aria-hidden="true" />
            Buku
          </button>
          <button type="button" aria-pressed={view === "read"} onClick={() => chooseView("read")}>
            <TextAlignStart aria-hidden="true" />
            Baca
          </button>
        </div>
        <button
          type="button"
          className="pd-bar-now"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          <BookOpen aria-hidden="true" className="pd-bar-icon" />
          <span className="pd-bar-chapter">{chapter.title}</span>
          <span className="pd-bar-page" aria-label={`halaman ${pageLabel} dari ${SHEET_COUNT}`}>
            {pageLabel}
            <span aria-hidden="true">/{SHEET_COUNT}</span>
          </span>
        </button>
        <button type="button" className="pd-bar-top" aria-label="Kembali ke sampul" onClick={() => go(1)}>
          <ArrowUp aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={dialog}
        className="pd-dialog"
        aria-labelledby="pd-dialog-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu(); // a tap on the backdrop
        }}
      >
        <div className="pd-dialog-panel">
          <header className="pd-dialog-head">
            <div>
              <p className="pd-dialog-kicker">Profil Desa Sardonoharjo</p>
              <h2 id="pd-dialog-title" className="pd-dialog-title">
                Daftar Isi
              </h2>
            </div>
            <button type="button" className="pd-icon-btn" aria-label="Tutup daftar isi" onClick={closeMenu}>
              <X aria-hidden="true" />
            </button>
          </header>

          <nav className="pd-dialog-body" aria-label="Bab">
            <ul className="pd-pills">
              {CHAPTERS.filter((c) => c.minor && c.start < MAIN_CHAPTERS[0].start).map((c) => (
                <li key={c.start}>
                  <ChapterLink c={c} current={chapter} className="pd-pill" />
                </li>
              ))}
            </ul>

            <ol className="pd-chapters">
              {MAIN_CHAPTERS.map((c, i) => (
                <li key={c.start}>
                  <ChapterLink c={c} current={chapter} className="pd-chapter">
                    {c.cover && (
                      <span className="pd-chapter-thumb">
                        <Image src={`/profildesa/${c.cover}`} alt="" fill unoptimized sizes="72px" />
                      </span>
                    )}
                    <span className="pd-chapter-text">
                      <span className="pd-chapter-num">Bab {String(i + 1).padStart(2, "0")}</span>
                      <span className="pd-chapter-title">{c.title}</span>
                      {c.en && <span className="pd-chapter-en">{c.en}</span>}
                    </span>
                  </ChapterLink>
                </li>
              ))}
            </ol>

            <ul className="pd-pills">
              {CHAPTERS.filter((c) => c.minor && c.start > MAIN_CHAPTERS[0].start).map((c) => (
                <li key={c.start}>
                  <ChapterLink c={c} current={chapter} className="pd-pill" />
                </li>
              ))}
            </ul>
          </nav>

          <footer className="pd-dialog-foot">
            <span>
              Halaman {sheet} dari {SHEET_COUNT}
            </span>
            <span className="pd-dialog-meter" aria-hidden="true">
              <span style={{ width: `${(sheet / SHEET_COUNT) * 100}%` }} />
            </span>
          </footer>
        </div>
      </dialog>
    </>
  );
}

function ChapterLink({
  c,
  current,
  className,
  children,
}: {
  c: Chapter;
  current: Chapter;
  className: string;
  children?: ReactNode;
}) {
  const here = c === current;
  return (
    <a href={`${PREFIX}${c.start}`} className={className} aria-current={here ? "location" : undefined}>
      {children ?? c.title}
      {here && children && <span className="pd-now">sedang dibaca</span>}
    </a>
  );
}
