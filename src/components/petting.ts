import { CONSTANTS } from "../engine/constants";
import type { HitZone } from "../engine/types";

/** กล่อง hit zone เป็น % ของเวที (0–100) */
export interface ZoneRect {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

// head anchor และ H ตาม DESIGN.md §3.4: จุดกึ่งกลางระหว่างตา = 50% / 32%, H = 27% ของความกว้างเวที
const ANCHOR_X = 50;
const ANCHOR_Y = 32;
const H_PCT_OF_WIDTH = 27;
// เวที 4:5 → 1 H ในแนวตั้งเป็น % ของความสูง = H% ของความกว้าง × (กว้าง/สูง = 0.8)
const H_PCT_OF_HEIGHT = H_PCT_OF_WIDTH * 0.8;

/** ระยะเป็นหน่วย H นับจาก anchor (spec §3.1) แปลงเป็น % ของเวที ไม่ผูกกับพิกเซลของรูปใดรูปหนึ่ง */
const zoneFromH = (x0: number, x1: number, y0: number, y1: number): ZoneRect => ({
  left: ANCHOR_X + x0 * H_PCT_OF_WIDTH,
  right: ANCHOR_X + x1 * H_PCT_OF_WIDTH,
  top: ANCHOR_Y + y0 * H_PCT_OF_HEIGHT,
  bottom: ANCHOR_Y + y1 * H_PCT_OF_HEIGHT,
});

export const ZONE_RECTS: Readonly<Record<HitZone, ZoneRect>> = {
  head: zoneFromH(-0.6, 0.6, -0.75, 0.05),
  chin: zoneFromH(-0.35, 0.35, 0.25, 0.75),
  belly: zoneFromH(-0.6, 1.0, 0.9, 2.0), // belly ลากยังไม่เปิด (B5) ใช้แค่หาจุดหัวใจของชิป
};

/** โซนที่ลากลูบได้ใน story นี้ (belly เป็นของ B5) */
const DRAG_ZONES = ["head", "chin"] as const;

export function zoneAt(xPct: number, yPct: number): HitZone | null {
  for (const zone of DRAG_ZONES) {
    const r = ZONE_RECTS[zone];
    if (xPct >= r.left && xPct <= r.right && yPct >= r.top && yPct <= r.bottom) return zone;
  }
  return null;
}

export function zoneCenter(zone: HitZone): { x: number; y: number } {
  const r = ZONE_RECTS[zone];
  return { x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 };
}

/**
 * นับระยะลากเป็น stroke: 40 px ในโซนเดียว = 1 stroke; เปลี่ยนโซนหรือออกนอกโซนแล้วเริ่มนับใหม่
 * ระยะช่องว่างระหว่างโซนจึงไม่นับ (spec §3.1)
 */
export function createStrokeTracker(pxPerStroke: number = CONSTANTS.strokeTravelPx) {
  let zone: HitZone | null = null;
  let last: { x: number; y: number } | null = null;
  let travelled = 0;

  return {
    start(z: HitZone | null, x: number, y: number): void {
      zone = z;
      last = { x, y };
      travelled = 0;
    },
    /** คืนจำนวน stroke ที่เพิ่งครบจากการขยับครั้งนี้ */
    move(z: HitZone | null, x: number, y: number): number {
      if (!last) return 0;
      const dist = Math.hypot(x - last.x, y - last.y);
      last = { x, y };
      if (z !== zone || z === null) {
        zone = z;
        travelled = 0;
        return 0;
      }
      travelled += dist;
      const strokes = Math.floor(travelled / pxPerStroke);
      travelled -= strokes * pxPerStroke;
      return strokes;
    },
    end(): void {
      last = null;
      zone = null;
      travelled = 0;
    },
  };
}
