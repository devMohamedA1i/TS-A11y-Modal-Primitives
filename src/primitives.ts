export const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export interface FocusableLike {
  focus(): void;
  disabled?: boolean;
}

export function nextFocusIndex(current: number, count: number, shiftKey: boolean): number {
  if (count <= 0) return -1;
  if (current < 0) return 0;
  if (shiftKey) return (current - 1 + count) % count;
  return (current + 1) % count;
}

export function trapTab(currentIndex: number, count: number, shiftKey: boolean): number {
  return nextFocusIndex(currentIndex, count, shiftKey);
}

export function collectFocusable<T extends FocusableLike>(elements: Iterable<T>): T[] {
  return [...elements].filter((el) => !el.disabled);
}

export function focusElementAt(elements: FocusableLike[], index: number): boolean {
  const element = elements[index];
  if (!element) return false;
  element.focus();
  return true;
}

export interface ScrollLockHandle {
  release(): void;
  previousOverflow: string;
}

export function lockScroll(doc: Document = document): ScrollLockHandle {
  const previousOverflow = doc.body.style.overflow;
  doc.body.style.overflow = "hidden";
  let released = false;
  return {
    previousOverflow,
    release() {
      if (released) return;
      released = true;
      doc.body.style.overflow = previousOverflow;
    },
  };
}

export function isEscapeKey(event: { key: string }): boolean {
  return event.key === "Escape";
}

export function shouldCloseOnBackdropClick(event: { target: unknown; currentTarget: unknown }): boolean {
  return event.target === event.currentTarget;
}
