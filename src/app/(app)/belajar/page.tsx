"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookA,
  BookOpen,
  Check,
  Gamepad2,
  GraduationCap,
  ListChecks,
  Lock,
  Megaphone,
  Play,
  Repeat2,
  Trophy,
} from "lucide-react";
import { Pictogram } from "@/components/doodles/Pictogram";
import { Squiggle } from "@/components/doodles/Sketches";
import {
  levelComplete,
  levelUnlocked,
  stageUnlocked,
  type Level,
  type PathItem,
  type Stage,
} from "@/lib/data/curriculum";
import { useCurriculum } from "@/lib/useCurriculum";
import { ACCENT_BG, Tag } from "@/components/ui/kit";
import { useLang, useProfile, useT } from "@/lib/providers";
import { cn } from "@/lib/utils";

const SHORTCUTS = [
  { href: "/kamus", key: "nav.dictionary" as const, icon: BookA },
  { href: "/latihan", key: "latihan.title" as const, icon: Repeat2 },
  { href: "/pengumuman", key: "nav.news" as const, icon: Megaphone },
];

export default function LearnPathPage() {
  const t = useT();
  const { lang } = useLang();
  const { profile } = useProfile();

  const levels = useCurriculum(profile.track);
  const [levelIdx, setLevelIdx] = useState(() =>
    Math.min(profile.levelIndex, levels.length - 1),
  );
  const level = levels[levelIdx];

  const todayXp = profile.weekXp[(new Date().getDay() + 6) % 7] ?? 0;
  const goalXp = profile.dailyGoal * 5;

  const levelDone = useMemo(
    () => levelComplete(level, profile.completed),
    [level, profile.completed],
  );

  const nextLevel = levelIdx + 1 < levels.length ? levels[levelIdx + 1] : null;

  return (
    <div className="mx-auto max-w-[760px] px-4 pt-6 pb-16 sm:px-6">
      {/* ---------------- greeting + daily ring ---------------- */}
      <section className="flex items-center gap-5">
        <div className="min-w-0 flex-1">
          <p className="label-mono text-ink-faint">
            {t("learn.greeting")}, {profile.name.split(" ")[0].toLowerCase()}
          </p>
          <h1 className="d-sm mt-1.5 text-balance">{t("learn.keepGoing")}</h1>
        </div>
        <GoalRing value={todayXp} max={goalXp} label={t("learn.dailyGoal")} />
      </section>

      {/* ---------------- shortcut strip ---------------- */}
      <nav className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:hidden">
        {SHORTCUTS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="flex shrink-0 items-center gap-2 rounded-full border border-edge px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            <s.icon size={15} />
            {t(s.key)}
          </Link>
        ))}
      </nav>

      {/* ---------------- level switcher ---------------- */}
      <section className="mt-8">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {levels.map((lv, i) => {
            const unlocked = levelUnlocked(levels, i, profile.completed, profile.unlockedLevels);
            return (
              <button
                key={lv.id}
                onClick={() => unlocked && setLevelIdx(i)}
                disabled={!unlocked}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  i === levelIdx
                    ? "border-forest bg-yellow text-forest"
                    : unlocked
                      ? "border-edge text-ink-soft hover:border-ink hover:text-ink"
                      : "border-dashed border-edge text-ink-faint",
                )}
              >
                {!unlocked && <Lock size={13} />}
                {t("learn.level")} {i + 1}
                <span className="label-mono opacity-60">{lv.cefr}</span>
              </button>
            );
          })}
        </div>

        <div className="paper-card mt-4 flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <h2 className="d-sm">{level.name[lang]}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{level.blurb[lang]}</p>
          </div>
          {levelIdx > 0 || !profile.unlockedLevels.includes(levels.length - 1) ? (
            <Link
              href="/tes-level"
              className="btn btn-outline shrink-0 gap-2 px-4 py-2.5 text-sm"
            >
              <GraduationCap size={16} />
              {t("learn.levelTest")}
            </Link>
          ) : null}
        </div>
      </section>

      {/* ---------------- the trail ---------------- */}
      <section className="paper-dots relative mt-10 rounded-xl">
        {level.stages.length === 0 && (
          <div className="rounded-xl border border-dashed border-edge p-10 text-center">
            <Squiggle className="mx-auto w-20 text-ink opacity-25" />
            <p className="mt-5 text-[17px] font-semibold">{t("learn.emptyLevel")}</p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
              {t("learn.emptyLevelHint")}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {SHORTCUTS.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="btn btn-outline gap-2 px-4 py-2.5 text-sm"
                >
                  <s.icon size={15} />
                  {t(s.key)}
                </Link>
              ))}
            </div>
          </div>
        )}

        {level.stages.map((stage, si) => (
          <StageBlock
            key={stage.id}
            stage={stage}
            index={si}
            unlocked={stageUnlocked(level, si, profile.completed)}
            completed={profile.completed}
          />
        ))}

        <LevelTrophy
          level={level}
          done={levelDone}
          nextLevelName={nextLevel ? nextLevel.name[lang] : null}
          onOpenNext={() => setLevelIdx(levelIdx + 1)}
        />
      </section>
    </div>
  );
}

