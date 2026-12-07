import { describe, expect, it } from "vitest";
import type { Line, LineKey } from "../engine/types";
import { en } from "./en";
import { format, pickVariant, resolveLine } from "./format";
import { th } from "./th";
import type { LineDictionary } from "./types";

const placeholders = (s: string) => s.match(/\{\w+\}/g) ?? [];

describe("line dictionaries", () => {
  it("th and en have the same keys and the same variant count per key", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(th).sort());
    for (const key of Object.keys(th) as LineKey[]) {
      expect(en[key].length, key).toBe(th[key].length);
    }
  });

  it("variants are non-empty, trimmed and contain no · separator", () => {
    for (const dict of [th, en]) {
      for (const variants of Object.values(dict)) {
        for (const v of variants) {
          expect(v).toBe(v.trim());
          expect(v.length).toBeGreaterThan(0);
          expect(v).not.toContain("·");
        }
      }
    }
  });

  it("spot-checks spec §5 copy in both locales", () => {
    expect(th["annoyed.locked"]).toEqual(["ยังงอนอยู่นะ"]);
    expect(en["annoyed.locked"]).toEqual(["Still mad at you. Hmph."]);
    expect(th.idle).toEqual(["มองอะไรเมี้ยว", "ว่างไหม มาเล่นกัน"]);
    expect(en["happy.belly"]).toEqual(["Soft, isn't it?", "Only a little, okay?"]);
  });

  // พิสูจน์ว่าคีย์ผูกกับ LineKey: ขาดหรือเกินแล้ว tsc ต้อง fail (ถ้า tsc ไม่ fail @ts-expect-error จะ fail แทน)
  it("rejects a dictionary that drifts from LineKey at compile time", () => {
    // @ts-expect-error ขาดคีย์
    const missing: LineDictionary = { ...th, idle: undefined };
    // @ts-expect-error คีย์เกิน
    const extra: LineDictionary = { ...th, "not.a.key": ["x"] };
    // @ts-expect-error ขาดคีย์ (literal)
    const omitted: LineDictionary = { idle: ["x"] };
    expect([missing, extra, omitted]).toHaveLength(3);
  });
});

describe("pickVariant / resolveLine", () => {
  it("maps roll in [0,1) onto the group", () => {
    const g = ["a", "b"] as const;
    expect(pickVariant(g, 0)).toBe("a");
    expect(pickVariant(g, 0.49)).toBe("a");
    expect(pickVariant(g, 0.5)).toBe("b");
    expect(pickVariant(g, 0.999)).toBe("b");
    expect(pickVariant(g, 1)).toBe("b");
    expect(pickVariant(g, -1)).toBe("a");
  });

  it("resolves a Line through its dictionary", () => {
    const line: Line = { key: "idle", roll: 0.9, id: 1 };
    expect(resolveLine(th, line)).toBe("ว่างไหม มาเล่นกัน");
    expect(resolveLine(en, { ...line, roll: 0 })).toBe("What are you looking at? Meow.");
  });
});

describe("format", () => {
  it("replaces {n} {m} {v}", () => {
    expect(format("Treat ({n} left)", { n: 2 })).toBe("Treat (2 left)");
    expect(format("ขนมหมด อีก {m} นาที", { m: 7 })).toBe("ขนมหมด อีก 7 นาที");
    expect(format("{v}/100 {v}", { v: 64 })).toBe("64/100 64");
  });

  it("leaves unknown placeholders visible", () => {
    expect(format("a {x} b", {})).toBe("a {x} b");
    expect(placeholders("{n} {m}")).toEqual(["{n}", "{m}"]);
  });
});
