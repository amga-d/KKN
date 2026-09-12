import type { CSSProperties } from "react";
import { STYLES, TEXT, type Block, type Style } from "../_data/text";
import { PAGE_H, PAGE_W } from "./geom";
import { PhonePhoto } from "./photo";

/*
 * The booklet's text, rendered twice from the same data:
 *
 *  - TextArt (tablet and up): an SVG over the page artwork in which every
 *    character sits at its exact position and baseline from the PDF, so line
 *    breaks, justification and spacing are identical to the design. It is real
 *    text: selectable, searchable and read by screen readers.
 *  - PhoneFlow (phones): the same paragraphs as ordinary HTML, in reading
 *    order, at readable sizes, with the page's photos between them.
 *
 * Only one of the two is displayed at a time (display:none hides the other
 * from screen readers too), so the text is never announced twice.
 */

const FAMILY = {
  inter: "var(--pd-sans)",
  soria: "var(--pd-display)",
  caveat: "var(--pd-hand)",
} as const;

function family(s: Style) {
  return s.f === "inter" && s.i ? "var(--pd-italic)" : FAMILY[s.f];
}

function svgStyle(s: Style, fill?: string): CSSProperties {
  return {
    fontFamily: family(s),
    fontSize: `${s.fs}px`,
    fontWeight: s.w,
    fontStyle: s.i ? "italic" : "normal",
    letterSpacing: s.ls ? `${s.ls}px` : undefined,
    fill: fill ?? s.c,
  };
}

/** One paragraph's lines; `fill` redraws them in a single colour (heading shadows). */
function Lines({ blk, fill }: { blk: Block; fill?: string }) {
  return (
    <>
      {blk.lines.map((ln, li) => (
        <text key={li} y={ln.b} style={svgStyle(STYLES[ln.s], fill)}>
          {ln.w.map(([x, t, s], wi) => (
            <tspan
              key={wi}
              x={Array.isArray(x) ? x.join(" ") : x}
              style={s !== undefined && fill === undefined ? svgStyle(STYLES[s]) : undefined}
            >
              {wi < ln.w.length - 1 ? `${t} ` : t}
            </tspan>
          ))}
        </text>
      ))}
    </>
  );
}

/** The page's words, exactly where the PDF puts them. Tablet and up. */
export function TextArt({ n }: { n: number }) {
  const page = TEXT[n];
  return (
    <svg
      className="pd-deco pd-text pd-d"
      viewBox={`0 0 ${PAGE_W} ${PAGE_H}`}
      preserveAspectRatio="none"
      focusable="false"
    >
      {page.blocks.map((blk, bi) => (
        <g key={bi} lang={blk.lang}>
          {/* drop-shadow copies the design draws behind some headings */}
          {blk.ec?.map(([dx, dy, c], ei) => (
            <g key={ei} aria-hidden="true" transform={`translate(${dx} ${dy})`} style={{ userSelect: "none" }}>
              <Lines blk={blk} fill={c} />
            </g>
          ))}
          {blk.fo ? (
            <g transform={`translate(${blk.fo[0]} ${blk.fo[1]})`}>
              <Lines blk={blk} />
            </g>
          ) : (
            <Lines blk={blk} />
          )}
        </g>
      ))}
    </svg>
  );
}

/** The page as a readable phone column: paragraphs and photos in reading order. */
export function PhoneFlow({ n }: { n: number }) {
  const page = TEXT[n];
  return (
    <div className="pd-m pd-flow">
      {page.flow.map((item, i) => {
        if ("img" in item) {
          return <PhonePhoto key={i} file={item.img} alt="" ratio={item.r} bleed />;
        }
        const blk = page.blocks[item.b];
        // the page's own hidden <h1> carries the booklet title, so display type is <h2> here
        return <FlowBlock key={i} blk={blk} tag={blk.k === "display" ? "h2" : "p"} />;
      })}
    </div>
  );
}

function FlowBlock({ blk, tag: Tag }: { blk: Block; tag: "h2" | "p" }) {
  const s = STYLES[blk.s];
  const style = {
    fontFamily: family(s),
    fontWeight: s.w,
    fontStyle: s.i ? "italic" : undefined,
    color: blk.mc ?? s.c,
    textAlign: blk.al === "c" ? "center" : blk.al === "r" ? "right" : undefined,
    // centred and right-aligned text (names, signatures, credits) keeps its line breaks
    whiteSpace: blk.br ? "pre-line" : undefined,
    "--fs-pt": s.fs,
  } as CSSProperties;
  return (
    <Tag lang={blk.lang} className={`pd-k-${blk.k}`} style={style}>
      {blk.m}
    </Tag>
  );
}
