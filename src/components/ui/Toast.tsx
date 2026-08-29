"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { Check, Info, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Small confirmation strip.
 *
 * The console writes straight to localStorage, so without this an operator
 * clicks "suspend" or "publish" and gets no acknowledgement that anything
 * happened beyond a row quietly changing colour.
 */
type Tone = "ok" | "info" | "warn";

interface Toast {
  id: number;
  message: string;
  tone: Tone;
}

const ToastCtx = createContext<(message: string, tone?: Tone) => void>(() => {});

export const useToast = () => useContext(ToastCtx);

const ICON = { ok: Check, info: Info, warn: TriangleAlert } as const;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const next = useRef(0);

  const push = useCallback((message: string, tone: Tone = "ok") => {
    const id = ++next.current;
    setToasts((list) => [...list.slice(-2), { id, message, tone }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 2800);
  }, []);

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4"
        role="status"
        aria-live="polite"
      >
        {toasts.map((t) => {
          const Icon = ICON[t.tone];
          return (
            <div
              key={t.id}
              className={cn(
                "anim-rise pointer-events-auto flex items-center gap-2.5 rounded-full border border-forest px-4 py-2.5 text-sm font-medium text-forest shadow-[2px_3px_0_0_rgba(26,51,0,0.16)]",
                t.tone === "ok" && "bg-mint",
                t.tone === "info" && "bg-teal",
                t.tone === "warn" && "bg-yellow",
              )}
            >
              <Icon size={15} strokeWidth={2.5} />
              {t.message}
            </div>
          );
        })}
      </div>
    </ToastCtx.Provider>
  );
}
