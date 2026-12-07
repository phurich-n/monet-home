import { describe, expect, it } from "vitest";

// เอกสาร DESIGN.md §2.6: hover/active ห้ามมี transform เมื่อ reduced motion จึงต้องห่อด้วย motion-safe: ทุกที่
const sources = import.meta.glob("./*.tsx", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

describe("reduced motion", () => {
  it("every hover/active translate, rotate or scale utility is behind motion-safe:", () => {
    const offenders: string[] = [];
    for (const [file, text] of Object.entries(sources)) {
      for (const m of text.matchAll(/[^\s"'`]*(?:hover|active):-?(?:translate|rotate|scale)[^\s"'`]*/g)) {
        if (!m[0].startsWith("motion-safe:")) offenders.push(`${file}: ${m[0]}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
