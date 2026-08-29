"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Accent } from "@/lib/data/curriculum";

/* --------------------------------------------------------------------------
   Accent surfaces.
   These are FIXED brand colours — a sticky note stays mint in dark mode, the
   same way a real sticky note does not change colour when you turn the lamp
   off. Text on them is always Forest Ink, so the pairing never breaks.
   -------------------------------------------------------------------------- */

export const ACCENT_BG: Record<Accent, string> = {
  yellow: "bg-yellow",
  mint: "bg-mint",
  teal: "bg-teal",
  blush: "bg-blush",
  terracotta: "bg-terracotta",
};

export const ACCENT_SOFT: Record<Accent, string> = {
  yellow: "bg-yellow/25",
  mint: "bg-mint/30",
  teal: "bg-teal/30",
  blush: "bg-blush/30",
  terracotta: "bg-terracotta/20",
};

/* --------------------------------------------------------------------------
   Button
   -------------------------------------------------------------------------- */

type Variant = "primary" | "outline" | "ghost" | "accent";
type Size = "sm" | "md" | "lg";

const SIZES: Record<Size, string> = {
  sm: "text-sm px-3 py-2",
  md: "text-[15px] px-5 py-3",
  lg: "text-base px-7 py-4",
};

export function Button({
  variant = "primary",
  size = "md",
  accent = "mint",
  className,
  full,
  ...rest
}: ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  accent?: Accent;
  full?: boolean;
}) {
  return (
    <button
      className={cn(
        "btn",
        SIZES[size],
        variant === "primary" && "btn-primary",
        variant === "outline" && "btn-outline",
        variant === "ghost" && "btn-ghost",
        variant === "accent" && cn("border border-forest text-forest", ACCENT_BG[accent]),
        full && "w-full",
        className,
      )}
      {...rest}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  accent = "mint",
  className,
  full,
  ...rest
}: ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
  accent?: Accent;
  full?: boolean;
}) {
  return (
    <Link
      className={cn(
        "btn",
        SIZES[size],
        variant === "primary" && "btn-primary",
        variant === "outline" && "btn-outline",
        variant === "ghost" && "btn-ghost",
        variant === "accent" && cn("border border-forest text-forest", ACCENT_BG[accent]),
        full && "w-full",
        className,
      )}
      {...rest}
    />
  );
}

/* --------------------------------------------------------------------------
   Tag / eyebrow label
   -------------------------------------------------------------------------- */

export function Tag({
  children,
  accent = "yellow",
  icon,
  className,
}: {
  children: ReactNode;
  accent?: Accent;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-forest",
        ACCENT_BG[accent],
        className,
      )}
    >
      {icon}
      <span className="label-mono">{children}</span>
    </span>
  );
}

export function MonoLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("label-mono text-ink-faint", className)}>{children}</span>;
}

/* --------------------------------------------------------------------------
   Sticky note surface
   -------------------------------------------------------------------------- */

export function Sticky({
  accent = "mint",
  rotate = "0",
  className,
  children,
  as: As = "div",
}: {
  accent?: Accent;
  rotate?: string;
  className?: string;
  children: ReactNode;
  as?: "div" | "li" | "article";
}) {
  return (
    <As
      className={cn("sticky-note relative p-6", ACCENT_BG[accent], className)}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </As>
  );
}

/* --------------------------------------------------------------------------
   Progress
   -------------------------------------------------------------------------- */

export function ProgressBar({
  value,
  max = 100,
  className,
  tone = "ink",
}: {
  value: number;
  max?: number;
  className?: string;
  tone?: "ink" | "yellow" | "mint";
}) {
  const pct = Math.round((Math.min(value, max) / max) * 100) || 0;
  return (
    <div
      className={cn("h-2.5 w-full overflow-hidden rounded-full bg-paper-3", className)}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-500 ease-out",
          tone === "ink" && "bg-act",
          tone === "yellow" && "bg-yellow",
          tone === "mint" && "bg-mint",
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Stat block used on profile + admin
   -------------------------------------------------------------------------- */

export function Stat({
  label,
  value,
  hint,
  icon,
  accent,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  accent?: Accent;
}) {
  return (
    <div className="paper-card relative overflow-hidden p-4">
      {accent && (
        <span
          className={cn("absolute top-0 left-0 h-full w-1", ACCENT_BG[accent])}
          aria-hidden="true"
        />
      )}
      <div className="flex items-start justify-between gap-2">
        <p className="label-mono text-ink-faint">{label}</p>
        {icon && <span className="text-ink-faint">{icon}</span>}
      </div>
      <p className="mt-2 font-display text-2xl font-extrabold tracking-[0.02em]">{value}</p>
      {hint && <p className="mt-0.5 text-xs text-ink-soft">{hint}</p>}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Section heading used across marketing sections
   -------------------------------------------------------------------------- */

export function SectionHead({
  eyebrow,
  title,
  sub,
  align = "left",
  accent = "yellow",
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: string;
  align?: "left" | "center";
  accent?: Accent;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <Tag accent={accent} className="mb-4">
          {eyebrow}
        </Tag>
      )}
      <h2 className="d-md">{title}</h2>
      {sub && (
        <p className={cn("mt-4 text-[17px] leading-relaxed text-ink-soft", align === "center" && "mx-auto max-w-xl")}>
          {sub}
        </p>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Switch
   -------------------------------------------------------------------------- */

export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full border transition-colors",
        checked ? "border-forest bg-mint" : "border-edge bg-paper-3",
      )}
    >
      <span
        className={cn(
          "absolute top-[2px] rounded-full transition-transform",
          checked ? "translate-x-[23px] bg-forest" : "translate-x-[2px] bg-ink-faint",
        )}
        style={{ height: 18, width: 18 }}
      />
    </button>
  );
}
