"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  LayoutDashboard,
  Library,
  Medal,
  Megaphone,
  Menu,
  MessageSquare,
  Settings,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { LangToggle, ThemeToggle } from "@/components/layout/Controls";
import { useT } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", key: "admin.dashboard" as StringKey, icon: LayoutDashboard, exact: true },
  { href: "/admin/pengguna", key: "admin.users" as StringKey, icon: Users },
  { href: "/admin/konten", key: "admin.content" as StringKey, icon: Library },
  { href: "/admin/lencana", key: "admin.badges" as StringKey, icon: Medal },
  { href: "/admin/pengumuman", key: "admin.announcements" as StringKey, icon: Megaphone },
  { href: "/admin/umpan-balik", key: "admin.feedback" as StringKey, icon: MessageSquare },
  { href: "/admin/laporan", key: "admin.reports" as StringKey, icon: BarChart3 },
  { href: "/admin/pengaturan", key: "admin.settings" as StringKey, icon: Settings },
];

/**
 * The operator console is intentionally a different *register* from the
 * learner app: denser rows, mono column headers, a grid-paper canvas rather
 * than ruled notebook paper. Same ink and cream, different job.
 */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items = NAV.map((n) => ({
    ...n,
    active: n.exact ? pathname === n.href : pathname.startsWith(n.href),
  }));

  return (
    <div className="min-h-dvh lg:flex">
      {/* ---------- sidebar ---------- */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-edge bg-paper-2 p-5 transition-transform lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between">
          <Logo href="/admin" />
          <button
            onClick={() => setOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-md border border-edge lg:hidden"
            aria-label={t("common.close")}
          >
            <X size={17} />
          </button>
        </div>

        <span className="label-mono mt-5 inline-flex w-fit rounded-full border border-forest bg-yellow px-2.5 py-1 text-forest">
          {t("admin.title")}
        </span>

        <nav className="mt-7 flex-1">
          <ul className="space-y-1">
            {items.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-[15px] font-medium transition-colors",
                    n.active
                      ? "border border-forest bg-mint text-forest"
                      : "text-ink-soft hover:bg-paper-3 hover:text-ink",
                  )}
                >
                  <n.icon size={17} strokeWidth={2} />
                  {t(n.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3">
          <Link
            href="/belajar"
            className="flex items-center gap-2 rounded-md border border-dashed border-edge px-3 py-2.5 text-sm text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            <ArrowUpRight size={15} />
            {t("admin.backToApp")}
          </Link>
          <div className="flex items-center gap-2">
            <LangToggle className="flex-1 justify-center" />
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {open && (
        <button
          className="fixed inset-0 z-40 bg-forest/40 backdrop-blur-[2px] lg:hidden"
          onClick={() => setOpen(false)}
          aria-label={t("common.close")}
        />
      )}

      {/* ---------- content ---------- */}
      <div className="paper-grid min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-edge bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
          <button
            onClick={() => setOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-md border border-edge"
            aria-label={t("nav.menu")}
          >
            <Menu size={18} />
          </button>
          <span className="font-display text-[17px] font-extrabold tracking-[0.02em]">
            {t("admin.title")}
          </span>
          <ThemeToggle className="ml-auto h-9 w-9" />
        </header>

        <main className="mx-auto max-w-[1180px] px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>
    </div>
  );
}

/** Shared page header for admin screens. */
export function AdminHead({
  title,
  sub,
  action,
}: {
  title: string;
  sub: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="d-md">{title}</h1>
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">{sub}</p>
      </div>
      {action}
    </header>
  );
}

/** Card surface used everywhere in the console. */
export function Panel({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("paper-card overflow-hidden", className)}>
      {title && (
        <div className="flex items-center justify-between gap-3 border-b border-edge px-5 py-3.5">
          <h2 className="label-mono text-ink-faint">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
