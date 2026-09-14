"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import { SHEET_COUNT, chapterOf, sheetId } from "../_data/chapters";
import { flipActive, spreadOf, spreadY } from "./flip-geometry";

/*
 * Reading a page up close, in the flipbook.
 *
 * The booklet's text is set glyph by glyph at its printed positions, fitted
 * around photos and ornaments, so it cannot simply be made larger inside the
 * book without breaking the page. Instead, clicking a page opens that page on
 * its own, much larger, over a dimmed book: the whole design scaled up, still
 * vector-sharp, scrolling if it is taller than the screen. Sizes step with
 * − / +, pages with ← / → or the side arrows, and closing reopens the book at
 * the spread of the page last read.
 *
 * The page shown is a copy of the book's own sheet, so every word and image is
 * exactly the book's; ids inside the copy are renamed so its clip paths and
 * masks do not collide with the original's.
 */

/** Sheet 1, the printed cover, is replaced by the opening screen on laptops. */
const FIRST = 2;
/** Page widths to read at, in CSS px, never wider than the screen allows. */
const LEVELS = [680, 860, 1040, 1240];
const DEFAULT_LEVEL = 1;
const SIDE_ROOM = 180;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function copySheet(n: number): HTMLElement | null {
  const source = document.getElementById(sheetId(n));
  if (!source) return null;
  const copy = source.cloneNode(true) as HTMLElement;
  copy.removeAttribute("id");
  copy.removeAttribute("data-pd-page");
  const renamed = new Map<string, string>();
  copy.querySelectorAll("[id]").forEach((el) => {
    const next = `${el.id}__zoom`;
    renamed.set(el.id, next);
    el.id = next;
  });
  if (renamed.size) {
    copy.querySelectorAll("*").forEach((el) => {
      for (const attr of Array.from(el.attributes)) {
        if (!attr.value.includes("#")) continue;
        const value = attr.value.replace(/#([\w.:-]+)/g, (match, id: string) =>
          renamed.has(id) ? `#${renamed.get(id)}` : match,
        );
        if (value !== attr.value) el.setAttributeNS(attr.namespaceURI, attr.name, value);
      }
    });
  }
  return copy;
}

