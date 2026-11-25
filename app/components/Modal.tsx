"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EASE } from "@/lib/motion";

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

/**
 * A dialog that rises from the bottom edge on phones (thumb reach) and sits
 * centred on larger screens. Escape and a tap outside close it unless
 * `locked` is set (e.g. while a request is in flight). Keyboard focus moves
 * into it, stays inside while it's open, and goes back where it was after.
 */
export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  icon,
  locked = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  locked?: boolean;
  children: React.ReactNode;
}) {
  const titleId = useId();
  const dialog = useRef<HTMLDivElement>(null);
  // The latest close handler, read from the key handler without re-running the effect.
  const latest = useRef({ onClose, locked });
  useEffect(() => { latest.current = { onClose, locked }; });

  useEffect(() => {
    if (!open) return;
    const returnTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    // Move focus in, unless a field inside already took it (autoFocus).
    const frame = requestAnimationFrame(() => {
      const el = dialog.current;
      if (el && !el.contains(document.activeElement)) (el.querySelector<HTMLElement>(FOCUSABLE) ?? el).focus();
    });
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && !latest.current.locked) { latest.current.onClose(); return; }
      if (e.key !== "Tab" || !dialog.current) return;
      const items = [...dialog.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (items.length === 0) { e.preventDefault(); return; }
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
      returnTo?.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 sm:p-4"
          onClick={() => !locked && onClose()}
        >
          <motion.div
            ref={dialog}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md max-h-[92svh] overflow-y-auto outline-none bg-card border-2 border-ink rounded-t-3xl sm:rounded-2xl shadow-[0_-4px_0_var(--shadow)] sm:shadow-[5px_5px_0_var(--shadow)] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6"
          >
            <div aria-hidden="true" className="mx-auto mb-4 h-1.5 w-10 rounded-full sm:hidden" style={{ background: "var(--line-soft)" }} />
            <div className="flex items-start gap-3 mb-5">
              {icon && (
                <div className="w-11 h-11 shrink-0 rounded-xl border-2 border-ink bg-hl text-hl-ink flex items-center justify-center">
                  {icon}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h2 id={titleId} className="font-heading text-2xl text-ink leading-tight">{title}</h2>
                {subtitle && <p className="text-ink-muted text-sm font-semibold mt-0.5">{subtitle}</p>}
              </div>
              <button
                onClick={onClose}
                disabled={locked}
                aria-label="Close"
                className="-mr-2 -mt-1 w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg text-ink-muted hover:text-ink disabled:opacity-40 focus-ring"
              >
                <X size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
