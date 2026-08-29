"use client";

import { useMemo, useState } from "react";
import { Baby, Pin, Store, Users } from "lucide-react";
import { PageHero, PageSection, PublicShell } from "@/components/layout/PublicShell";
import { ACCENT_BG } from "@/components/ui/kit";
import { PaperScrap } from "@/components/doodles/Sketches";
import { ANNOUNCEMENTS, type Audience } from "@/lib/data/community";
import { useAnnouncementStore } from "@/lib/adminStore";
import { useLang, useT } from "@/lib/providers";
import { cn, formatDate } from "@/lib/utils";

const AUDIENCE_ICON = { all: Users, kids: Baby, umkm: Store } as const;

export default function AnnouncementsPage() {
  const t = useT();
  const { lang } = useLang();
  const { overrides, drafts } = useAnnouncementStore();
  const [filter, setFilter] = useState<Audience>("all");

  const rows = useMemo(() => {
    // 1. Seeded announcements with admin overrides applied
    const seeded = ANNOUNCEMENTS.map((a) => {
      const o = overrides[a.id] ?? {};
      return {
        id: a.id,
        title: {
          id: o.titleId ?? a.title.id,
          jv: o.titleJv ?? a.title.jv,
        },
        body: {
          id: o.bodyId ?? a.body.id,
          jv: o.bodyJv ?? a.body.jv,
        },
        date: a.date,
        audience: a.audience,
        accent: a.accent,
        pinned: o.pinned ?? a.pinned,
        published: o.published ?? a.published,
      };
    });

    // 2. Newly drafted announcements created by admins
    const written = drafts.map((d) => ({
      id: d.id,
      title: { id: d.titleId, jv: d.titleId },
      body: { id: d.bodyId, jv: d.bodyId },
      date: d.date,
      audience: d.audience,
      accent: d.accent,
      pinned: d.pinned,
      published: d.published,
    }));

    const all = [...written, ...seeded].filter((a) => a.published);
    const visible =
      filter === "all" ? all : all.filter((a) => a.audience === filter || a.audience === "all");

    return visible.sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return b.date.localeCompare(a.date);
    });
  }, [overrides, drafts, filter]);

  const audienceLabel = (a: Audience) =>
    a === "kids" ? t("news.forKids") : a === "umkm" ? t("news.forUmkm") : t("news.forAll");

  return (
    <PublicShell>
      <PageHero eyebrow="kabar" title={t("news.title")} sub={t("news.sub")} accent="yellow" />

      <PageSection>
        {/* filter chips */}
        <div className="mb-10 flex flex-wrap gap-2">
          {(["all", "kids", "umkm"] as Audience[]).map((a) => {
            const Icon = AUDIENCE_ICON[a];
            const on = filter === a;
            return (
              <button
                key={a}
                onClick={() => setFilter(a)}
                aria-pressed={on}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  on
                    ? "border-forest bg-mint text-forest"
                    : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                <Icon size={14} />
                {audienceLabel(a)}
              </button>
            );
          })}
        </div>

        {rows.length === 0 ? (
          <div className="rounded-xl border border-dashed border-edge p-12 text-center">
            <PaperScrap className="mx-auto w-24 text-ink opacity-20" />
            <p className="mt-5 text-ink-faint">{t("news.empty")}</p>
          </div>
        ) : (
          /* a stacked news column, not a card grid — pinned item is oversized */
          <ol className="space-y-6">
            {rows.map((a, i) => {
              const Icon = AUDIENCE_ICON[a.audience];
              const lead = a.pinned || i === 0;
              return (
                <li key={a.id}>
                  <article
                    className={cn(
                      "relative overflow-hidden rounded-xl border",
                      lead
                        ? cn("border-forest text-forest", ACCENT_BG[a.accent])
                        : "border-edge bg-paper",
                    )}
                  >
                    <div className={cn("p-6 sm:p-8", lead && "sm:pr-32")}>
                      <div className="flex flex-wrap items-center gap-2">
                        {a.pinned && (
                          <span
                            className={cn(
                              "label-mono inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1",
                              lead ? "border-forest bg-cream" : "border-edge text-ink-faint",
                            )}
                          >
                            <Pin size={11} /> {t("news.pinned")}
                          </span>
                        )}
                        <span
                          className={cn(
                            "label-mono inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1",
                            lead ? "border-forest/40" : "border-edge text-ink-faint",
                          )}
                        >
                          <Icon size={11} />
                          {audienceLabel(a.audience)}
                        </span>
                        <time
                          className={cn("label-mono", lead ? "opacity-70" : "text-ink-faint")}
                          dateTime={a.date}
                        >
                          {formatDate(a.date, lang)}
                        </time>
                      </div>

                      <h2 className={cn("mt-4", lead ? "d-sm" : "text-[18px] font-bold")}>
                        {a.title[lang] || a.title.id}
                      </h2>
                      <p
                        className={cn(
                          "mt-3 max-w-2xl text-[15px] leading-relaxed",
                          lead ? "text-forest/80" : "text-ink-soft",
                        )}
                      >
                        {a.body[lang] || a.body.id}
                      </p>
                    </div>

                    {lead && (
                      <PaperScrap className="pointer-events-none absolute -right-4 -bottom-6 hidden w-32 rotate-[6deg] text-forest opacity-20 sm:block" />
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        )}
      </PageSection>
    </PublicShell>
  );
}
