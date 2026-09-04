"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Eye, EyeOff, Info, Loader2 } from "lucide-react";
import { AuthShell, GoogleButton } from "@/components/layout/AuthShell";
import { Button } from "@/components/ui/kit";
import { useProfile, useT } from "@/lib/providers";
import { createClient } from "@/utils/supabase/client";
import { isValidUsername, normalizeUsername, usernameToEmail } from "@/utils/auth/username";

export default function SignUpPage() {
  const t = useT();
  const router = useRouter();
  const { update } = useProfile();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmationSent, setConfirmationSent] = useState(false);

  const supabase = createClient();

  async function handleEmailSignUp(e: FormEvent) {
    e.preventDefault();
    if (!username || !password) return;

    const uname = normalizeUsername(username);
    if (!isValidUsername(uname)) {
      setErrorMsg(t("auth.usernameInvalid"));
      return;
    }

    setErrorMsg(null);
    setLoading(true);

    try {
      const displayName = name.trim() || uname;
      const syntheticEmail = usernameToEmail(uname);
      const { data, error } = await supabase.auth.signUp({
        email: syntheticEmail,
        password,
        options: {
          data: {
            name: displayName,
            username: uname,
          },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        // Supabase reports a duplicate account generically; surface it as a
        // "username taken" message since the email is derived from the username.
        const taken = /already|registered|exists/i.test(error.message);
        setErrorMsg(taken ? t("auth.usernameTaken") : error.message);
        setLoading(false);
        return;
      }

      update({
        name: displayName,
        username: uname,
        email: syntheticEmail,
        onboarded: false,
      });

      // With email confirmation OFF (required for username accounts), a session
      // is created immediately. If it's still on, data.session is null.
      if (data.user && !data.session) {
        setConfirmationSent(true);
        setLoading(false);
      } else {
        router.push("/onboarding");
        router.refresh();
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan saat pendaftaran");
      setLoading(false);
    }
  }

  async function handleGoogleSignUp() {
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
      {confirmationSent ? (
        <div className="anim-rise">
          <span className="grid h-16 w-16 place-items-center rounded-2xl border border-forest bg-mint text-forest">
            <CheckCircle2 size={30} strokeWidth={2.5} />
          </span>
          <h1 className="d-md mt-7">Akun Berhasil Dibuat</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            Akun untuk <strong>{username}</strong> sudah dibuat. Silakan masuk untuk mulai belajar.
          </p>
          <div className="mt-8">
            <Link href="/masuk" className="btn btn-primary w-full py-3 text-center">
              {t("auth.backToSignIn") || "Kembali ke Masuk"}
            </Link>
          </div>
        </div>
      ) : (
        <>
          <h1 className="d-md">{t("auth.signUpTitle")}</h1>
          <p className="mt-3 text-[15px] text-ink-soft">{t("auth.signUpSub")}</p>

          {errorMsg && (
            <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-terracotta/40 bg-terracotta/10 p-3.5 text-sm text-terracotta">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              <p className="leading-snug">{errorMsg}</p>
            </div>
          )}

          <div className="mt-8">
            <GoogleButton label={t("auth.google")} onClick={handleGoogleSignUp} />
          </div>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-edge" />
            <span className="label-mono text-ink-faint">{t("auth.or")}</span>
            <span className="h-px flex-1 bg-edge" />
          </div>

          <form onSubmit={handleEmailSignUp} className="space-y-4">
            <Field
              label={t("auth.name")}
              placeholder={t("auth.namePlaceholder")}
              value={name}
              onChange={setName}
              autoComplete="nickname"
            />
            <div>
              <Field
                label={t("auth.username")}
                placeholder={t("auth.usernamePlaceholder")}
                value={username}
                onChange={(v) => setUsername(normalizeUsername(v))}
                required
                autoComplete="username"
              />
              <p className="mt-1.5 text-xs text-ink-faint">{t("auth.usernameHint")}</p>
            </div>

            <div>
              <label className="label-mono mb-1.5 block text-ink-faint" htmlFor="pw">
                {t("auth.password")}
              </label>
              <div className="relative">
                <input
                  id="pw"
                  type={show ? "text" : "password"}
                  required
                  className="field pr-11"
                  placeholder={t("auth.passwordPlaceholder")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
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
                  {t("auth.signUpCta")}
                  <ArrowRight size={16} />
                </>
              )}
            </Button>
          </form>

          <p className="mt-4 text-xs leading-relaxed text-ink-faint">{t("auth.terms")}</p>

          <p className="mt-8 text-center text-[15px] text-ink-soft">
            {t("auth.hasAccount")}{" "}
            <Link href="/masuk" className="font-semibold text-ink underline underline-offset-4">
              {t("auth.signInCta")}
            </Link>
          </p>

          <p className="mt-6 flex items-start gap-2 rounded-md border border-dashed border-edge p-3 text-xs leading-relaxed text-ink-faint">
            <Info size={14} className="mt-0.5 shrink-0" />
            {t("auth.demoNote")}
          </p>
        </>
      )}
    </AuthShell>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div>
      <label className="label-mono mb-1.5 block text-ink-faint" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        className="field"
        placeholder={placeholder}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
