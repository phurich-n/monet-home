/**
 * นับการแกว่ง (wiggle) จากการลากไม้ล่อ: เปลี่ยนทิศแนวนอน `changesPerWiggle` ครั้ง = 1 wiggle (spec §3.3)
 * ทิศใหม่นับก็ต่อเมื่อถอยจากจุดสุดทางเดิมอย่างน้อย `minTravelPx` ไม่งั้นมือสั่นนิดเดียวจะนับเป็นเปลี่ยนทิศ
 * shortcut: นับเฉพาะแกน x, ถ้าพบว่าคนแกว่งขึ้นลงบนมือถือบ่อยให้นับแกนที่ขยับมากกว่า
 */
export interface WiggleTracker {
  /** ป้อนตำแหน่ง x ล่าสุด คืนจำนวน wiggle ที่เพิ่งครบ (0 หรือ 1) */
  move(x: number): number;
  reset(): void;
}

export function createWiggleTracker(minTravelPx: number, changesPerWiggle: number): WiggleTracker {
  let extreme: number | null = null; // จุดสุดของทิศปัจจุบัน
  let dir: -1 | 0 | 1 = 0;
  let changes = 0;

  return {
    move(x) {
      if (extreme === null) {
        extreme = x;
        return 0;
      }
      if (dir === 0) {
        if (Math.abs(x - extreme) >= minTravelPx) {
          dir = x > extreme ? 1 : -1;
          extreme = x;
        }
        return 0;
      }
      if ((x - extreme) * dir > 0) {
        extreme = x;
        return 0;
      }
      if (Math.abs(x - extreme) < minTravelPx) return 0;
      dir = dir === 1 ? -1 : 1;
      extreme = x;
      if (++changes < changesPerWiggle) return 0;
      changes = 0;
      return 1;
    },
    reset() {
      extreme = null;
      dir = 0;
      changes = 0;
    },
  };
}
