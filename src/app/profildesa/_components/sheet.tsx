import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { ART, type ImgLayer } from "../_data/art";
import { PHONE_MODE } from "../_data/phone";
import { TEXT } from "../_data/text";
import { PAGE_H, PAGE_W } from "./geom";
import { PhoneFlow, TextArt } from "./text";
import { cn } from "@/lib/utils";

/*
 * Building blocks for the booklet pages.
 *
 * Geometry is written in the PDF's own points (595 x 842). On tablet and up
 * (.pd-abs in profildesa.css) it becomes percentages of the sheet, so every
 * page is the exact artboard at any width. On phones a page either keeps that
 * artboard (display-type pages) or flows as a readable column.
 */

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Place an element on the artboard, in points. */
export function at(x: number, y: number, w?: number, h?: number, extra?: CSSProperties): CSSProperties {
  const v: Vars = { "--x": `${(x / PAGE_W) * 100}%`, "--y": `${(y / PAGE_H) * 100}%` };
  if (w !== undefined) v["--w"] = `${(w / PAGE_W) * 100}%`;
  if (h !== undefined) v["--h"] = `${(h / PAGE_H) * 100}%`;
  return { ...v, ...extra };
}

/**
 * One A4 page. On tablet and up it draws the page's artwork exactly as the
 * PDF does (background, ornaments, cropped photos, in paint order) with every
 * word laid over it at its PDF position. On phones it either keeps that exact
 * artboard (pages whose type is all display-sized) or flows as a readable
 * column; `children` can add page-specific pieces to either.
 */
export function Sheet({
  n,
  label,
  className,
  children,
}: {
  n: number;
  label: string;
  className?: string;
  children?: ReactNode;
}) {
  const art = ART[n];
  const phone = PHONE_MODE[n] ?? TEXT[n].phone;
  return (
    <section
      id={`halaman-${n}`}
      data-pd-page={n}
      data-phone={phone}
      aria-label={label}
      className={cn("pd-sheet", className)}
      style={{ background: art.bg }}
    >
      <Artwork n={n} />
      <TextArt n={n} />
      {phone === "flow" && <PhoneFlow n={n} />}
      {children}
    </section>
  );
}

/**
 * The page's own drawing, tablet and up (and art-mode phone pages): vector
 * layers exported by MuPDF with the PDF's clips, masks and opacity intact,
 * interleaved in paint order with the photos. The SVG markup is generated at
 * build time from the booklet PDF (never from user input).
 */
function Artwork({ n }: { n: number }) {
  const art = ART[n];
  return (
    <div aria-hidden="true" className="pd-d">
      {art.layers.map((layer, i) =>
        layer.t === "svg" ? (
          <svg
            key={i}
            className="pd-deco"
            viewBox={`0 0 ${PAGE_W} ${PAGE_H}`}
            preserveAspectRatio="none"
            focusable="false"
            dangerouslySetInnerHTML={{ __html: layer.html }}
          />
        ) : (
          <Cropped key={i} layer={layer} priority={n <= 2} />
        ),
      )}
    </div>
  );
}

/**
 * A photo shown through its crop window, the way Figma placed it: the window
 * is the visible rectangle, and the full image sits at its own placement
 * inside it, so any part outside the window is clipped exactly as in the PDF.
 */
function Cropped({ layer, priority }: { layer: ImgLayer; priority: boolean }) {
  const [bx0, by0, bx1, by1] = layer.box;
  const [cx0, cy0, cx1, cy1] = layer.clip;
  const cw = cx1 - cx0;
  const ch = cy1 - cy0;
  if (cw <= 0 || ch <= 0) return null;
  return (
    <div className="pd-abs overflow-hidden" style={at(cx0, cy0, cw, ch)}>
      <div
        className="absolute"
        style={{
          left: `${((bx0 - cx0) / cw) * 100}%`,
          top: `${((by0 - cy0) / ch) * 100}%`,
          width: `${((bx1 - bx0) / cw) * 100}%`,
          height: `${((by1 - by0) / ch) * 100}%`,
        }}
      >
        <Image
          src={`/profildesa/${layer.file}`}
          alt=""
          fill
          unoptimized
          priority={priority}
          sizes="(min-width: 1280px) 700px, (min-width: 768px) 780px, 100vw"
          style={{ objectFit: "fill" }}
        />
      </div>
    </div>
  );
}
