"use client";

import { LegalPage } from "@/components/layout/LegalPage";
import { PRIVACY_SECTIONS } from "@/lib/data/site";
import { useT } from "@/lib/providers";

export default function PrivacyPage() {
  const t = useT();
  return (
    <LegalPage
      eyebrow="privasi"
      title={t("legal.privacyTitle")}
      sub={t("legal.privacySub")}
      updated={`${t("legal.updated")} 26 Agustus 2026`}
      sections={PRIVACY_SECTIONS}
    />
  );
}
