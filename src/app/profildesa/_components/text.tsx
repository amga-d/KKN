import type { CSSProperties } from "react";
import { STYLES, TEXT, type Block, type Style } from "../_data/text";
import { PHONE_BREAK_MAX, PHONE_ORDER, PHONE_PHOTO, PHONE_TALLEST } from "../_data/phone";
import { TEAM_LINES, TEAM_PAGE, TEAM_X } from "../_data/team";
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

export function family(s: Style) {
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

/** Type set below this size on an A4 page is unreadable once the page is phone-width. */
const FINE_PT = 30;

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
  if (n === TEAM_PAGE) return <TeamArt />;
  const page = TEXT[n];
  return (
    <svg
      className="pd-deco pd-text pd-d"
      viewBox={`0 0 ${PAGE_W} ${PAGE_H}`}
      preserveAspectRatio="none"
      focusable="false"
    >
      {page.blocks.map((blk, bi) => (
        <g
          key={bi}
          lang={blk.lang}
          // small print on a page that phones show as artwork is repeated readably below it
          data-fine={STYLES[blk.s].fs < FINE_PT && !blk.pn ? "" : undefined}
        >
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

/**
 * The team page on the artboard. Every line of the printed page is centred,
 * so the list is set centred on the same axis rather than glyph by glyph,
 * which lets it grow when credits are added.
 */
function TeamArt() {
  return (
    <svg
      className="pd-deco pd-text pd-d"
      viewBox={`0 0 ${PAGE_W} ${PAGE_H}`}
      preserveAspectRatio="none"
      focusable="false"
    >
      {TEAM_LINES.map((ln, i) => (
        <text key={i} x={TEAM_X} y={ln.b} textAnchor="middle" style={svgStyle(ln.style)}>
          {ln.text}
        </text>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ phone */

type Photo = { img: string; r: number };
type PhoneItem = { kind: "text"; blk: Block; text: string } | { kind: "photos"; photos: Photo[] };

/** A paragraph the PDF split across text boxes continues when it stops mid-sentence. */
function continues(prev: { blk: Block; text: string }, next: Block) {
  return (
    prev.blk.k === "body" &&
    next.k === "body" &&
    STYLES[prev.blk.s].i === STYLES[next.s].i &&
    !/[.!?:;"”’)]\s*$/.test(prev.text)
  );
}

/** The page's reading order for phones: corrected order, rejoined paragraphs, paired photos. */
function phoneItems(n: number): PhoneItem[] {
  const page = TEXT[n];
  const order = PHONE_ORDER[n];
  const flow = order ? order.map((i) => page.flow[i]) : page.flow;
  const items: PhoneItem[] = [];
  for (const it of flow) {
    const prev = items[items.length - 1];
    if ("img" in it) {
      // two portrait photos in a row sit side by side instead of filling two screens
      if (prev?.kind === "photos" && prev.photos.length === 1 && prev.photos[0].r < 1 && it.r < 1) {
        prev.photos.push(it);
      } else {
        items.push({ kind: "photos", photos: [it] });
      }
      continue;
    }
    const blk = page.blocks[it.b];
    if (prev?.kind === "text" && continues(prev, blk)) {
      prev.text = `${prev.text} ${blk.m}`;
    } else {
      items.push({ kind: "text", blk, text: blk.m });
    }
  }
  return items;
}

/** The page as a readable phone column: paragraphs and photos in reading order. */
export function PhoneFlow({ n }: { n: number }) {
  const folio = TEXT[n].blocks.find((b) => b.pn);
  return (
    <div className="pd-m pd-flow">
      {phoneItems(n).map((item, i) =>
        item.kind === "photos" ? (
          <Photos key={i} photos={item.photos} />
        ) : (
          // the page's own hidden <h1> carries the booklet title, so display type is <h2> here
          <FlowBlock key={i} blk={item.blk} text={item.text} tag={item.blk.k === "display" ? "h2" : "p"} />
        ),
      )}
      {folio && <p className="pd-folio">{folio.m}</p>}
    </div>
  );
}

function Photos({ photos }: { photos: Photo[] }) {
  if (photos.length === 2) {
    return (
      <div className="pd-bleed pd-pair">
        {photos.map((p) => (
          <PhonePhoto key={p.img} file={p.img} alt="" ratio={p.r} sizes="50vw" />
        ))}
      </div>
    );
  }
  const [p] = photos;
  const opt = PHONE_PHOTO[p.img] ?? {};
  return (
    <PhonePhoto
      file={p.img}
      alt=""
      ratio={opt.keep ? p.r : Math.max(p.r, PHONE_TALLEST)}
      position={opt.pos}
      bleed
    />
  );
}

/** An English paragraph that translates the Indonesian one beside it. */
export const isTranslation = (blk: Block) => blk.lang === "en" && blk.k === "body" && blk.al !== "c";

/** Phone type for one block, from the design's own style for it. */
export function phoneStyle(blk: Block, text: string): CSSProperties {
  const s = STYLES[blk.s];
  const keepBreaks = !!blk.br && text.split("\n").every((line) => line.length <= PHONE_BREAK_MAX);
  // the booklet sets most translations in italic but not all; on a phone they are all set alike
  const italic = s.i || isTranslation(blk);
  return {
    fontFamily: italic && s.f === "inter" ? "var(--pd-italic)" : family(s),
    // hairline weights from the print file thin out on a phone screen
    fontWeight: s.f === "inter" ? Math.max(s.w, 400) : s.w,
    fontStyle: italic ? "italic" : undefined,
    color: blk.mc ?? s.c,
    textAlign: blk.al === "c" ? "center" : blk.al === "r" && keepBreaks ? "right" : undefined,
    whiteSpace: keepBreaks ? "pre-line" : undefined,
    "--fs-pt": s.fs,
  } as CSSProperties;
}

export function FlowBlock({
  blk,
  text = blk.m,
  tag: Tag,
  className,
}: {
  blk: Block;
  text?: string;
  tag: "h2" | "h3" | "p";
  className?: string;
}) {
  const keepBreaks = !!blk.br && text.split("\n").every((line) => line.length <= PHONE_BREAK_MAX);
  return (
    <Tag
      lang={blk.lang}
      data-it={STYLES[blk.s].i ? "" : undefined}
      data-tr={isTranslation(blk) ? "" : undefined}
      className={className ? `pd-k-${blk.k} ${className}` : `pd-k-${blk.k}`}
      style={phoneStyle(blk, text)}
    >
      {keepBreaks ? text : text.replace(/\n/g, " ")}
    </Tag>
  );
}
