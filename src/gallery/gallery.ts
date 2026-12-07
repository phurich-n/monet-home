/** รูปในแกลเลอรี เรียงตาม spec §6 (ตารางจับคู่ alt); ขนาดจริงจาก DESIGN.md §6 ไว้กัน layout shift */
export const GALLERY_PHOTOS = [
  { id: "shelf-sitting", width: 1200, height: 1600 },
  { id: "shelf-grooming", width: 1258, height: 1600 },
  { id: "sofa-yawn", width: 1440, height: 1080 },
  { id: "sofa-licking-nose", width: 1281, height: 1600 },
  { id: "cushion-curious", width: 1280, height: 1600 },
  { id: "floor-pompom", width: 1227, height: 1600 },
  { id: "bed-wand-play", width: 1440, height: 1440 },
  { id: "bed-sleeping", width: 1440, height: 1440 },
  { id: "table-sitting", width: 1258, height: 1600 },
  { id: "floor-bandana", width: 1201, height: 1600 },
  { id: "floor-carrier", width: 1600, height: 1600 },
] as const;

export type PhotoId = (typeof GALLERY_PHOTOS)[number]["id"];

export const photoSrc = (id: PhotoId): string => `/photos/monet-${id}.webp`;

/** ภาพย่อที่ scripts/make-photo-thumbs.sh สร้าง (ต้นฉบับเก็บไว้ให้ lightbox) */
export const THUMB_WIDTHS = [480, 800] as const;
export const thumbSrcSet = (id: PhotoId): string => THUMB_WIDTHS.map((w) => `/photos/monet-${id}-${w}.webp ${w}w`).join(", ");

/** ความกว้างที่ภาพย่อแสดงจริง: 3 คอลัมน์ (~15rem) ตั้งแต่ 48rem ขึ้นไป ต่ำกว่านั้น 2 คอลัมน์ ~45vw */
export const THUMB_SIZES = "(min-width: 48rem) 15rem, 45vw";

/** ระยะปัดแนวนอนขั้นต่ำ (px) ที่นับว่าเป็นการเลื่อนรูป ไม่ใช่การแตะเลื่อนมือ */
export const SWIPE_MIN_PX = 48;

/** ขยับดัชนีไม่เกินปลายทาง (ปลายทางไม่วนกลับ ตาม aria-disabled ของลูกศร) */
export function stepIndex(index: number, delta: -1 | 1, total: number): number {
  return Math.min(total - 1, Math.max(0, index + delta));
}

/** ปัดซ้าย (dx < 0) = รูปถัดไป; ต้องเป็นแนวนอนเด่นชัด ไม่งั้นเป็นการเลื่อนหน้า */
export function swipeDirection(dx: number, dy: number): -1 | 1 | 0 {
  if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return 0;
  return dx < 0 ? 1 : -1;
}
