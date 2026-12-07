import { describe, expect, it } from "vitest";
import { createStrokeTracker, ZONE_RECTS, zoneAt } from "./petting";

describe("zoneAt", () => {
  it("ตรงกับตาราง DESIGN.md §3.4", () => {
    expect(ZONE_RECTS.head.left).toBeCloseTo(33.8, 1);
    expect(ZONE_RECTS.head.top).toBeCloseTo(15.8, 1);
    expect(ZONE_RECTS.chin.bottom).toBeCloseTo(48.2, 1);
    expect(ZONE_RECTS.belly.right).toBeCloseTo(77.0, 1);
  });
  it("หา head/chin และช่องว่างระหว่างโซนเป็น null", () => {
    expect(zoneAt(50, 25)).toBe("head");
    expect(zoneAt(50, 42)).toBe("chin");
    expect(zoneAt(50, 35)).toBeNull();
    expect(zoneAt(50, 60)).toBe("belly");
    expect(zoneAt(50, 80)).toBeNull();
  });
});

describe("createStrokeTracker", () => {
  it("40 px ในโซนเดียว = 1 stroke และเศษทบต่อ", () => {
    const t = createStrokeTracker(40);
    t.start("head", 0, 0);
    expect(t.move("head", 30, 0)).toBe(0);
    expect(t.move("head", 50, 0)).toBe(1); // 50px → 1 เศษ 10
    expect(t.move("head", 130, 0)).toBe(2); // 10+80
  });
  it("ออกนอกโซนหรือเปลี่ยนโซนแล้วเริ่มนับใหม่", () => {
    const t = createStrokeTracker(40);
    t.start("head", 0, 0);
    t.move("head", 30, 0);
    expect(t.move(null, 60, 0)).toBe(0);
    expect(t.move("head", 80, 0)).toBe(0); // กลับเข้าโซน ระยะเดิมหายไป
    expect(t.move("chin", 120, 0)).toBe(0);
    expect(t.move("chin", 160, 0)).toBe(1);
  });
  it("ไม่ได้กดอยู่ = ไม่นับ", () => {
    const t = createStrokeTracker(40);
    expect(t.move("head", 100, 0)).toBe(0);
    t.start("head", 0, 0);
    t.end();
    expect(t.move("head", 100, 0)).toBe(0);
  });
});
