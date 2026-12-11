import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { collectFocusable, isEscapeKey, lockScroll, shouldCloseOnBackdropClick, trapTab } from "./primitives.js";

function useModalBehavior(active: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return undefined;
    const unlock = lockScroll();
    const previouslyFocused = document.activeElement as HTMLElement | null;

    function onKeyDown(event: KeyboardEvent) {
      if (isEscapeKey(event)) {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !ref.current) return;
      const focusable = collectFocusable(Array.from(ref.current.querySelectorAll<HTMLElement>("[data-focusable], button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])")));
      if (focusable.length === 0) return;
      const current = focusable.indexOf(document.activeElement as HTMLElement);
      event.preventDefault();
      const next = trapTab(current, focusable.length, event.shiftKey);
      focusable[next]?.focus();
    }

    document.addEventListener("keydown", onKeyDown);
    const first = ref.current?.querySelector<HTMLElement>("[data-autofocus]") ?? ref.current?.firstElementChild as HTMLElement | null;
    first?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      unlock.release();
      previouslyFocused?.focus?.();
    };
  }, [active, onClose]);

  return ref;
}

export function Dialog({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
}) {
  const ref = useModalBehavior(open, onClose);
  if (!open) return null;
  return createPortal(
    <div onMouseDown={(event) => { if (shouldCloseOnBackdropClick(event)) onClose(); }} style={{ position: "fixed", inset: 0 }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={label}>
        {children}
      </div>
    </div>,
    document.body,
  );
}

export function Drawer({
  open,
  onClose,
  side = "right",
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  side?: "left" | "right";
  label: string;
  children: React.ReactNode;
}) {
  const ref = useModalBehavior(open, onClose);
  if (!open) return null;
  return createPortal(
    <div ref={ref} role="dialog" aria-modal="true" aria-label={label} data-side={side}>
      <button type="button" onClick={onClose} aria-label="Close drawer">×</button>
      {children}
    </div>,
    document.body,
  );
}

export function Popover({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(event: KeyboardEvent) {
      if (isEscapeKey(event)) onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div ref={ref} role="dialog" aria-label={label}>
      {children}
    </div>
  );
}
