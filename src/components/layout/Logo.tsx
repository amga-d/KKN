import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Brand: "Ngomong!" — Javanese/Indonesian for "speak up!".
 * The mark is a hand-drawn speech bubble with a spark, stamped into a
 * highlighter-yellow square so it reads like a sticker on a notebook cover.
 */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-[10px] bg-yellow text-forest",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        width={size * 0.68}
        height={size * 0.68}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 9h24v18H19l-8 6v-6H8z" />
        <path d="M16 17h.5M22 17h.5M28 17h.5" />
      </svg>
    </span>
  );
}

export function Logo({
  href = "/",
  compact = false,
  className,
}: {
  href?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("group flex items-center gap-2.5", className)}>
      <LogoMark size={compact ? 32 : 38} />
      <span className="leading-none">
        <span className="block font-display text-[19px] font-extrabold tracking-[0.02em] text-ink">
          Ngomong!
        </span>
        {!compact && (
          <span className="label-mono mt-0.5 block text-ink-faint">sardonoharjo</span>
        )}
      </span>
    </Link>
  );
}