export function PageZoom() {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [sheet, setSheet] = useState<number | null>(null);
  const [level, setLevel] = useState(DEFAULT_LEVEL);
  const [bookPageWidth, setBookPageWidth] = useState(1);
  const [screenWidth, setScreenWidth] = useState(0);
  const shown = useRef<number | null>(null);
  // closing because a link inside the page was followed: that link decides where to go
  const leavingByLink = useRef(false);

  const width = Math.min(LEVELS[level], Math.max(screenWidth - SIDE_ROOM, 320));
  const percent = Math.round((width / bookPageWidth) * 100);

  // a click on a page in the book opens it
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!flipActive() || e.defaultPrevented || e.button !== 0) return;
      const target = e.target instanceof Element ? e.target : null;
      if (!target || target.closest("a, button, dialog")) return;
      const page = target.closest<HTMLElement>(".pd-spreadbox [data-pd-page]");
      if (!page) return;
      const box = document.querySelector(".pd-spreadbox");
      setBookPageWidth(box ? box.getBoundingClientRect().width / 2 : 1);
      setScreenWidth(window.innerWidth);
      setSheet(Number(page.dataset.pdPage));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // put the chosen page in the reader
  useEffect(() => {
    const d = dialog.current;
    const h = holder.current;
    if (sheet === null || !d || !h) return;
    const copy = copySheet(sheet);
    if (!copy) return;
    const turning = shown.current !== null && d.open;
    h.replaceChildren(copy);
    shown.current = sheet;
    scroller.current?.scrollTo({ top: 0 });
    if (!d.open) {
      d.showModal();
      // focus the page itself, so the arrow and page keys scroll it straight away
      scroller.current?.focus({ preventScroll: true });
    }
    if (!reducedMotion()) {
      h.animate(
        turning
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [
              { opacity: 0, transform: "translateY(18px) scale(0.98)" },
              { opacity: 1, transform: "none" },
            ],
        { duration: turning ? 200 : 320, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
      );
    }
  }, [sheet]);

  // changing size keeps the same part of the page in view
  const ratio = useRef(0);
  const resizeBy = useCallback((delta: 1 | -1) => {
    const s = scroller.current;
    ratio.current = s && s.scrollHeight > 0 ? s.scrollTop / s.scrollHeight : 0;
    setLevel((l) => Math.min(Math.max(l + delta, 0), LEVELS.length - 1));
  }, []);
  useLayoutEffect(() => {
    const s = scroller.current;
    if (s) s.scrollTop = ratio.current * s.scrollHeight;
  }, [level]);

  useEffect(() => {
    const onResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const step = useCallback((dir: 1 | -1) => {
    setSheet((n) => (n === null ? n : Math.min(Math.max(n + dir, FIRST), SHEET_COUNT)));
  }, []);

  const onClose = () => {
    const last = shown.current;
    shown.current = null;
    setSheet(null);
    holder.current?.replaceChildren();
    // back in the book, open at the spread of the page last read
    if (!leavingByLink.current && last !== null && flipActive()) {
      window.scrollTo({ top: spreadY(spreadOf(last)), behavior: "instant" });
    }
    leavingByLink.current = false;
  };

  // keys work wherever focus is while the reader is open: a size button that becomes
  // disabled under the pointer drops focus to the page body, outside the dialog
  const isOpen = sheet !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        resizeBy(1);
      } else if (e.key === "-") {
        e.preventDefault();
        resizeBy(-1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, step, resizeBy]);

  return (
    <dialog
      ref={dialog}
      className="pd-zoom"
      aria-label={sheet === null ? "Halaman diperbesar" : `Halaman ${sheet}, diperbesar`}
      onClose={onClose}
      onClick={(e) => {
        const target = e.target instanceof Element ? e.target : null;
        if (target?.closest('a[href^="#halaman-"]')) {
          leavingByLink.current = true;
          dialog.current?.close();
        }
      }}
    >
      {sheet !== null && (
        <div className="pd-zoom-bar">
          <p className="pd-zoom-where">
            <strong>Halaman {sheet}</strong>
            <span> dari {SHEET_COUNT}</span>
            <span className="pd-zoom-chapter">{chapterOf(sheet).title}</span>
          </p>
          <div className="pd-zoom-size" role="group" aria-label="Ukuran halaman">
            <button type="button" aria-label="Perkecil" disabled={level === 0} onClick={() => resizeBy(-1)}>
              <Minus aria-hidden="true" />
            </button>
            <output aria-live="polite">{percent}%</output>
            <button
              type="button"
              aria-label="Perbesar"
              disabled={level === LEVELS.length - 1 || LEVELS[level + 1] > screenWidth - SIDE_ROOM + 1}
              onClick={() => resizeBy(1)}
            >
              <Plus aria-hidden="true" />
            </button>
          </div>
          <button type="button" className="pd-zoom-close" onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
            <span>Kembali ke buku</span>
          </button>
        </div>
      )}

      <div
        ref={scroller}
        className="pd-zoom-scroll"
        tabIndex={-1}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close(); // the dim area around the page
        }}
      >
        <div ref={holder} className="pd-zoom-page" style={{ "--zoom-w": `${width}px` } as CSSProperties} />
      </div>

      {sheet !== null && (
        <>
          <button
            type="button"
            className="pd-zoom-turn pd-zoom-prev"
            aria-label="Halaman sebelumnya"
            disabled={sheet <= FIRST}
            onClick={() => step(-1)}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="pd-zoom-turn pd-zoom-next"
            aria-label="Halaman berikutnya"
            disabled={sheet >= SHEET_COUNT}
            onClick={() => step(1)}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </>
      )}
    </dialog>
  );
}
