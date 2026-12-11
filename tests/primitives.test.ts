import { describe, expect, it, vi } from "vitest";
import {
  collectFocusable,
  focusElementAt,
  isEscapeKey,
  lockScroll,
  shouldCloseOnBackdropClick,
  trapTab,
} from "../src/primitives";

describe("a11y primitives", () => {
  it("traps tab navigation with wraparound", () => {
    expect(trapTab(2, 3, false)).toBe(0);
    expect(trapTab(0, 3, true)).toBe(2);
    expect(trapTab(0, 0, false)).toBe(-1);
  });

  it("filters disabled focusables and focuses by index", () => {
    const a = { focus: vi.fn() };
    const b = { focus: vi.fn(), disabled: true };
    const c = { focus: vi.fn() };
    const list = collectFocusable([a, b, c]);
    expect(list).toEqual([a, c]);
    expect(focusElementAt(list, 1)).toBe(true);
    expect(c.focus).toHaveBeenCalledOnce();
  });

  it("locks and restores scroll", () => {
    const doc = { body: { style: { overflow: "auto" } } } as unknown as Document;
    const handle = lockScroll(doc);
    expect((doc.body.style as any).overflow).toBe("hidden");
    handle.release();
    expect((doc.body.style as any).overflow).toBe("auto");
    handle.release();
    expect((doc.body.style as any).overflow).toBe("auto");
  });

  it("detects escape and backdrop clicks", () => {
    const target = {};
    expect(isEscapeKey({ key: "Escape" })).toBe(true);
    expect(shouldCloseOnBackdropClick({ target, currentTarget: target })).toBe(true);
    expect(shouldCloseOnBackdropClick({ target: {}, currentTarget: target })).toBe(false);
  });
});
