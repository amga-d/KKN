"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Check, Info, Send } from "lucide-react";
import { AuthShell } from "@/components/layout/AuthShell";
import { Button } from "@/components/ui/kit";
import { useT } from "@/lib/providers";

export default function ForgotPasswordPage() {
  const t = useT();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    // No auth provider is wired up — this only shows the confirmation state
    // a real reset flow would land on.
    setSent(true);
  }

  return (
    <AuthShell>
      {sent ? (
        <div className="anim-rise">
          <span className="grid h-16 w-16 place-items-center rounded-2xl border border-forest bg-mint text-forest">
            <Check size={30} strokeWidth={3} />
          </span>
          <h1 className="d-md mt-7">{t("auth.resetSent")}</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{t("auth.resetSentSub")}</p>

          <p className="mt-6 rounded-md border border-dashed border-edge p-3 font-mono text-xs break-all text-ink-faint">
            {email || "nama@email.com"}
          </p>

          <div className="mt-8 grid gap-2">
            <Button variant="outline" size="lg" full onClick={() => setSent(false)}>
              {t("common.tryAgain")}
            </Button>
            <Link
              href="/masuk"
              className="btn btn-ghost py-3 text-[15px]"
            >
              <ArrowLeft size={15} />
              {t("auth.backToSignIn")}
            </Link>
          </div>
        </div>
      ) : (
        <>
          <h1 className="d-md">{t("auth.resetTitle")}</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{t("auth.resetSub")}</p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <label className="block">
              <span className="label-mono mb-1.5 block text-ink-faint">{t("auth.email")}</span>
              <input
                type="email"
                required
                className="field"
                placeholder={t("auth.emailPlaceholder")}
                value={email}
                autoComplete="email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <Button type="submit" size="lg" full>
              <Send size={16} />
              {t("auth.resetCta")}
            </Button>
          </form>

          <Link
            href="/masuk"
            className="label-mono mt-8 inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-ink"
          >
            <ArrowLeft size={13} />
            {t("auth.backToSignIn")}
          </Link>

          <p className="mt-6 flex items-start gap-2 rounded-md border border-dashed border-edge p-3 text-xs leading-relaxed text-ink-faint">
            <Info size={14} className="mt-0.5 shrink-0" />
            {t("auth.demoNote")}
          </p>
        </>
      )}
    </AuthShell>
  );
}
