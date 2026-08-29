"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  Ban,
  CircleCheck,
  Download,
  Flame,
  Loader2,
  RefreshCw,
  Search,
  Star,
  UserPlus,
  X,
} from "lucide-react";
import { AdminHead, Panel } from "@/components/layout/AdminShell";
import { Button } from "@/components/ui/kit";
import { useToast } from "@/components/ui/Toast";
import {
  profileToAdminUser,
  type AdminUser,
  type UserRole,
  type UserStatus,
} from "@/lib/data/admin";
import { useUserOverrides } from "@/lib/adminStore";
import { useLang, useProfile, useT } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn, formatDate } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

type SortKey = "name" | "xp" | "streak" | "lastSeen";

export default function AdminUsersPage() {
  const t = useT();
  const { lang } = useLang();
  const { profile: currentAdmin } = useProfile();
  const { overrides, setUser, setMany } = useUserOverrides();
  const toast = useToast();

  const supabase = useMemo(() => createClient(), []);

  const [dbUsers, setDbUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  const [query, setQuery] = useState("");
  const [track, setTrack] = useState<"all" | "kids" | "umkm">("all");
  const [status, setStatus] = useState<"all" | UserStatus>("all");
  const [role, setRole] = useState<"all" | UserRole>("all");
  const [sort, setSort] = useState<SortKey>("xp");
  const [asc, setAsc] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [detail, setDetail] = useState<AdminUser | null>(null);

  const loadUsers = useCallback(async () => {
    try {
      const { data, error } = await supabase.from("profiles").select("*");
      if (!error && data && data.length > 0) {
        setDbUsers(data.map((r) => profileToAdminUser(r)));
      } else {
        setDbUsers([profileToAdminUser(currentAdmin)]);
      }
    } catch {
      setDbUsers([profileToAdminUser(currentAdmin)]);
    } finally {
      setLoading(false);
    }
  }, [supabase, currentAdmin]);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const { data, error } = await supabase.from("profiles").select("*");
        if (!active) return;
        if (!error && data && data.length > 0) {
          setDbUsers(data.map((r) => profileToAdminUser(r)));
        } else {
          setDbUsers([profileToAdminUser(currentAdmin)]);
        }
      } catch {
        if (active) setDbUsers([profileToAdminUser(currentAdmin)]);
      } finally {
        if (active) setLoading(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, [supabase, currentAdmin]);

  const users = useMemo(
    () => dbUsers.map((u) => ({ ...u, ...overrides[u.id] })),
    [dbUsers, overrides],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = users.filter(
      (u) =>
        (track === "all" || u.track === track) &&
        (status === "all" || u.status === status) &&
        (role === "all" || u.role === role) &&
        (q === "" || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)),
    );
    return filtered.sort((a, b) => {
      const dir = asc ? 1 : -1;
      if (sort === "name") return a.name.localeCompare(b.name) * dir;
      if (sort === "lastSeen") return a.lastSeen.localeCompare(b.lastSeen) * dir;
      return ((a[sort] as number) - (b[sort] as number)) * dir;
    });
  }, [users, query, track, status, role, sort, asc]);

  async function updateUserInDb(userId: string, patch: Partial<AdminUser>) {
    setDbUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...patch } : u)));
    setUser(userId, patch);
    if (detail && detail.id === userId) {
      setDetail((prev) => (prev ? { ...prev, ...patch } : null));
    }

    const dbPatch: Record<string, unknown> = {};
    if (patch.role) dbPatch.role = patch.role;
    if (patch.status) dbPatch.status = patch.status;
    if (typeof patch.xp === "number") dbPatch.xp = patch.xp;

    try {
      await supabase.from("profiles").update(dbPatch).eq("id", userId);
    } catch (err) {
      console.warn("Failed to update profile in Supabase:", err);
    }
  }

  async function updateManyInDb(userIds: string[], patch: Partial<AdminUser>) {
    setDbUsers((prev) =>
      prev.map((u) => (userIds.includes(u.id) ? { ...u, ...patch } : u)),
    );
    setMany(userIds, patch);

    const dbPatch: Record<string, unknown> = {};
    if (patch.role) dbPatch.role = patch.role;
    if (patch.status) dbPatch.status = patch.status;

    try {
      await supabase.from("profiles").update(dbPatch).in("id", userIds);
    } catch (err) {
      console.warn("Failed to update profiles in Supabase:", err);
    }
  }

  function toggleSort(key: SortKey) {
    if (sort === key) setAsc((a) => !a);
    else {
      setSort(key);
      setAsc(key === "name");
    }
  }

  function exportCsv() {
    const header = ["nama", "email", "jalur", "dusun", "tingkat", "xp", "runtutan", "status", "peran"];
    const lines = rows.map((u) =>
      [u.name, u.email, u.track, u.dusun, u.level + 1, u.xp, u.streak, u.status, u.role]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(","),
    );
    const blob = new Blob([[header.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pengguna-ngomong.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast(`${rows.length} ${t("admin.learners")} · CSV`);
  }

  const allShownSelected = rows.length > 0 && rows.every((r) => selected.includes(r.id));
  const filtered = query !== "" || track !== "all" || status !== "all" || role !== "all";

  function clearFilters() {
    setQuery("");
    setTrack("all");
    setStatus("all");
    setRole("all");
  }

  return (
    <>
      <AdminHead
        title={t("admin.users")}
        sub={t("admin.usersSub")}
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={loadUsers} disabled={loading}>
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              Muat Ulang
            </Button>
            <Button variant="outline" size="sm" onClick={exportCsv}>
              <Download size={15} />
              {t("admin.exportCsv")}
            </Button>
          </div>
        }
      />

      {/* ---------- filters ---------- */}
      <Panel className="mb-4">
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-faint"
            />
            <input
              className="field pl-9"
              placeholder={t("admin.searchUser")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Select
              label={t("admin.filterTrack")}
              value={track}
              onChange={(v) => setTrack(v as typeof track)}
              options={[
                ["all", t("common.all")],
                ["kids", t("ob.kid")],
                ["umkm", t("ob.umkm")],
              ]}
            />
            <Select
              label={t("admin.filterStatus")}
              value={status}
              onChange={(v) => setStatus(v as typeof status)}
              options={[
                ["all", t("common.all")],
                ["active", t("admin.statusActive")],
                ["idle", t("admin.statusIdle")],
                ["suspended", t("admin.statusSuspended")],
              ]}
            />
            <Select
              label={t("admin.filterRole")}
              value={role}
              onChange={(v) => setRole(v as typeof role)}
              options={[
                ["all", t("common.all")],
                ["learner", t("admin.roleLearner")],
                ["mentor", t("admin.roleMentor")],
                ["admin", t("admin.roleAdmin")],
              ]}
            />
          </div>
        </div>

        {selected.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 border-t border-edge bg-yellow px-4 py-3 text-forest">
            <span className="label-mono">
              {selected.length} {t("admin.selected")}
            </span>
            <button
              onClick={() => {
                updateManyInDb(selected, { status: "suspended" });
                toast(`${selected.length} ${t("admin.selected")} · ${t("admin.suspend")}`, "warn");
                setSelected([]);
              }}
              className="btn border border-forest bg-cream px-3 py-1.5 text-xs"
            >
              <Ban size={13} /> {t("admin.suspend")}
            </button>
            <button
              onClick={() => {
                updateManyInDb(selected, { status: "active" });
                toast(`${selected.length} ${t("admin.selected")} · ${t("admin.activate")}`);
                setSelected([]);
              }}
              className="btn border border-forest bg-cream px-3 py-1.5 text-xs"
            >
              <CircleCheck size={13} /> {t("admin.activate")}
            </button>
            <button
              onClick={() => setSelected([])}
              className="label-mono ml-auto underline underline-offset-2"
            >
              {t("common.cancel")}
            </button>
          </div>
        )}
      </Panel>

      {/* ---------- table ---------- */}
      <Panel>
        {loading ? (
          <div className="flex items-center justify-center p-12 text-ink-faint">
            <Loader2 size={24} className="animate-spin mr-2 text-forest" />
            <span className="label-mono">Memuat daftar pengguna real-time...</span>
          </div>
        ) : (
          <div className="thin-scroll overflow-x-auto">
            <table className="w-full min-w-[880px] text-left text-sm">
              <thead>
                <tr className="border-b border-edge bg-paper-2">
                  <th className="w-10 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={allShownSelected}
                      onChange={(e) => setSelected(e.target.checked ? rows.map((r) => r.id) : [])}
                      aria-label={t("common.all")}
                      className="h-4 w-4 accent-[var(--ink)]"
                    />
                  </th>
                  <SortTh label={t("admin.colName")} active={sort === "name"} onClick={() => toggleSort("name")} />
                  <Th>{t("admin.colTrack")}</Th>
                  <Th>{t("admin.colLevel")}</Th>
                  <SortTh label={t("admin.colXp")} active={sort === "xp"} onClick={() => toggleSort("xp")} />
                  <SortTh label={t("admin.colStreak")} active={sort === "streak"} onClick={() => toggleSort("streak")} />
                  <SortTh label={t("admin.colLastSeen")} active={sort === "lastSeen"} onClick={() => toggleSort("lastSeen")} />
                  <Th>{t("admin.colStatus")}</Th>
                  <Th>{t("admin.colRole")}</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-edge">
                {rows.map((u) => (
                  <tr
                    key={u.id}
                    className={cn(
                      "cursor-pointer transition-colors hover:bg-paper-2",
                      selected.includes(u.id) && "bg-yellow/15",
                    )}
                    onClick={() => setDetail(u)}
                  >
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selected.includes(u.id)}
                        onChange={(e) =>
                          setSelected((s) =>
                            e.target.checked ? [...s, u.id] : s.filter((x) => x !== u.id),
                          )
                        }
                        aria-label={u.name}
                        className="h-4 w-4 accent-[var(--ink)]"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{u.name}</p>
                      <p className="label-mono text-ink-faint text-xs">{u.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "label-mono rounded-full border border-forest px-2 py-0.5 text-forest text-xs",
                          u.track === "kids" ? "bg-yellow" : "bg-teal",
                        )}
                      >
                        {u.track === "kids" ? "anak" : "umkm"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-ink-soft">{u.level + 1}</td>
                    <td className="px-4 py-3 font-semibold">{u.xp.toLocaleString("id-ID")}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 text-ink-soft">
                        <Flame size={13} className={u.streak > 0 ? "text-terracotta" : ""} />
                        {u.streak}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-ink-soft">{formatDate(u.lastSeen, lang)}</td>
                    <td className="px-4 py-3">
                      <StatusPill status={u.status} t={t} />
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "label-mono rounded px-1.5 py-0.5 text-xs",
                          u.role === "admin"
                            ? "bg-mint text-forest font-semibold"
                            : u.role === "mentor"
                              ? "bg-yellow text-forest"
                              : "text-ink-soft",
                        )}
                      >
                        {u.role === "admin"
                          ? t("admin.roleAdmin")
                          : u.role === "mentor"
                            ? t("admin.roleMentor")
                            : t("admin.roleLearner")}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && rows.length === 0 && (
          <div className="px-5 py-12 text-center">
            <UserPlus size={32} className="mx-auto text-ink-faint mb-3 opacity-40" />
            <p className="text-sm text-ink-faint">{t("admin.noResults")}</p>
            {filtered && (
              <Button variant="outline" size="sm" className="mt-4" onClick={clearFilters}>
                {t("admin.clearFilters")}
              </Button>
            )}
          </div>
        )}

        <div className="flex items-center gap-3 border-t border-edge px-5 py-3">
          <span className="label-mono text-ink-faint">
            {rows.length} {t("common.of")} {users.length} {t("admin.users").toLowerCase()}
          </span>
          {filtered && (
            <button
              onClick={clearFilters}
              className="label-mono ml-auto text-ink-soft underline underline-offset-2 hover:text-ink"
            >
              {t("admin.clearFilters")}
            </button>
          )}
        </div>
      </Panel>

      {/* ---------- detail drawer ---------- */}
      {detail && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            className="absolute inset-0 bg-forest/40 backdrop-blur-[2px]"
            onClick={() => setDetail(null)}
            aria-label={t("common.close")}
          />
          <aside className="relative flex h-full w-full max-w-[420px] flex-col overflow-y-auto border-l border-edge bg-paper p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="label-mono text-ink-faint">{t("admin.userDetail")}</span>
                <h2 className="d-sm mt-1">{detail.name}</h2>
                <p className="label-mono mt-1 text-ink-faint">{detail.email}</p>
              </div>
              <button
                onClick={() => setDetail(null)}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-edge"
                aria-label={t("common.close")}
              >
                <X size={17} />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <MiniStat icon={<Star size={14} />} value={detail.xp.toLocaleString("id-ID")} label={t("common.xp")} accent="bg-yellow" />
              <MiniStat icon={<Flame size={14} />} value={detail.streak} label={t("profile.streak")} accent="bg-mint" />
            </div>

            <dl className="mt-6 divide-y divide-edge border-y border-edge">
              <Field label={t("admin.colTrack")} value={detail.track === "kids" ? t("ob.kid") : t("ob.umkm")} />
              <Field label="Segmen" value={detail.segment} />
              <Field label="Dusun" value={detail.dusun} />
              <Field label={t("admin.colLevel")} value={String(detail.level + 1)} />
              <Field label={t("profile.lessonsDone")} value={String(detail.lessonsDone)} />
              <Field label={t("profile.joined")} value={formatDate(detail.joined, lang)} />
              <Field label={t("admin.colLastSeen")} value={formatDate(detail.lastSeen, lang)} />
            </dl>

            <div className="mt-6">
              <p className="label-mono mb-2 text-ink-faint">{t("admin.colRole")}</p>
              <div className="flex gap-2">
                {(["learner", "mentor", "admin"] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      updateUserInDb(detail.id, { role: r });
                      toast(`${t("admin.colRole")}: ${r}`);
                    }}
                    className={cn(
                      "flex-1 rounded-md border px-3 py-2 text-xs font-medium transition-colors",
                      detail.role === r
                        ? "border-forest bg-mint text-forest font-semibold"
                        : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                    )}
                  >
                    {r === "admin"
                      ? t("admin.roleAdmin")
                      : r === "mentor"
                        ? t("admin.roleMentor")
                        : t("admin.roleLearner")}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto space-y-2 pt-8">
              {detail.status === "suspended" ? (
                <Button
                  full
                  onClick={() => {
                    updateUserInDb(detail.id, { status: "active" });
                    toast(t("admin.activate"));
                  }}
                >
                  <CircleCheck size={16} />
                  {t("admin.activate")}
                </Button>
              ) : (
                <Button
                  variant="outline"
                  full
                  className="!border-terracotta !text-terracotta"
                  onClick={() => {
                    updateUserInDb(detail.id, { status: "suspended" });
                    toast(t("admin.suspend"), "warn");
                  }}
                >
                  <Ban size={16} />
                  {t("admin.suspend")}
                </Button>
              )}
              <Button
                variant="ghost"
                full
                onClick={() => {
                  updateUserInDb(detail.id, { xp: 0 });
                  toast(t("admin.resetProgress"), "warn");
                }}
              >
                {t("admin.resetProgress")}
              </Button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */

function Th({ children }: { children: React.ReactNode }) {
  return <th className="label-mono px-4 py-3 font-normal text-ink-faint">{children}</th>;
}

function SortTh({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <th className="px-4 py-3">
      <button
        onClick={onClick}
        className={cn(
          "label-mono inline-flex items-center gap-1 transition-colors",
          active ? "text-ink" : "text-ink-faint hover:text-ink",
        )}
      >
        {label}
        <ArrowUpDown size={11} />
      </button>
    </th>
  );
}

function StatusPill({
  status,
  t,
}: {
  status: UserStatus;
  t: (k: StringKey) => string;
}) {
  const label =
    status === "active"
      ? t("admin.statusActive")
      : status === "idle"
        ? t("admin.statusIdle")
        : t("admin.statusSuspended");

  return (
    <span
      className={cn(
        "label-mono inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5",
        status === "active" && "border-forest bg-mint text-forest",
        status === "idle" && "border-edge text-ink-faint",
        status === "suspended" && "border-terracotta text-terracotta",
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "active" && "bg-forest",
          status === "idle" && "bg-ink-faint",
          status === "suspended" && "bg-terracotta",
        )}
      />
      {label}
    </span>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <label className="flex items-center gap-2 rounded-md border border-edge px-2.5 py-1.5">
      <span className="label-mono text-ink-faint">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent text-sm font-medium text-ink outline-none"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

function MiniStat({
  icon,
  value,
  label,
  accent,
}: {
  icon: React.ReactNode;
  value: React.ReactNode;
  label: string;
  accent: string;
}) {
  return (
    <div className={cn("rounded-xl border border-forest p-3 text-forest", accent)}>
      <span className="opacity-70">{icon}</span>
      <p className="font-display mt-1 text-xl font-extrabold">{value}</p>
      <p className="label-mono mt-0.5 opacity-70">{label}</p>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="label-mono text-ink-faint">{label}</dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  );
}
