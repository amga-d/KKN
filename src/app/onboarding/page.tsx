"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Baby, Check, GraduationCap, Store } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { LangToggle, ThemeToggle } from "@/components/layout/Controls";
import { Button, ButtonLink } from "@/components/ui/kit";
import { Pictogram, type PictoName } from "@/components/doodles/Pictogram";
import { StarBurst, Squiggle, TrophySketch } from "@/components/doodles/Sketches";
import { useProfile, useT, type Track } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn } from "@/lib/utils";

const TOTAL = 5;

export default function OnboardingPage() {
  const t = useT();
  const router = useRouter();
  const { update } = useProfile();

  const [step, setStep] = useState(0);
  const [nick, setNick] = useState("");
  const [track, setTrack] = useState<Track | null>(null);
  const [segment, setSegment] = useState<StringKey | null>(null);
  const [goal, setGoal] = useState<number | null>(null);
  const [experience, setExperience] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  function back() {
    if (step === 0) router.push("/daftar");
    else setStep((s) => s - 1);
  }

  function advance() {
    if (step < TOTAL - 1) {
      setStep((s) => s + 1);
      return;
    }
    update({
      name: nick.trim(),
      track: track ?? "kids",
      ageBand: track === "kids" ? (segment ?? "ob.age1") : "",
      bizType: track === "umkm" ? (segment ?? "ob.biz1") : "",
      dailyGoal: goal ?? 10,
      onboarded: true,
    });
    setDone(true);
  }

  const canAdvance =
    (step === 0 && nick.trim().length > 0) ||
    (step === 1 && track !== null) ||
    (step === 2 && segment !== null) ||
    (step === 3 && goal !== null) ||
    (step === 4 && experience !== null);

  if (done) return <FinishScreen wantsTest={experience === 2} />;

  return (
    <div className="flex min-h-dvh flex-col">
      {/* --- header: back, progress dashes, controls --- */}
      <header className="sticky top-0 z-20 border-b border-edge bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[760px] items-center gap-4 px-5 py-3.5">
          <button
            onClick={back}
            aria-label={t("common.back")}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-edge text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            <ArrowLeft size={17} />
          </button>

          <div className="flex flex-1 gap-1.5" aria-hidden="true">
            {Array.from({ length: TOTAL }).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors duration-300",
                  i <= step ? "bg-act" : "bg-paper-3",
                )}
              />
            ))}
          </div>

          <span className="label-mono shrink-0 text-ink-faint">
            {t("ob.step")} {step + 1}/{TOTAL}
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[760px] flex-1 px-5 py-10 sm:py-14">
        {step === 0 && (
          <Step title={t("ob.nameTitle")} sub={t("ob.nameSub")}>
            <input
              className="field text-lg"
              placeholder={t("auth.namePlaceholder")}
              value={nick}
              autoFocus
              maxLength={30}
              onChange={(e) => setNick(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && canAdvance) advance();
              }}
            />
          </Step>
        )}

        {step === 1 && (
          <Step title={t("ob.q1Title")} sub={t("ob.q1Sub")}>
            <div className="grid gap-4 sm:grid-cols-2">
              <TrackCard
                selected={track === "kids"}
                onSelect={() => {
                  setTrack("kids");
                  setSegment(null);
                }}
                icon={<Baby size={26} strokeWidth={2} />}
                accent="mint"
                title={t("ob.kid")}
                meta={t("ob.kidAge")}
                note={t("ob.kidNote")}
                pictos={["cat", "sun", "ball", "apple"]}
              />
              <TrackCard
                selected={track === "umkm"}
                onSelect={() => {
                  setTrack("umkm");
                  setSegment(null);
                }}
                icon={<Store size={26} strokeWidth={2} />}
                accent="teal"
                title={t("ob.umkm")}
                meta={t("ob.umkmAge")}
                note={t("ob.umkmNote")}
                pictos={["cup", "bag", "money", "phone"]}
              />
            </div>
          </Step>
        )}

        {step === 2 && (
          <Step
            title={track === "umkm" ? t("ob.q2TitleUmkm") : t("ob.q2TitleKid")}
            sub={track === "umkm" ? t("ob.q2SubUmkm") : t("ob.q2SubKid")}
          >
            <OptionList
              options={
                track === "umkm"
                  ? (["ob.biz1", "ob.biz2", "ob.biz3", "ob.biz4"] as StringKey[])
                  : (["ob.age1", "ob.age2", "ob.age3"] as StringKey[])
              }
              selected={segment}
              onSelect={setSegment}
              t={t}
            />
          </Step>
        )}

        {step === 3 && (
          <Step title={t("ob.q3Title")} sub={t("ob.q3Sub")}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { min: 5, k: "ob.goal1", n: "ob.goal1Note" },
                { min: 10, k: "ob.goal2", n: "ob.goal2Note" },
                { min: 20, k: "ob.goal3", n: "ob.goal3Note" },
                { min: 30, k: "ob.goal4", n: "ob.goal4Note" },
              ].map((g, i) => (
                <button
                  key={g.min}
                  onClick={() => setGoal(g.min)}
                  className={cn(
                    "rounded-xl border-2 px-3 py-6 text-center transition-all",
                    goal === g.min
                      ? "border-ink bg-yellow text-forest"
                      : "border-edge hover:border-ink/40",
                  )}
                >
                  <span className="font-display block text-2xl font-extrabold tracking-[0.02em]">
                    {g.min}
                  </span>
                  <span className="label-mono mt-1 block opacity-70">{t("common.min")}</span>
                  <span className="mt-2 block text-xs font-medium">{t(g.n as StringKey)}</span>
                  {/* subtle ladder of bars showing relative commitment */}
                  <span className="mt-3 flex items-end justify-center gap-0.5" aria-hidden="true">
                    {[0, 1, 2, 3].map((b) => (
                      <span
                        key={b}
                        className={cn(
                          "w-1.5 rounded-sm",
                          b <= i ? "bg-current opacity-70" : "bg-current opacity-15",
                        )}
                        style={{ height: 4 + b * 4 }}
                      />
                    ))}
                  </span>
                </button>
              ))}
            </div>
          </Step>
        )}

        {step === 4 && (
          <Step title={t("ob.q4Title")} sub={t("ob.q4Sub")}>
            <div className="space-y-3">
              {[
                { k: "ob.lvl1", n: "ob.lvl1Note" },
                { k: "ob.lvl2", n: "ob.lvl2Note" },
                { k: "ob.lvl3", n: "ob.lvl3Note" },
              ].map((o, i) => (
                <button
                  key={o.k}
                  onClick={() => setExperience(i)}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-all",
                    experience === i ? "border-ink bg-paper-2" : "border-edge hover:border-ink/40",
                  )}
                >
                  <span
                    className="flex h-10 items-end gap-1 px-1"
                    aria-hidden="true"
                  >
                    {[0, 1, 2].map((b) => (
                      <span
                        key={b}
                        className={cn(
                          "w-2 rounded-sm",
                          b <= i ? "bg-ink" : "bg-edge",
                        )}
                        style={{ height: 10 + b * 10 }}
                      />
                    ))}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">{t(o.k as StringKey)}</span>
                    <span className="mt-0.5 block text-sm text-ink-soft">{t(o.n as StringKey)}</span>
                  </span>
                  {experience === i && <Check size={20} strokeWidth={2.5} />}
                </button>
              ))}
            </div>
          </Step>
        )}
      </main>

      <footer className="sticky bottom-0 border-t border-edge bg-paper/95 px-5 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-[760px] items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <LangToggle />
            <ThemeToggle />
          </div>
          <Button
            size="lg"
            onClick={advance}
            disabled={!canAdvance}
            className="ml-auto w-full sm:w-auto sm:min-w-[200px]"
          >
            {step === TOTAL - 1 ? t("common.done") : t("common.next")}
            <ArrowRight size={17} />
          </Button>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Step({
  title,
  sub,
  children,
}: {
  title: string;
  sub: string;
  children: React.ReactNode;
}) {
  return (
    <div className="anim-rise">
      <h1 className="d-md text-balance">{title}</h1>
      <p className="mt-3 max-w-lg text-[16px] text-ink-soft">{sub}</p>
      <Squiggle className="mt-6 mb-8 w-20 text-ink opacity-30" />
      {children}
    </div>
  );
}

