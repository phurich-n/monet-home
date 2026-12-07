import { describe, expect, it } from "vitest";
import { FIRST_VISIT, parseSaved, serializeSaved } from "./saved";

const NOW = 1_000_000;

describe("parseSaved", () => {
  it.each([
    ["null (nothing stored)", null],
    ["broken JSON", "{nope"],
    ["a number", "42"],
    ["an array", "[1,2]"],
    ["null JSON", "null"],
  ])("falls back to first-visit defaults for %s", (_n, raw) => {
    expect(parseSaved(raw, NOW)).toEqual(FIRST_VISIT);
  });

  it("round-trips a valid save", () => {
    const saved = {
      affection: 64,
      treatTimestamps: [NOW - 5000, NOW - 1000],
      muted: false,
      peakSeen: true,
      lastVisit: NOW - 60_000,
      lang: "en" as const,
    };
    expect(parseSaved(serializeSaved(saved), NOW)).toEqual(saved);
  });

  it("falls back per field without losing the rest", () => {
    const raw = JSON.stringify({
      affection: "lots",
      treatTimestamps: "x",
      muted: 1,
      peakSeen: "yes",
      lastVisit: null,
      lang: "fr",
    });
    expect(parseSaved(raw, NOW)).toEqual(FIRST_VISIT);
    const mixed = parseSaved(JSON.stringify({ affection: 50, lang: "xx" }), NOW);
    expect(mixed.affection).toBe(50);
    expect(mixed.lang).toBe("th");
  });

  it("missing lang (older save) means th", () => {
    expect(parseSaved(JSON.stringify({ affection: 30 }), NOW).lang).toBe("th");
  });

  it("clamps affection into 0..100", () => {
    expect(parseSaved(JSON.stringify({ affection: 500 }), NOW).affection).toBe(100);
    expect(parseSaved(JSON.stringify({ affection: -9 }), NOW).affection).toBe(0);
  });

  it("rounds affection to an integer before clamping", () => {
    const affection = (n: unknown) =>
      parseSaved(JSON.stringify({ affection: n }), NOW).affection;
    expect(affection(20.6)).toBe(21);
    expect(affection(20.4)).toBe(20);
    expect(affection(99.6)).toBe(100);
    expect(affection(-0.4)).toBe(0);
    // NaN/Infinity ถูก JSON.stringify เป็น null จึงทดสอบทั้งทางนั้นและค่าที่ไม่ใช่ตัวเลข
    expect(affection(Number.NaN)).toBe(FIRST_VISIT.affection);
    expect(affection("20.6")).toBe(FIRST_VISIT.affection);
  });

  it("drops non-numbers and future timestamps", () => {
    const raw = JSON.stringify({
      treatTimestamps: [NOW - 1, NOW + 1, "a", null, Number.NaN],
      lastVisit: NOW + 5,
    });
    const parsed = parseSaved(raw, NOW);
    expect(parsed.treatTimestamps).toEqual([NOW - 1]);
    expect(parsed.lastVisit).toBeNull();
  });
});
