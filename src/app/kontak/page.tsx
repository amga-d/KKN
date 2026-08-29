"use client";

import { useState, type FormEvent } from "react";
import { Check, Clock, Info, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { PageHero, PageSection, PublicShell } from "@/components/layout/PublicShell";
import { Button, Tag } from "@/components/ui/kit";
import { StudyingFigure } from "@/components/doodles/Sketches";
import { CONTACT_CHANNELS } from "@/lib/data/site";
import { useLang, useT } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

const TOPICS: StringKey[] = [
  "contact.topicMateri",
  "contact.topicKendala",
  "contact.topicKerjasama",
  "contact.topicLain",
];

const CHANNEL_ICON = {
  address: MapPin,
  email: Mail,
  phone: Phone,
  hours: Clock,
} as const;

export default function ContactPage() {
  const t = useT();
  const { lang } = useLang();

  const [name, setName] = useState("");
  const [reply, setReply] = useState("");
  const [topic, setTopic] = useState<StringKey>("contact.topicMateri");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!name || !reply || !message) return;
    setLoading(true);

    const topicText = t(topic);

    try {
      // 1. Insert into Supabase contacts table
      const { error } = await supabase.from("contacts").insert({
        name: name.trim(),
        reply: reply.trim(),
        topic: topicText,
        message: message.trim(),
      });

      if (error) {
        console.warn("Supabase contact submission fallback:", error.message);
      }

      // 2. Local fallback cache
      try {
        const inbox = JSON.parse(localStorage.getItem("ks.contact") ?? "[]") as unknown[];
        inbox.unshift({
          name: name.trim(),
          reply: reply.trim(),
          topic: topicText,
          message: message.trim(),
          at: new Date().toISOString(),
        });
        localStorage.setItem("ks.contact", JSON.stringify(inbox.slice(0, 30)));
      } catch {}

      setSent(true);
    } catch (err) {
      console.warn("Error submitting contact form:", err);
      setSent(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <PublicShell>
      <PageHero eyebrow="kontak" title={t("contact.title")} sub={t("contact.sub")} accent="teal" />

      <PageSection>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* ---------------- form ---------------- */}
          <div>
            <h2 className="d-sm">{t("contact.formTitle")}</h2>
            <p className="mt-2 text-[15px] text-ink-soft">{t("contact.formSub")}</p>

            {sent ? (
              <div className="anim-pop mt-8 rounded-xl border border-forest bg-mint p-7 text-forest">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-forest bg-cream">
                  <Check size={24} strokeWidth={3} />
                </span>
                <h3 className="d-sm mt-5">{t("contact.sent")}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-forest/80">
                  {t("contact.sentNote")}
                </p>
                <Button
                  className="!bg-forest !text-cream mt-6"
                  onClick={() => {
                    setSent(false);
                    setMessage("");
                  }}
                >
                  {t("contact.another")}
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="label-mono mb-1.5 block text-ink-faint">
                      {t("contact.name")}
                    </span>
                    <input
                      className="field"
                      required
                      placeholder={t("contact.namePh")}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="label-mono mb-1.5 block text-ink-faint">
                      {t("contact.email")}
                    </span>
                    <input
                      className="field"
                      required
                      type="email"
                      placeholder={t("contact.emailPh")}
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                    />
                  </label>
                </div>

                <div>
                  <span className="label-mono mb-2 block text-ink-faint">{t("contact.topic")}</span>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setTopic(k)}
                        aria-pressed={topic === k}
                        className={cn(
                          "rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                          topic === k
                            ? "border-forest bg-yellow text-forest"
                            : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                        )}
                      >
                        {t(k)}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block">
                  <span className="label-mono mb-1.5 block text-ink-faint">
                    {t("contact.message")}
                  </span>
                  <textarea
                    className="field min-h-[150px] resize-y"
                    required
                    placeholder={t("contact.messagePh")}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <Button type="submit" size="lg" full disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      {t("common.loading") || "Mengirim..."}
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      {t("contact.send")}
                    </>
                  )}
                </Button>

                <p className="flex items-start gap-2 rounded-md border border-dashed border-edge p-3 text-xs leading-relaxed text-ink-faint">
                  <Info size={14} className="mt-0.5 shrink-0" />
                  {t("contact.sentNote")}
                </p>
              </form>
            )}
          </div>

          {/* ---------------- channels ---------------- */}
          <aside>
            <Tag accent="blush" className="mb-5">
              {t("contact.channels")}
            </Tag>

            <ul className="divide-y divide-edge border-y border-edge">
              {CONTACT_CHANNELS.map((c) => {
                const Icon = CHANNEL_ICON[c.kind];
                return (
                  <li key={c.value} className="flex gap-4 py-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-edge text-ink-soft">
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className="label-mono text-ink-faint">{c.label[lang]}</p>
                      <p className="mt-1 text-[15px] leading-relaxed font-medium break-words">
                        {c.value}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{c.note[lang]}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 rounded-xl border border-dashed border-edge p-6">
              <StudyingFigure className="mx-auto w-48 text-ink opacity-40" />
              <p className="mt-4 text-center text-sm leading-relaxed text-ink-soft">
                {t("landing.finalSub")}
              </p>
            </div>
          </aside>
        </div>
      </PageSection>
    </PublicShell>
  );
}
