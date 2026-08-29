"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, Info } from "lucide-react";
import { AuthShell, GoogleButton } from "@/components/layout/AuthShell";
import { Button } from "@/components/ui/kit";
import { useProfile, useT } from "@/lib/providers";

export default function SignUpPage() {
  const t = useT();
  const router = useRouter();
  const { update } = useProfile();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  // Frontend-only: no Supabase, no network. Persist what the form collected
  // and hand the visitor straight to personalisation.
  function enter(e?: FormEvent) {
    e?.preventDefault();
    update({
      name: name.trim() || "Teman Belajar",
      email: email.trim() || "belajar@sardonoharjo.id",
      onboarded: false,
    });
    router.push("/onboarding");
  }

  return (
    <AuthShell>
      <h1 className="d-md">{t("auth.signUpTitle")}</h1>
      <p className="mt-3 text-[15px] text-ink-soft">{t("auth.signUpSub")}</p>

      <div className="mt-8">
        <GoogleButton label={t("auth.google")} onClick={() => enter()} />
      </div>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-edge" />
        <span className="label-mono text-ink-faint">{t("auth.or")}</span>
        <span className="h-px flex-1 bg-edge" />
      </div>

      <form onSubmit={enter} className="space-y-4">
        <Field
          label={t("auth.name")}
          placeholder={t("auth.namePlaceholder")}
          value={name}
          onChange={setName}
          autoComplete="nickname"
        />
        <Field
          label={t("auth.email")}
          placeholder={t("auth.emailPlaceholder")}
          value={email}
          onChange={setEmail}
          type="email"
          autoComplete="email"
        />

        <div>
          <label className="label-mono mb-1.5 block text-ink-faint" htmlFor="pw">
            {t("auth.password")}
          </label>
          <div className="relative">
            <input
              id="pw"
              type={show ? "text" : "password"}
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

        <Button type="submit" size="lg" full className="mt-2">
          {t("auth.signUpCta")}
          <ArrowRight size={16} />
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
    </AuthShell>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  autoComplete,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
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
        className="field"
        placeholder={placeholder}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
