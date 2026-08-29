"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Bug,
  CircleCheck,
  Heart,
  Lightbulb,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  PlayCircle,
  RefreshCw,
  Search,
} from "lucide-react";
import { AdminHead, Panel } from "@/components/layout/AdminShell";
import { Button } from "@/components/ui/kit";
import { useToast } from "@/components/ui/Toast";
import {
  FEEDBACK_KIND_LABEL,
  FEEDBACK_STATE_LABEL,
  type FeedbackItem,
  type FeedbackKind,
  type FeedbackState,
} from "@/lib/data/community";
import { useFeedbackStates } from "@/lib/adminStore";
import { useLang, useT } from "@/lib/providers";
import { cn, formatDate } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

const KIND_ICON: Record<FeedbackKind, typeof Bug> = {
  bug: Bug,
  materi: MessageSquare,
  usul: Lightbulb,
  pujian: Heart,
};

const KIND_ACCENT: Record<FeedbackKind, string> = {
  bug: "bg-terracotta text-cream",
  materi: "bg-teal text-forest",
  usul: "bg-yellow text-forest",
  pujian: "bg-blush text-forest",
};

interface DbContact {
  id: string;
  name: string;
  reply: string;
  topic: string;
  message: string;
  status: string;
  created_at: string;
}

export default function AdminFeedbackPage() {
  const t = useT();
  const { lang } = useLang();
  const { states, setState } = useFeedbackStates();
  const toast = useToast();

  const supabase = useMemo(() => createClient(), []);

  const [dbContacts, setDbContacts] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | FeedbackState>("all");
  const [kind, setKind] = useState<"all" | FeedbackKind>("all");
  const [query, setQuery] = useState("");

  const loadContacts = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("contacts")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        const mapped: FeedbackItem[] = (data as DbContact[]).map((c) => {
          const topicLower = (c.topic || "").toLowerCase();
          let k: FeedbackKind = "materi";
          if (topicLower.includes("kendala") || topicLower.includes("bug") || topicLower.includes("masalah")) {
            k = "bug";
          } else if (topicLower.includes("kerjasama") || topicLower.includes("saran") || topicLower.includes("usul")) {
            k = "usul";
          } else if (topicLower.includes("pujian") || topicLower.includes("terima kasih")) {
            k = "pujian";
          }

          const st = (c.status as FeedbackState) || (states[c.id] as FeedbackState) || "baru";

          return {
            id: c.id,
            from: c.name || "Warga",
            track: "umkm",
            dusun: c.reply || "Sardonoharjo",
            date: c.created_at ? c.created_at.slice(0, 10) : new Date().toISOString().slice(0, 10),
            kind: k,
            state: st,
            message: `${c.topic ? `[${c.topic}] ` : ""}${c.message}`,
            stage: c.reply ? `Kontak: ${c.reply}` : undefined,
          };
        });
        setDbContacts(mapped);
      } else {
        setDbContacts([]);
      }
    } catch {
      setDbContacts([]);
    } finally {
      setLoading(false);
    }
  }, [supabase, states]);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const { data, error } = await supabase
          .from("contacts")
          .select("*")
          .order("created_at", { ascending: false });

        if (!active) return;
        if (!error && data && data.length > 0) {
          const mapped: FeedbackItem[] = (data as DbContact[]).map((c) => {
            const topicLower = (c.topic || "").toLowerCase();
            let k: FeedbackKind = "materi";
            if (topicLower.includes("kendala") || topicLower.includes("bug") || topicLower.includes("masalah")) {
              k = "bug";
            } else if (topicLower.includes("kerjasama") || topicLower.includes("saran") || topicLower.includes("usul")) {
              k = "usul";
            } else if (topicLower.includes("pujian") || topicLower.includes("terima kasih")) {
              k = "pujian";
            }

            const st = (c.status as FeedbackState) || (states[c.id] as FeedbackState) || "baru";

            return {
              id: c.id,
              from: c.name || "Warga",
              track: "umkm",
              dusun: c.reply || "Sardonoharjo",
              date: c.created_at ? c.created_at.slice(0, 10) : new Date().toISOString().slice(0, 10),
              kind: k,
              state: st,
              message: `${c.topic ? `[${c.topic}] ` : ""}${c.message}`,
              stage: c.reply ? `Kontak: ${c.reply}` : undefined,
            };
          });
          setDbContacts(mapped);
        } else {
          setDbContacts([]);
        }
      } catch {
        if (active) setDbContacts([]);
      } finally {
        if (active) setLoading(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, [supabase, states]);

  const items = useMemo(
    () =>
      dbContacts.map((f) => ({
        ...f,
        state: (states[f.id] as FeedbackState | undefined) ?? f.state,
      })),
    [dbContacts, states],
  );

  async function handleStateChange(id: string, next: FeedbackState) {
    setState(id, next);
    setDbContacts((prev) => prev.map((f) => (f.id === id ? { ...f, state: next } : f)));
    toast(FEEDBACK_STATE_LABEL[next][lang], next === "selesai" ? "ok" : "info");

    try {
      await supabase.from("contacts").update({ status: next }).eq("id", id);
    } catch (err) {
      console.warn("Error updating contact status in Supabase:", err);
    }
  }

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (f) =>
        (filter === "all" || f.state === filter) &&
        (kind === "all" || f.kind === kind) &&
        (q === "" ||
          f.message.toLowerCase().includes(q) ||
          f.from.toLowerCase().includes(q) ||
          (f.stage ?? "").toLowerCase().includes(q)),
    );
  }, [items, filter, kind, query]);

  const counts = useMemo(
    () => ({
      baru: items.filter((f) => f.state === "baru").length,
      diproses: items.filter((f) => f.state === "diproses").length,
      selesai: items.filter((f) => f.state === "selesai").length,
    }),
    [items],
  );

  return (
    <>
      <AdminHead
        title={t("admin.feedback")}
        sub={t("admin.feedbackSub")}
        action={
          <Button variant="outline" size="sm" onClick={loadContacts} disabled={loading}>
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Muat Ulang
          </Button>
        }
      />

      {/* ---------------- counters ---------------- */}
      <div className="grid grid-cols-3 gap-3">
        {(
          [
            ["baru", counts.baru, "bg-yellow"],
            ["diproses", counts.diproses, "bg-teal"],
            ["selesai", counts.selesai, "bg-mint"],
          ] as [FeedbackState, number, string][]
        ).map(([k, v, accent]) => (
          <button
            key={k}
            onClick={() => setFilter(filter === k ? "all" : k)}
            className={cn(
              "paper-card relative overflow-hidden p-4 text-left transition-colors",
              filter === k ? "border-ink" : "hover:border-ink/50",
            )}
          >
            <span className={cn("absolute top-0 left-0 h-full w-1", accent)} aria-hidden="true" />
            <p className="label-mono text-ink-faint">{FEEDBACK_STATE_LABEL[k][lang]}</p>
            <p className="font-display mt-2 text-3xl font-extrabold tracking-[0.02em]">{v}</p>
          </button>
        ))}
      </div>

      {/* ---------------- filters ---------------- */}
      <Panel className="mt-4 mb-4">
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-faint"
            />
            <input
              className="field pl-9"
              placeholder={t("common.search")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip on={kind === "all"} onClick={() => setKind("all")}>
              {t("admin.fbAll")}
            </Chip>
            {(Object.keys(FEEDBACK_KIND_LABEL) as FeedbackKind[]).map((k) => (
              <Chip key={k} on={kind === k} onClick={() => setKind(k)}>
                {FEEDBACK_KIND_LABEL[k][lang]}
              </Chip>
            ))}
          </div>
        </div>
      </Panel>

      {/* ---------------- inbox ---------------- */}
      {loading ? (
        <Panel>
          <div className="flex items-center justify-center p-14 text-ink-faint">
            <Loader2 size={24} className="animate-spin mr-2 text-forest" />
            <span className="label-mono">Memuat pesan & umpan balik...</span>
          </div>
        </Panel>
      ) : rows.length === 0 ? (
        <Panel>
          <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
            <Mail size={32} className="text-ink-faint mb-3 opacity-40" />
            <p className="text-sm text-ink-faint">{t("admin.fbEmpty")}</p>
          </div>
        </Panel>
      ) : (
        <ul className="space-y-3">
          {rows.map((f) => (
            <FeedbackCard
              key={f.id}
              item={f}
              lang={lang}
              onState={(next) => handleStateChange(f.id, next)}
            />
          ))}
        </ul>
      )}
    </>
  );
}