function TrackCard({
  selected,
  onSelect,
  icon,
  accent,
  title,
  meta,
  note,
  pictos,
}: {
  selected: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  accent: "mint" | "teal";
  title: string;
  meta: string;
  note: string;
  pictos: PictoName[];
}) {
  return (
    <button
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "relative overflow-hidden rounded-xl border-2 p-6 text-left transition-all",
        selected ? "border-ink" : "border-edge hover:border-ink/40",
        selected && accent === "mint" && "bg-mint text-forest",
        selected && accent === "teal" && "bg-teal text-forest",
      )}
    >
      {selected && (
        <span className="absolute top-4 right-4 grid h-7 w-7 place-items-center rounded-full bg-forest text-cream">
          <Check size={15} strokeWidth={3} />
        </span>
      )}
      <span
        className={cn(
          "grid h-14 w-14 place-items-center rounded-xl border",
          selected ? "border-forest bg-cream" : "border-edge bg-paper-2",
        )}
      >
        {icon}
      </span>
      <h2 className="d-sm mt-5">{title}</h2>
      <p className="label-mono mt-1.5 opacity-60">{meta}</p>
      <p className="mt-3 text-[15px] leading-relaxed opacity-80">{note}</p>
      <span className="mt-5 flex gap-2">
        {pictos.map((p) => (
          <span
            key={p}
            className={cn(
              "grid h-9 w-9 place-items-center rounded-lg",
              selected ? "bg-cream/70" : "bg-paper-2",
            )}
          >
            <Pictogram name={p} className="h-5 w-5" />
          </span>
        ))}
      </span>
    </button>
  );
}

