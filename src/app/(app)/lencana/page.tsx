"use client";

import { useState } from "react";
import { Check, Lock, X } from "lucide-react";
import { ProgressBar, Tag } from "@/components/ui/kit";
import { ACCENT_BG } from "@/components/ui/kit";
import { Squiggle } from "@/components/doodles/Sketches";
import { BADGES, type Badge } from "@/lib/data/badges";
import { useLang, useProfile, useT } from "@/lib/providers";
import { cn, tilt } from "@/lib/utils";

export default function BadgesPage() {
  const t = useT();
  const { lang } = useLang();
  const { profile } = useProfile();
  const [open, setOpen] = useState<Badge | null>(null);

  const visible = BADGES.filter((b) => b.scope === "all" || b.scope === profile.track);
  const owned = visible.filter((b) => profile.badges.includes(b.id));
  const locked = visible.filter((b) => !profile.badges.includes(b.id));

  return (
    <div className="mx-auto max-w-[760px] px-4 pt-6 pb-16 sm:px-6">
      <header>
        <h1 className="d-md">{t("badges.title")}</h1>
        <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink-soft">{t("badges.sub")}</p>
        <Squiggle className="mt-5 w-20 text-ink opacity-30" />

        <div className="mt-7">
          <div className="mb-2 flex items-baseline justify-between">
            <span className="label-mono text-ink-faint">{t("badges.owned")}</span>
            <span className="font-display text-lg font-extrabold">
              {owned.length}
              <span className="text-ink-faint">/{visible.length}</span>
            </span>
          </div>
          <ProgressBar value={owned.length} max={visible.length} tone="yellow" />
        </div>
      </header>

      {owned.length > 0 && (
        <section className="mt-10">
          <h2 className="label-mono mb-4 text-ink-faint">{t("badges.owned")}</h2>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {owned.map((b, i) => (
              <BadgeTile key={b.id} badge={b} owned index={i} onClick={() => setOpen(b)} lang={lang} />
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="label-mono mb-4 text-ink-faint">{t("badges.locked")}</h2>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {locked.map((b, i) => (
            <BadgeTile key={b.id} badge={b} owned={false} index={i} onClick={() => setOpen(b)} lang={lang} />
          ))}
        </ul>
      </section>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-end bg-forest/50 backdrop-blur-sm sm:place-items-center sm:p-5">
          <button className="absolute inset-0" onClick={() => setOpen(null)} aria-label={t("common.close")} />
          <div className="anim-sheet relative w-full rounded-t-[20px] border-t border-edge bg-paper p-6 sm:max-w-sm sm:rounded-[16px] sm:border">
            <button
              onClick={() => setOpen(null)}
              className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-md text-ink-faint hover:bg-paper-2"
              aria-label={t("common.close")}
            >
              <X size={18} />
            </button>

            <div className="flex flex-col items-center text-center">
              <span
                className={cn(
                  "grid h-24 w-24 place-items-center rounded-2xl border border-forest text-forest",
                  profile.badges.includes(open.id) ? ACCENT_BG[open.accent] : "bg-paper-2 text-ink-faint",
                )}
              >
                <open.icon size={44} strokeWidth={1.8} />
              </span>
              <h3 className="d-sm mt-5">{open.name[lang]}</h3>
              <p className="label-mono mt-2 text-ink-faint">{t("badges.howTo")}</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{open.howTo[lang]}</p>

              <div className="mt-6">
                {profile.badges.includes(open.id) ? (
                  <Tag accent="mint">
                    <Check size={12} className="mr-1 inline" /> {t("badges.owned")}
                  </Tag>
                ) : (
                  <Tag accent="yellow">
                    <Lock size={12} className="mr-1 inline" /> {t("badges.locked")}
                  </Tag>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BadgeTile({
  badge,
  owned,
  index,
  onClick,
  lang,
}: {
  badge: Badge;
  owned: boolean;
  index: number;
  onClick: () => void;
  lang: "id" | "jv";
}) {
  return (
    <li>
      <button
        onClick={onClick}
        className="flex w-full flex-col items-center"
        style={{ transform: `rotate(${tilt(index, 1.1)}deg)` }}
      >
        <span
          className={cn(
            "grid aspect-square w-full place-items-center rounded-xl border transition-transform active:scale-95",
            owned
              ? cn("border-forest text-forest", ACCENT_BG[badge.accent])
              : "border-dashed border-edge bg-paper-2 text-ink-faint",
          )}
        >
          <badge.icon size={30} strokeWidth={1.8} />
        </span>
        <span
          className={cn(
            "mt-2 block text-center text-[11px] leading-tight font-medium",
            !owned && "text-ink-faint",
          )}
        >
          {badge.name[lang]}
        </span>
      </button>
    </li>
  );
}