function FeedbackCard({
  item,
  lang,
  onState,
}: {
  item: FeedbackItem;
  lang: "id" | "jv";
  onState: (s: FeedbackState) => void;
}) {
  const t = useT();
  const Icon = KIND_ICON[item.kind];

  return (
    <li className="paper-card p-5">
      <div className="flex flex-wrap items-start gap-3">
        <span
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-forest",
            KIND_ACCENT[item.kind],
          )}
        >
          <Icon size={17} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[15px] font-semibold">{item.from}</span>
            <span className="label-mono inline-flex items-center gap-1 text-ink-faint">
              <MapPin size={10} />
              {item.dusun}
            </span>
            <time className="label-mono text-ink-faint" dateTime={item.date}>
              {formatDate(item.date, lang)}
            </time>
          </div>

          <p className="mt-2.5 text-[15px] leading-relaxed break-words">{item.message}</p>

          {item.stage && (
            <p className="label-mono mt-2 inline-flex rounded-full border border-dashed border-edge px-2.5 py-1 text-xs text-ink-faint">
              {item.stage}
            </p>
          )}
        </div>

        <span
          className={cn(
            "label-mono shrink-0 rounded-full border px-2.5 py-1 text-xs",
            item.state === "baru" && "border-forest bg-yellow text-forest font-semibold",
            item.state === "diproses" && "border-forest bg-teal text-forest",
            item.state === "selesai" && "border-edge text-ink-faint",
          )}
        >
          {FEEDBACK_STATE_LABEL[item.state][lang]}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-dashed border-edge pt-4">
        {item.state !== "diproses" && (
          <Button variant="outline" size="sm" onClick={() => onState("diproses")}>
            <PlayCircle size={14} />
            {t("admin.fbMarkProgress")}
          </Button>
        )}
        {item.state !== "selesai" ? (
          <Button size="sm" onClick={() => onState("selesai")}>
            <CircleCheck size={14} />
            {t("admin.fbMarkDone")}
          </Button>
        ) : (
          <Button variant="ghost" size="sm" onClick={() => onState("baru")}>
            {t("admin.fbReopen")}
          </Button>
        )}
        <span className="label-mono ml-auto self-center text-[10px] text-ink-faint truncate max-w-[200px]">
          ID: {item.id}
        </span>
      </div>
    </li>
  );
}

function Chip({
  children,
  on,
  onClick,
}: {
  children: React.ReactNode;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "rounded-md border px-3 py-2 text-sm font-medium transition-colors",
        on
          ? "border-forest bg-mint text-forest"
          : "border-edge text-ink-soft hover:border-ink hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}