function OptionList({
  options,
  selected,
  onSelect,
  t,
}: {
  options: StringKey[];
  selected: StringKey | null;
  onSelect: (k: StringKey) => void;
  t: (k: StringKey) => string;
}) {
  return (
    <div className="space-y-3">
      {options.map((o, i) => (
        <button
          key={o}
          onClick={() => onSelect(o)}
          className={cn(
            "flex w-full items-center gap-4 rounded-xl border-2 px-5 py-4 text-left text-[17px] font-medium transition-all",
            selected === o ? "border-ink bg-yellow text-forest" : "border-edge hover:border-ink/40",
          )}
        >
          <span className="label-mono opacity-50">{String(i + 1).padStart(2, "0")}</span>
          <span className="flex-1">{t(o)}</span>
          {selected === o && <Check size={20} strokeWidth={2.5} />}
        </button>
      ))}
    </div>
  );
}

function FinishScreen({ wantsTest }: { wantsTest: boolean }) {
  const t = useT();

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 text-center">
      <StarBurst className="absolute top-[18%] left-[12%] w-10 text-ink opacity-25" />
      <StarBurst className="absolute right-[14%] bottom-[24%] w-7 text-ink opacity-20" />

      <div className="anim-pop">
        <TrophySketch className="mx-auto w-32 text-ink" />
      </div>

      <h1 className="d-lg anim-rise mt-8">{t("ob.finishTitle")}</h1>
      <p className="anim-rise mx-auto mt-4 max-w-md text-[17px] text-ink-soft">
        {t("ob.finishSub")}
      </p>

      <div className="anim-rise mt-10 flex w-full max-w-sm flex-col gap-3">
        <ButtonLink href="/belajar" size="lg" full>
          {t("ob.finishCta")}
          <ArrowRight size={17} />
        </ButtonLink>
        <ButtonLink
          href="/tes-level"
          variant="outline"
          size="lg"
          full
          className={cn(!wantsTest && "opacity-80")}
        >
          <GraduationCap size={17} />
          {t("ob.takeTest")}
        </ButtonLink>
      </div>

      <div className="mt-12">
        <Logo />
      </div>
    </div>
  );
}
