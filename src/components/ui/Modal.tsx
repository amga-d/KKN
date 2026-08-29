"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * One dialog for the whole app.
 *
 * Every sheet in here previously re-implemented the same backdrop button and
 * none of them closed on Escape or trapped focus, so a keyboard user could tab
 * straight out of an open dialog into the page behind it.
 *
 * On phones it rises from the bottom edge (thumb reach); from `sm` up it
 * centres.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  size = "md",
  labelledBy,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg";
  labelledBy?: string;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const restoreTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    restoreTo.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusable = () =>
      Array.from(
        panel.current?.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null);

    // Move focus into the dialog so the next Tab stays inside it.
    const first = focusable()[0] ?? panel.current;
    first?.focus?.();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.body.style.overflow = previousOverflow;
      restoreTo.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-5">
      <div
        className="absolute inset-0 bg-forest/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={labelledBy ? undefined : title}
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={cn(
          "anim-sheet relative flex max-h-[92vh] w-full flex-col rounded-t-[20px] border-t border-edge bg-paper sm:rounded-[16px] sm:border",
          size === "sm" && "sm:max-w-sm",
          size === "md" && "sm:max-w-md",
          size === "lg" && "sm:max-w-lg",
        )}
      >
        {title && (
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-edge px-6 py-4">
            <h2 className="d-sm">{title}</h2>
            <button
              onClick={onClose}
              aria-label="Tutup"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-edge text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              <X size={17} />
            </button>
          </div>
        )}

        <div className="thin-scroll min-h-0 flex-1 overflow-y-auto p-6">{children}</div>

        {footer && (
          <div className="shrink-0 border-t border-edge px-6 py-4">{footer}</div>
        )}
      </div>
    </div>
  );
}
