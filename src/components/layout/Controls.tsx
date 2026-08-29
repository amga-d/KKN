"use client";

import { Moon, Sun } from "lucide-react";
import { useLang, useTheme } from "@/lib/providers";
import { LANGS } from "@/lib/i18n/dict";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={theme === "dark" ? "Mode terang" : "Mode gelap"}
      title={theme === "dark" ? "Mode terang" : "Mode gelap"}
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-md border border-edge text-ink-soft transition-colors hover:border-ink hover:text-ink",
        className,
      )}
    >
      {theme === "dark" ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
    </button>
  );
}

/** Two-state segmented control. Deliberately spells out ID / JV in mono —
 *  a globe icon would be ambiguous for a bilingual audience that reads both. */
export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={cn(
        "flex items-center overflow-hidden rounded-md border border-edge",
        className,
      )}
      role="group"
      aria-label="Bahasa"
    >
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          title={l.native}
          className={cn(
            "label-mono px-2.5 py-2 transition-colors",
            lang === l.code
              ? "bg-yellow text-forest"
              : "text-ink-faint hover:text-ink",
          )}
        >
          {l.code}
        </button>
      ))}
    </div>
  );
}