/* ==========================================================================
   Daily goal ring
   ========================================================================== */

function GoalRing({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = Math.min(1, max ? value / max : 0);
  const r = 26;
  const c = 2 * Math.PI * r;

  return (
    <div className="shrink-0 text-center">
      <div className="relative grid h-[68px] w-[68px] place-items-center">
        <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90">
          <circle cx="32" cy="32" r={r} fill="none" stroke="var(--paper-3)" strokeWidth="6" />
          <circle
            cx="32"
            cy="32"
            r={r}
            fill="none"
            stroke="var(--color-yellow)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - pct)}
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
        </svg>
        <span className="relative font-display text-[15px] font-extrabold">
          {Math.round(pct * 100)}%
        </span>
      </div>
      <span className="label-mono mt-1.5 block text-ink-faint">{label}</span>
    </div>
  );
}

/* ==========================================================================
   Stage: a taped-on banner followed by a zig-zag of item nodes
   ========================================================================== */

function StageBlock({
  stage,
  index,
  unlocked,
  completed,
}: {
  stage: Stage;
  index: number;
  unlocked: boolean;
  completed: string[];
}) {
  const t = useT();
  const { lang } = useLang();

  const doneCount = stage.items.filter((i) => completed.includes(i.id)).length;
  const allDone = doneCount === stage.items.length;
  const firstUndoneIdx = stage.items.findIndex((i) => !completed.includes(i.id));

  return (
    <div className={cn("relative pb-4", index > 0 && "pt-10")}>
      {/* banner */}
      <div
        className={cn(
          "sticky-note relative flex items-center gap-4 p-4 sm:p-5",
          ACCENT_BG[stage.accent],
          !unlocked && "opacity-55 grayscale-[0.35]",
        )}
        style={{ transform: `rotate(${index % 2 === 0 ? -0.5 : 0.5}deg)` }}
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-forest bg-cream text-forest">
          <Pictogram name={stage.picto} className="h-7 w-7" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="label-mono opacity-60">
            {t("learn.stage")} {index + 1}
          </p>
          <h3 className="truncate text-[17px] font-bold">{stage.title[lang]}</h3>
          <p className="mt-0.5 truncate text-xs opacity-75">{stage.desc[lang]}</p>
        </div>

        <div className="shrink-0 text-right">
          {allDone ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-forest px-2.5 py-1 text-xs font-semibold text-cream">
              <Check size={12} strokeWidth={3} /> {t("learn.stageDone")}
            </span>
          ) : unlocked ? (
            <span className="label-mono">
              {doneCount}/{stage.items.length}
            </span>
          ) : (
            <Lock size={16} className="ml-auto" />
          )}
        </div>
      </div>

      {!unlocked && (
        <p className="mt-4 text-center text-sm text-ink-faint">{t("learn.stageLocked")}</p>
      )}

      {/* zig-zag trail */}
      {unlocked && (
        <ol className="mt-8">
          {stage.items.map((item, ii) => {
            const done = completed.includes(item.id);
            const isCurrent = ii === firstUndoneIdx;
            const locked = !done && !isCurrent;
            const offset = [0, 64, -48][ii % 3];

            return (
              <li key={item.id}>
                {ii > 0 && <Connector from={[0, 64, -48][(ii - 1) % 3]} to={offset} />}
                {/* Offset the node itself, not a full-width wrapper — translating a
                    full-width box would push its edge past the viewport and widen
                    the page on narrow screens. The inner element is a flex item, so
                    it shrinks to the node's width and stays on-screen when shifted. */}
                <div className="flex justify-center">
                  <div style={{ transform: `translateX(${offset}px)` }}>
                    <ItemNode item={item} done={done} current={isCurrent} locked={locked} />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

/** Hand-drawn dashed link between two trail nodes. */
function Connector({ from, to }: { from: number; to: number }) {
  const dx = to - from;
  return (
    <div className="flex h-11 justify-center" aria-hidden="true">
      <svg
        width={Math.max(Math.abs(dx) + 20, 40)}
        height="44"
        viewBox={`0 0 ${Math.max(Math.abs(dx) + 20, 40)} 44`}
        className="text-ink opacity-30"
        style={{ transform: `translateX(${(from + to) / 2}px)` }}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="2 7"
      >
        {(() => {
          const w = Math.max(Math.abs(dx) + 20, 40);
          const x1 = w / 2 - dx / 2;
          const x2 = w / 2 + dx / 2;
          return <path d={`M${x1} 2 C ${x1} 22, ${x2} 22, ${x2} 42`} />;
        })()}
      </svg>
    </div>
  );
}

const NODE_ICON = { lesson: BookOpen, quiz: ListChecks, game: Gamepad2 } as const;

function ItemNode({
  item,
  done,
  current,
  locked,
}: {
  item: PathItem;
  done: boolean;
  current: boolean;
  locked: boolean;
}) {
  const t = useT();
  const { lang } = useLang();
  const Icon = NODE_ICON[item.type];

  const href =
    item.type === "lesson"
      ? `/pelajaran/${item.id}`
      : item.type === "quiz"
        ? `/kuis/${item.id}`
        : `/main/${item.game}?item=${item.id}`;

  const inner = (
    <>
      <span
        className={cn(
          "relative grid h-[74px] w-[74px] place-items-center rounded-full border-2 transition-transform",
          done && "border-forest bg-act text-act-fg",
          current && "border-forest bg-yellow text-forest anim-pulse-ring",
          locked && "border-dashed border-edge bg-paper-2 text-ink-faint",
          !locked && "group-hover:scale-105 group-active:scale-95",
        )}
      >
        {done ? (
          <Check size={30} strokeWidth={3} />
        ) : locked ? (
          <Lock size={24} strokeWidth={2} />
        ) : (
          <Icon size={28} strokeWidth={2.2} />
        )}

        {current && (
          <span className="absolute -top-1 -right-1 grid h-7 w-7 place-items-center rounded-full border-2 border-forest bg-cream text-forest">
            <Play size={12} fill="currentColor" />
          </span>
        )}
      </span>

      <span className="mt-2.5 block max-w-[150px] text-center">
        <span className={cn("block text-sm font-semibold", locked && "text-ink-faint")}>
          {item.title[lang]}
        </span>
        <span className="label-mono mt-0.5 block text-ink-faint">
          {t(item.type === "lesson" ? "learn.lesson" : item.type === "quiz" ? "learn.quiz" : "learn.game")}
          {" · "}+{item.xp} xp
        </span>
      </span>
    </>
  );

  if (locked) {
    return (
      <div className="flex flex-col items-center opacity-70" aria-disabled="true">
        {inner}
      </div>
    );
  }

  return (
    <Link href={href} className="group flex flex-col items-center">
      {inner}
    </Link>
  );
}

/* ==========================================================================
   Level trophy at the end of the trail
   ========================================================================== */

function LevelTrophy({
  level,
  done,
  nextLevelName,
  onOpenNext,
}: {
  level: Level;
  done: boolean;
  nextLevelName: string | null;
  onOpenNext: () => void;
}) {
  const t = useT();
  const { lang } = useLang();

  return (
    <div className="mt-12 flex flex-col items-center pb-4">
      <Squiggle className="mb-6 w-16 text-ink opacity-25" />
      <span
        className={cn(
          "grid h-20 w-20 place-items-center rounded-full border-2",
          done
            ? "border-forest bg-yellow text-forest anim-pulse-ring"
            : "border-dashed border-edge text-ink-faint",
        )}
      >
        <Trophy size={34} strokeWidth={2} />
      </span>
      <p className="mt-3 text-center text-sm font-semibold">{t("learn.trophy")}</p>
      <p className="label-mono mt-1 text-ink-faint">{level.name[lang]}</p>

      {!done && (
        <Tag accent="mint" className="mt-4">
          {t("common.locked")}
        </Tag>
      )}

      {/* Finishing a belt opens the next one — say so, and go there. */}
      {done && nextLevelName && (
        <button
          onClick={onOpenNext}
          className="anim-rise mt-5 flex max-w-xs flex-col items-center gap-1 rounded-xl border border-forest bg-mint px-5 py-4 text-forest transition-transform hover:-translate-y-0.5"
        >
          <span className="label-mono opacity-70">{t("learn.nextLevelOpen")}</span>
          <span className="flex items-center gap-1.5 text-[15px] font-bold">
            {nextLevelName}
            <ArrowRight size={15} />
          </span>
        </button>
      )}

      {done && !nextLevelName && (
        <Tag accent="yellow" className="mt-5">
          {t("learn.allLevelsDone")}
        </Tag>
      )}
    </div>
  );
}
