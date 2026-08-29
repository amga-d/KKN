"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookA,
  Flame,
  Gamepad2,
  Medal,
  Repeat2,
  Route,
  Settings,
  Star,
  Trophy,
  User,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/layout/Logo";
import { LangToggle, ThemeToggle } from "@/components/layout/Controls";
import { useProfile, useT } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn } from "@/lib/utils";

/** Desktop rail shows everything; the phone tab bar keeps the five core
 *  destinations and reaches the rest through the shortcut strip on /belajar. */
const NAV = [
  { href: "/belajar", key: "app.learn" as StringKey, icon: Route, tab: true },
  { href: "/kamus", key: "nav.dictionary" as StringKey, icon: BookA, tab: false },
  { href: "/latihan", key: "latihan.title" as StringKey, icon: Repeat2, tab: false },
  { href: "/game", key: "app.games" as StringKey, icon: Gamepad2, tab: true },
  { href: "/lencana", key: "app.badges" as StringKey, icon: Medal, tab: true },
  { href: "/peringkat", key: "app.rank" as StringKey, icon: Trophy, tab: true },
  { href: "/pengaturan", key: "set.title" as StringKey, icon: Settings, tab: false },
  { href: "/profil", key: "app.profile" as StringKey, icon: User, tab: true },
];

const TABS = NAV.filter((n) => n.tab);

export function AppShell({ children }: { children: React.ReactNode }) {
  const t = useT();
  const pathname = usePathname();
  const { profile } = useProfile();

  return (
    <div className="min-h-dvh lg:flex">
      {/* ---------- desktop rail ---------- */}
      <aside className="sticky top-0 hidden h-dvh w-[248px] shrink-0 flex-col border-r border-edge bg-paper-2 p-5 lg:flex">
        <Logo className="mb-8" />

        <nav className="flex-1">
          <ul className="space-y-1">
            {NAV.map((n) => {
              const active = pathname.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2.5 text-[15px] font-medium transition-colors",
                      active
                        ? "border border-forest bg-mint text-forest"
                        : "text-ink-soft hover:bg-paper-3 hover:text-ink",
                    )}
                  >
                    <n.icon size={18} strokeWidth={2} />
                    {t(n.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-3">
          <div className="paper-card flex items-center justify-between p-3">
            <StatChip icon={<Flame size={15} />} value={profile.streak} accent="terracotta" />
            <StatChip icon={<Star size={15} />} value={profile.xp} accent="yellow" />
          </div>
          <div className="flex items-center gap-2">
            <LangToggle className="flex-1 justify-center" />
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {/* ---------- mobile top bar ---------- */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-edge bg-paper/95 backdrop-blur lg:hidden">
          <div className="flex items-center gap-3 px-4 py-3">
            <Link href="/belajar" aria-label="Ngomong!">
              <LogoMark size={34} />
            </Link>
            <div className="ml-auto flex items-center gap-2">
              <StatChip icon={<Flame size={14} />} value={profile.streak} accent="terracotta" />
              <StatChip icon={<Star size={14} />} value={profile.xp} accent="yellow" />
              <ThemeToggle className="h-8 w-8" />
            </div>
          </div>
        </header>

        <main className="flex-1 pb-24 lg:pb-0">{children}</main>

        {/* ---------- mobile tab bar ---------- */}
        <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-edge bg-paper/97 backdrop-blur lg:hidden">
          <ul className="flex" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
            {TABS.map((n) => {
              const active = pathname.startsWith(n.href);
              return (
                <li key={n.href} className="flex-1">
                  <Link
                    href={n.href}
                    className={cn(
                      "flex flex-col items-center gap-1 py-2.5 transition-colors",
                      active ? "text-ink" : "text-ink-faint",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-8 w-12 place-items-center rounded-full transition-colors",
                        active && "bg-yellow text-forest",
                      )}
                    >
                      <n.icon size={19} strokeWidth={active ? 2.4 : 2} />
                    </span>
                    <span className="text-[10px] font-medium">{t(n.key)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

function StatChip({
  icon,
  value,
  accent,
}: {
  icon: React.ReactNode;
  value: number;
  accent: "terracotta" | "yellow";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-sm font-semibold",
        accent === "terracotta" ? "border-terracotta/40 text-terracotta" : "border-edge text-ink",
      )}
    >
      {icon}
      {value.toLocaleString("id-ID")}
    </span>
  );
}
