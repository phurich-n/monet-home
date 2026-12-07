// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { onFirstIntent } from "./afterIntent";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("onFirstIntent", () => {
  it("fires once on the first pointerdown", () => {
    const cb = vi.fn();
    onFirstIntent(window, cb, 4000);
    window.dispatchEvent(new Event("pointerdown"));
    window.dispatchEvent(new Event("keydown"));
    vi.advanceTimersByTime(10000);
    expect(cb).toHaveBeenCalledTimes(1);
  });

  it("falls back to the delay after load when nothing happens", () => {
    const cb = vi.fn();
    onFirstIntent(window, cb, 4000); // jsdom: readyState complete
    vi.advanceTimersByTime(3999);
    expect(cb).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(cb).toHaveBeenCalledTimes(1);
  });

  it("does not fire after cleanup", () => {
    const cb = vi.fn();
    onFirstIntent(window, cb, 4000)();
    window.dispatchEvent(new Event("keydown"));
    vi.advanceTimersByTime(10000);
    expect(cb).not.toHaveBeenCalled();
  });
});
