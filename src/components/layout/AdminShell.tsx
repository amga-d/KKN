"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  LayoutDashboard,
  Library,
  Loader2,
  Lock,
  LogOut,
  Medal,
  Megaphone,
  Menu,
  MessageSquare,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { LangToggle, ThemeToggle } from "@/components/layout/Controls";
import { Button } from "@/components/ui/kit";
import { useProfile, useT } from "@/lib/providers";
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

export function AdminShell({ children }: { children: React.ReactNode }) {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const { user, profile, ready, signOut, update } = useProfile();
  const [open, setOpen] = useState(false);
  const [promoting, setPromoting] = useState(false);

  const items = NAV.map((n) => ({
    ...n,
    active: n.exact ? pathname === n.href : pathname.startsWith(n.href),
  }));

  // 1. Loading state
  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-paper">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-forest" size={32} />
          <p className="label-mono text-ink-faint">Memuat panel pengelola...</p>
        </div>
      </div>
    );
  }

  // 2. Unauthenticated state
  if (!user) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-paper p-5">
        <div className="paper-card w-full max-w-md p-8 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-forest bg-mint text-forest">
            <Lock size={28} />
          </div>
          <h1 className="d-md mt-6">Akses Pengelola</h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Halaman ini khusus untuk tim pengelola dan mentor Kampung Inggris Sardonoharjo. Silakan
            masuk terlebih dahulu.
          </p>
          <div className="mt-8 space-y-3">
            <Button
              size="lg"
              full
              onClick={() => router.push(`/masuk?next=${encodeURIComponent(pathname)}`)}
            >
              Masuk Sekarang
              <ArrowRight size={16} />
            </Button>
            <Link
              href="/"
              className="btn btn-ghost w-full py-2.5 text-sm text-ink-soft"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. Authenticated but non-admin role: Allow granting admin role for owner/developer
  const isAdminOrMentor = profile.role === "admin" || profile.role === "mentor";
  if (!isAdminOrMentor) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-paper p-5">
        <div className="paper-card w-full max-w-lg p-8">
          <div className="flex items-center gap-3 border-b border-edge pb-5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-terracotta/40 bg-terracotta/10 text-terracotta">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h1 className="d-sm">Hak Akses Terbatas</h1>
              <p className="label-mono mt-0.5 text-ink-faint">Peran saat ini: {profile.role || "learner"}</p>
            </div>
          </div>

          <div className="mt-5 space-y-3 text-sm leading-relaxed text-ink-soft">
            <p>
              Akun <strong>{profile.email}</strong> ({profile.name}) terdaftar sebagai peserta belajar.
            </p>
            <p>
              Jika Anda adalah pemilik atau administrator platform, Anda dapat mengaktifkan hak akses
              pengelola untuk akun ini.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-2.5">
            <Button
              size="lg"
              disabled={promoting}
              onClick={async () => {
                setPromoting(true);
                update({ role: "admin" });
                setPromoting(false);
              }}
            >
              {promoting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Mengaktifkan...
                </>
              ) : (
                <>
                  <CheckCircle2 size={16} />
                  Jadikan Akun Ini Admin
                </>
              )}
            </Button>
            <Link href="/belajar" className="btn btn-outline py-2.5 text-center text-sm">
              Kembali ke Aplikasi Belajar
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 4. Authenticated Admin View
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

        <div className="mt-4 flex items-center justify-between">
          <span className="label-mono inline-flex w-fit rounded-full border border-forest bg-yellow px-2.5 py-1 text-forest font-semibold uppercase tracking-wider text-[10px]">
            {profile.role === "admin" ? "ADMINISTRATOR" : "MENTOR"}
          </span>
          <span className="label-mono text-[11px] text-ink-faint truncate max-w-[120px]">
            {profile.name}
          </span>
        </div>

        <nav className="mt-6 flex-1 overflow-y-auto thin-scroll">
          <ul className="space-y-1">
            {items.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-[14px] font-medium transition-colors",
                    n.active
                      ? "border border-forest bg-mint text-forest font-semibold"
                      : "text-ink-soft hover:bg-paper-3 hover:text-ink",
                  )}
                >
                  <n.icon size={16} strokeWidth={2} />
                  {t(n.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-2 border-t border-edge pt-4">
          <Link
            href="/belajar"
            className="flex items-center gap-2 rounded-md border border-dashed border-edge px-3 py-2 text-xs text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            <ArrowUpRight size={14} />
            {t("admin.backToApp")}
          </Link>
          <div className="flex items-center gap-2">
            <LangToggle className="flex-1 justify-center" />
            <ThemeToggle />
            <button
              type="button"
              onClick={async () => {
                await signOut();
                router.push("/masuk");
              }}
              title={t("profile.signOut")}
              className="grid h-9 w-9 place-items-center rounded-md border border-edge text-terracotta transition-colors hover:border-terracotta hover:bg-terracotta/10"
            >
              <LogOut size={15} />
            </button>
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
