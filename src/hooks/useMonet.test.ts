// @vitest-environment jsdom
import { createElement, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CONSTANTS } from "../engine/constants";
import { FIRST_VISIT, STORAGE_KEY } from "../engine/saved";
import { useMonet, type UseMonet } from "./useMonet";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// renderHook เล็ก ๆ ไม่ดึง @testing-library เพิ่ม: จำเป็นแค่ mount, อ่านค่าล่าสุด, unmount
function mountHook(strict = true) {
  const box: { current: UseMonet | null } = { current: null };
  const Probe = () => {
    box.current = useMonet();
    return null;
  };
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => {
    root.render(strict ? createElement(StrictMode, null, createElement(Probe)) : createElement(Probe));
  });
  return {
    get: (): UseMonet => {
      if (box.current === null) throw new Error("hook not rendered");
      return box.current;
    },
    unmount: () => act(() => root.unmount()),
  };
}

const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

let hidden = false;
const setHidden = (value: boolean) => {
  hidden = value;
  act(() => void document.dispatchEvent(new Event("visibilitychange")));
};

const START = new Date("2026-12-07T10:00:00Z").getTime();

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(START);
  hidden = false;
  Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
  localStorage.clear();
  // index.html ไม่ได้โหลดใน jsdom จึงสร้าง meta description เอง
  for (const [attr, key] of [["name", "description"], ["property", "og:title"], ["property", "og:description"]] as const) {
    if (!document.querySelector(`meta[${attr}="${key}"]`)) {
      const meta = document.createElement("meta");
      meta.setAttribute(attr, key);
      document.head.append(meta);
    }
  }
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("useMonet ticking", () => {
  it("feeds tick to the engine: idle -> yawn -> sleeping on its own timers", () => {
    const h = mountHook();
    expect(h.get().mood).toBe("idle");
    advance(CONSTANTS.idleToYawnMs - 1_000);
    expect(h.get().mood).toBe("idle");
    advance(1_000);
    expect(h.get().mood).toBe("yawn");
    advance(CONSTANTS.yawnMs);
    expect(h.get().mood).toBe("sleeping");
    h.unmount();
  });

  it("decays affection by one per minute", () => {
    const h = mountHook();
    advance(CONSTANTS.decayIntervalMs);
    expect(h.get().affection).toBe(FIRST_VISIT.affection - 1);
    h.unmount();
  });

  it("clears its interval and listener on unmount, also under StrictMode", () => {
    const h = mountHook(true);
    expect(vi.getTimerCount()).toBe(1);
    h.unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("useMonet visibility", () => {
  it("does not count idle or decay while hidden, and resumes the remaining time", () => {
    const h = mountHook();
    advance(10_000);
    setHidden(true);
    advance(10 * 60_000);
    expect(h.get().mood).toBe("idle");
    expect(h.get().affection).toBe(FIRST_VISIT.affection);

    setHidden(false);
    advance(CONSTANTS.idleToYawnMs - 10_000 - 1_000);
    expect(h.get().mood).toBe("idle");
    advance(1_000);
    expect(h.get().mood).toBe("yawn");
    h.unmount();
  });

  it("starts paused when mounted in an already hidden tab", () => {
    hidden = true;
    const h = mountHook();
    advance(CONSTANTS.idleToYawnMs * 2);
    expect(h.get().mood).toBe("idle");
    setHidden(false);
    advance(CONSTANTS.idleToYawnMs);
    expect(h.get().mood).toBe("yawn");
    h.unmount();
  });
});

describe("useMonet storage", () => {
  it("loads saved progress and persists changes, including lang", () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...FIRST_VISIT, affection: 20.6, lang: "en", peakSeen: true, lastVisit: START - 1_000 }),
    );
    const h = mountHook();
    expect(h.get().affection).toBe(21);
    expect(h.get().peakSeen).toBe(true);
    expect(h.get().lang).toBe("en");

    act(() => h.get().dispatch({ type: "setLang", lang: "th" }));
    act(() => h.get().dispatch({ type: "setMuted", muted: false }));
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    expect(saved).toMatchObject({ lang: "th", muted: false, affection: 21 });
    h.unmount();
  });

  it("keeps <html lang>, title and meta description in step with the locale: saved en, then setLang both ways", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...FIRST_VISIT, lang: "en" }));
    const h = mountHook();
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toBe("Monet | A tortie ex-stray");
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe("Monet | A tortie ex-stray");
    expect(document.querySelector('meta[property="og:description"]')?.getAttribute("content")).toContain("A tortie ex-stray");
    act(() => h.get().dispatch({ type: "setLang", lang: "th" }));
    expect(document.documentElement.lang).toBe("th");
    expect(document.title).toBe("โมเน่ | แมวสามสีอดีตแมวจร");
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toContain("แมวสามสี");
    act(() => h.get().dispatch({ type: "setLang", lang: "en" }));
    expect(document.documentElement.lang).toBe("en");
    h.unmount();
  });

  it("greets a returning visitor from the lastVisit read before the first save", () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...FIRST_VISIT, lastVisit: START - CONSTANTS.returningAfterMs - 1 }),
    );
    const h = mountHook();
    expect(h.get().mood).toBe("curious");
    expect(h.get().line?.key).toBe("welcome.back");
    h.unmount();
  });

  it("still plays with storage blocked on read and write, without console errors", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("blocked", "QuotaExceededError");
    });

    const h = mountHook();
    expect(h.get().affection).toBe(FIRST_VISIT.affection);
    expect(h.get().lang).toBe(FIRST_VISIT.lang);
    expect(h.get().muted).toBe(FIRST_VISIT.muted);

    act(() => h.get().dispatch({ type: "treat" }));
    expect(h.get().mood).toBe("eating");
    expect(h.get().affection).toBe(FIRST_VISIT.affection + CONSTANTS.gainTreat);
    advance(CONSTANTS.idleToYawnMs);
    expect(error).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
    h.unmount();
  });
});

describe("useMonet treat quota", () => {
  it("counts treats down and refills with time, without any other event", () => {
    const h = mountHook();
    expect(h.get().treatsLeft).toBe(CONSTANTS.treatLimit);
    for (let i = 0; i < CONSTANTS.treatLimit; i++) {
      act(() => h.get().dispatch({ type: "treat" }));
      advance(CONSTANTS.eatingMs); // eating ต้องจบก่อนถึงให้ treat ถัดไปได้
    }
    expect(h.get().treatsLeft).toBe(0);
    expect(h.get().minutesUntilTreat).toBeGreaterThan(0);

    advance(CONSTANTS.treatWindowMs);
    expect(h.get().treatsLeft).toBe(CONSTANTS.treatLimit);
    expect(h.get().minutesUntilTreat).toBe(0);
    h.unmount();
  });
});
