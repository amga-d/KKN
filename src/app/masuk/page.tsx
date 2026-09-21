"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, Eye, EyeOff, Info, Loader2, ShieldCheck } from "lucide-react";
import { AuthShell, GoogleButton } from "@/components/layout/AuthShell";
import { Button } from "@/components/ui/kit";
import { useT } from "@/lib/providers";
import { createClient } from "@/utils/supabase/client";
import { identifierToEmail } from "@/utils/auth/username";

export default function SignInPage() {
  const t = useT();
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const supabase = createClient();

  async function handleEmailSignIn(e: FormEvent) {
    e.preventDefault();
    if (!identifier || !password) return;
    setErrorMsg(null);
    setLoading(true);

    try {
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: identifierToEmail(identifier),
        password,
      });

      if (error) {
        setErrorMsg(error.message);
        setLoading(false);
        return;
      }

      let isOnboarded = false;
      if (authData.user) {
        const { data: profileData } = await supabase
          .from("profiles")
          .select("onboarded")
          .eq("id", authData.user.id)
          .maybeSingle();

        if (profileData && typeof profileData.onboarded === "boolean") {
          isOnboarded = profileData.onboarded;
        }
      }

      router.push(isOnboarded ? "/belajar" : "/onboarding");
      router.refresh();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan saat masuk");
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setErrorMsg(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) {
        setErrorMsg(error.message);
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal menghubungkan ke Google");
    }
  }

  return (
    <AuthShell>
      <h1 className="d-md">{t("auth.signInTitle")}</h1>
      <p className="mt-3 text-[15px] text-ink-soft">{t("auth.signInSub")}</p>

      {errorMsg && (
        <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-terracotta/40 bg-terracotta/10 p-3.5 text-sm text-terracotta">
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <p className="leading-snug">{errorMsg}</p>
        </div>
      )}

      <div className="mt-8">
        <GoogleButton label={t("auth.google")} onClick={handleGoogleSignIn} />
      </div>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-edge" />
        <span className="label-mono text-ink-faint">{t("auth.or")}</span>
        <span className="h-px flex-1 bg-edge" />
      </div>

      <form onSubmit={handleEmailSignIn} className="space-y-4">
        <div>
          <label className="label-mono mb-1.5 block text-ink-faint" htmlFor="identifier">
            {t("auth.identifier")}
          </label>
          <input
            id="identifier"
            type="text"
            required
            className="field"
            placeholder={t("auth.identifierPlaceholder")}
            value={identifier}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            onChange={(e) => setIdentifier(e.target.value)}
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-baseline justify-between">
            <label className="label-mono text-ink-faint" htmlFor="pw">
              {t("auth.password")}
            </label>
            <Link
              href="/lupa-sandi"
              className="text-xs text-ink-soft underline underline-offset-2 transition-colors hover:text-ink"
            >
              {t("auth.forgot")}
            </Link>
          </div>
          <div className="relative">
            <input
              id="pw"
              type={show ? "text" : "password"}
              required
              className="field pr-11"
              placeholder={t("auth.passwordPlaceholder")}
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-ink-faint"
              aria-label={show ? "Sembunyikan" : "Tampilkan"}
            >
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <Button type="submit" size="lg" full className="mt-2" disabled={loading}>
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              {t("common.loading") || "Memproses..."}
            </>
          ) : (
            <>
              {t("auth.signInCta")}
              <ArrowRight size={16} />
            </>
          )}
        </Button>
      </form>

      <p className="mt-8 text-center text-[15px] text-ink-soft">
        {t("auth.noAccount")}{" "}
        <Link href="/daftar" className="font-semibold text-ink underline underline-offset-4">
          {t("auth.signUpCta")}
        </Link>
      </p>

      <Link
        href="/admin"
        className="mt-6 flex items-center justify-center gap-2 rounded-md border border-dashed border-edge py-2.5 text-sm text-ink-soft transition-colors hover:border-ink hover:text-ink"
      >
        <ShieldCheck size={15} /> {t("auth.adminHint")}
      </Link>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-faint">
        <Info size={14} className="mt-0.5 shrink-0" />
        {t("auth.demoNote")}
      </p>
    </AuthShell>
  );
}
