"use client";

import type { ReactNode } from "react";
import { SiteNav } from "@/components/layout/SiteNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Tag } from "@/components/ui/kit";
import { Squiggle } from "@/components/doodles/Sketches";
import type { Accent } from "@/lib/data/curriculum";
import { cn } from "@/lib/utils";

/** Nav + footer wrapper for every public page other than the landing page. */
export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden">
      <SiteNav />
      <main className="flex-1 pt-24 sm:pt-28">{children}</main>
      <SiteFooter />
    </div>
  );
}

/**
 * Sub-page header. Sits on ruled paper and keeps the display headline
 * left-aligned, so inner pages never mimic the centred landing hero.
 */
export function PageHero({
  eyebrow,
  title,
  sub,
  accent = "yellow",
  aside,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: string;
  accent?: Accent;
  aside?: ReactNode;
}) {
  return (
    <section className="paper-ruled border-b border-edge">
      <div
        className={cn(
          "mx-auto max-w-[1200px] px-5 py-12 sm:py-16",
          Boolean(aside) && "flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between",
        )}
      >
        <div className="max-w-2xl">
          {eyebrow && (
            <Tag accent={accent} className="mb-5">
              {eyebrow}
            </Tag>
          )}
          <h1 className="d-lg text-balance">{title}</h1>
          {sub && (
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">{sub}</p>
          )}
          <Squiggle className="mt-6 w-20 text-ink opacity-30" />
        </div>
        {aside}
      </div>
    </section>
  );
}

/** Standard content section for public sub-pages. */
export function PageSection({
  children,
  tone = "paper",
  className,
  id,
}: {
  children: ReactNode;
  tone?: "paper" | "raised";
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "px-5 py-16 sm:py-20",
        tone === "raised" && "border-y border-edge bg-paper-2",
        className,
      )}
    >
      <div className="mx-auto max-w-[1200px]">{children}</div>
    </section>
  );
}
