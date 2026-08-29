"use client";

import { LegalPage } from "@/components/layout/LegalPage";
import { TERMS_SECTIONS } from "@/lib/data/site";
import { useT } from "@/lib/providers";

export default function TermsPage() {
  const t = useT();
  return (
    <LegalPage
      eyebrow="syarat"
      title={t("legal.termsTitle")}
      sub={t("legal.termsSub")}
      updated={`${t("legal.updated")} 26 Agustus 2026`}
      sections={TERMS_SECTIONS}
    />
  );
}
