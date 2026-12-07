import { describe, expect, it } from "vitest";
import { MOODS } from "../engine/types";
import { lineText, t } from "./index";
import { uiEn, uiTh } from "./ui";
import type { UiDictionary } from "./ui";

const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort();

describe("ui dictionaries", () => {
  it("th and en have the same keys and the same placeholders per key", () => {
    expect(Object.keys(uiEn).sort()).toEqual(Object.keys(uiTh).sort());
    for (const key of Object.keys(uiTh) as (keyof UiDictionary)[]) {
      expect(placeholders(uiEn[key]), key).toEqual(placeholders(uiTh[key]));
      expect(uiTh[key].length, key).toBeGreaterThan(0);
      expect(uiEn[key].length, key).toBeGreaterThan(0);
    }
  });

  it("has alt text for every mood in both locales", () => {
    for (const mood of MOODS) {
      expect(t("th", `mood.alt.${mood}`)).not.toBe("");
      expect(t("en", `mood.alt.${mood}`)).not.toBe("");
    }
  });

  it("spot-checks spec §5/§6 copy", () => {
    expect(uiTh["stage.hint"]).toBe("ลูบหัว เกาคาง ให้ขนม หรือโยนของเล่นก็ได้นะ");
    expect(uiEn["btn.lang.aria"]).toBe("เปลี่ยนเป็นภาษาไทย");
    expect(uiEn["mood.alt.sleeping"]).toBe("Monet curled up asleep");
  });

  // ขาดหรือเกินแล้ว tsc ต้อง fail (ถ้า tsc ไม่ fail @ts-expect-error จะ fail แทน)
  it("rejects a dictionary that drifts from UiKey at compile time", () => {
    // @ts-expect-error ขาดคีย์
    const missing: UiDictionary = { ...uiTh, "hero.cta": undefined };
    // @ts-expect-error คีย์เกิน
    const extra: UiDictionary = { ...uiTh, "not.a.key": "x" };
    // @ts-expect-error ขาด mood alt (literal)
    const omitted: UiDictionary = { "hero.title": "x" };
    expect([missing, extra, omitted]).toHaveLength(3);
  });
});

describe("t / lineText", () => {
  it("formats placeholders", () => {
    expect(t("th", "meter.label", { v: 64 })).toBe("ความรัก 64/100");
    expect(t("en", "meter.label", { v: 64 })).toBe("Affection 64/100");
  });

  it("resolves a line per locale", () => {
    expect(lineText("en", { key: "woken", roll: 0, id: 1 })).toBe("Who woke me up? Rude.");
  });
});
