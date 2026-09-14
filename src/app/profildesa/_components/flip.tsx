"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { flipActive, flipProgress, flipSection, glideToSpread, isGliding, restingSpread } from "./flip-geometry";

/*
 * Turns the book's pages as the reader scrolls.
 *
 * Each leaf is one sheet of paper: the right-hand page of a spread on its
 * front, the left-hand page of the next spread on its back. The leaf being
 * turned follows the scroll exactly, pivoting on the spine; the leaves either
 * side of it stay drawn so the pages underneath are ready, and every other
 * leaf is hidden so the browser skips drawing it.
 *
 * Only the leaf's own transform and a few overlay elements are written per
 * frame, directly, never inherited custom properties: a page holds thousands
 * of text nodes, and an inherited value would restyle every one of them on
 * every frame of the turn.
 *
 * A wheel gesture turns one page: a mouse-wheel notch, or a trackpad swipe
 * up, down or sideways. Trackpad momentum that keeps arriving after the turn
 * is ignored, so one swipe is one page, while a wheel rolled on keeps turning.
 * Arrow buttons and the left/right keys turn a page the same way. Touch
 * screens, the keyboard's own scrolling and the scrollbar use the browser's
 * scroll snapping instead, and turn the page under the finger.
 */

/** A wheel "notch" rather than a trackpad's stream of small deltas. */
const DISCRETE_DELTA = 50;
/** Quiet time that ends a trackpad gesture, momentum included. */
const GESTURE_GAP = 220;

export function FlipController() {
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [turned, setTurned] = useState(false);
  const last = useRef(-1);

  useEffect(() => {
    const flip = flipSection();
    const box = flip?.querySelector<HTMLElement>(".pd-spreadbox");
    if (!flip || !box) return;
    const leaves = [...flip.querySelectorAll<HTMLElement>(".pd-leaf")].map((el) => ({
      el,
      shades: [...el.querySelectorAll<HTMLElement>(".pd-shade")],
      turn: -1,
    }));
    const count = leaves.length;
    const cast = box.querySelector<HTMLElement>(".pd-cast");
    const edgeLeft = box.querySelector<HTMLElement>(".pd-edge-left");
    const edgeRight = box.querySelector<HTMLElement>(".pd-edge-right");
    let frame = 0;

    const render = () => {
      frame = 0;
      if (!flipActive()) {
        last.current = -1;
        return;
      }
      const p = flipProgress();
      if (p === last.current) return;
      last.current = p;

      const i = Math.min(Math.floor(p), count - 1); // the leaf in motion
      const t = p - i; // how far it has turned, 0..1
      const lift = Math.sin(t * Math.PI); // 0 at rest, 1 standing upright
      // about seven page widths away: deep enough to read as 3D, shallow enough that a page
      // standing upright stays close to the book's own height instead of spilling off screen
      const perspective = Math.round(box.offsetWidth * 3.5);
      leaves.forEach((leaf, j) => {
        const turn = j < i ? 1 : j > i ? 0 : t;
        const off = j < i - 1 || j > i + 2;
        leaf.el.toggleAttribute("data-off", off);
        leaf.el.toggleAttribute("data-moving", j === i && t > 0.001 && t < 0.999);
        // on top: the moving leaf, then whichever resting leaf is nearest the reader on each side
        leaf.el.style.zIndex = String(j === i ? 60 : j < i ? 10 + j : 10 + (count - j));
        if (off || turn === leaf.turn) return;
        leaf.turn = turn;
        leaf.el.style.transform = `perspective(${perspective}px) rotateY(${(-180 * turn).toFixed(2)}deg)`;
        const shade = j === i ? lift.toFixed(3) : "0";
        for (const el of leaf.shades) el.style.opacity = shade;
      });
      if (cast) cast.style.opacity = (lift * 0.9).toFixed(3);
      const read = p / count;
      if (edgeLeft) edgeLeft.style.width = `${(2 + read * 8).toFixed(1)}px`;
      if (edgeRight) edgeRight.style.width = `${(2 + (1 - read) * 8).toFixed(1)}px`;
      box.toggleAttribute("data-first", p < 1);
      box.toggleAttribute("data-last", p > count - 1);

      const rest = Math.round(p);
      setAtStart(rest === 0);
      setAtEnd(rest >= count);
      if (p > 0.35) setTurned(true);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    // a resize changes the perspective and the view switch the whole layout: redraw every leaf
    const redrawAll = () => {
      last.current = -1;
      for (const leaf of leaves) leaf.turn = -1;
      schedule();
    };
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", redrawAll);
    // the view switch changes data-view on the root
    const mo = new MutationObserver(redrawAll);
    const root = document.querySelector(".pd-root");
    if (root) mo.observe(root, { attributes: true, attributeFilter: ["data-view"] });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", redrawAll);
      mo.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // the wheel turns pages
  useEffect(() => {
    let lastEvent = 0;
    let gestureTurned = false;
    let sum = 0;
    const onWheel = (e: WheelEvent) => {
      // with a menu or the page reader open, the wheel belongs to them
      if (!flipActive() || e.ctrlKey || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      // the event's own time, not when it was handled: a busy frame must not split one swipe in two
      const now = e.timeStamp;
      const quiet = now - lastEvent > GESTURE_GAP;
      lastEvent = now;
      if (quiet) {
        gestureTurned = false;
        sum = 0;
      }
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const discrete = e.deltaMode !== 0 || Math.abs(delta) >= DISCRETE_DELTA;
      // a trackpad swipe turns once; its momentum is swallowed until the gesture ends
      if (gestureTurned && !discrete) return;
      // a wheel notch that arrives mid-turn waits for the page to land
      if (discrete && isGliding()) return;
      sum += delta;
      if (Math.abs(sum) < (discrete ? 1 : 24)) return;
      gestureTurned = true;
      turn(sum > 0 ? 1 : -1);
      sum = 0;
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  // left and right arrow keys turn the page
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!flipActive() || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector("dialog[open]")) return;
      const el = e.target instanceof HTMLElement ? e.target : null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        turn(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        turn(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        className="pd-turn pd-turn-prev"
        aria-label={atStart ? "Kembali ke sampul" : "Halaman sebelumnya"}
        onClick={() => turn(-1)}
      >
        <ChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        className="pd-turn pd-turn-next"
        aria-label="Halaman berikutnya"
        disabled={atEnd}
        onClick={() => turn(1)}
      >
        <ChevronRight aria-hidden="true" />
      </button>
      <p className="pd-flip-hint" data-gone={turned ? "" : undefined} aria-hidden="true">
        Gulir atau tekan <kbd>→</kbd> untuk membalik · klik halaman untuk memperbesar
      </p>
    </>
  );
}

/**
 * Turn one page forward or back. Pressed again while a page is still turning,
 * it heads one page further, so a quick run of presses flips several pages.
 * Back from the first spread closes the book onto the opening screen.
 */
function turn(dir: 1 | -1) {
  glideToSpread(restingSpread() + dir);
}
