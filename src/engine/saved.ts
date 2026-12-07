import { CONSTANTS } from "./constants";
import type { Locale, SavedData } from "./types";

export const STORAGE_KEY = "monet:v1";

export const FIRST_VISIT: SavedData = {
  affection: CONSTANTS.startAffection,
  treatTimestamps: [],
  muted: true, // เสียงปิดไว้ก่อนเสมอ (spec §6)
  peakSeen: false,
  lastVisit: null,
  lang: "th",
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const isFiniteNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v);

const isLocale = (v: unknown): v is Locale => v === "th" || v === "en";

/**
 * แปลง string จาก localStorage เป็น SavedData ที่ปลอดภัย: JSON พังหรือรูปผิดทั้งก้อน → FIRST_VISIT,
 * ผิดแค่บางฟิลด์ → ใช้ค่าเริ่มต้นเฉพาะฟิลด์นั้น เพื่อไม่ให้ visitor เสียความคืบหน้าทั้งหมดเพราะฟิลด์เดียว
 */
export function parseSaved(raw: string | null, now: number): SavedData {
  if (raw === null) return FIRST_VISIT;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return FIRST_VISIT;
  }
  if (!isRecord(data)) return FIRST_VISIT;

  const { affection, treatTimestamps, muted, peakSeen, lastVisit, lang } = data;
  return {
    // ปัดเป็นจำนวนเต็มก่อน clamp เพราะมิเตอร์และ aria-valuenow แสดงเฉพาะจำนวนเต็ม
    affection: isFiniteNumber(affection)
      ? Math.min(CONSTANTS.maxAffection, Math.max(0, Math.round(affection)))
      : FIRST_VISIT.affection,
    // timestamp จากอนาคตทิ้งไป ไม่งั้นนาฬิกาเพี้ยนจะล็อก treat นานเกิน 10 นาที
    treatTimestamps: Array.isArray(treatTimestamps)
      ? treatTimestamps.filter((t): t is number => isFiniteNumber(t) && t <= now)
      : [],
    muted: typeof muted === "boolean" ? muted : FIRST_VISIT.muted,
    peakSeen: typeof peakSeen === "boolean" ? peakSeen : false,
    lastVisit: isFiniteNumber(lastVisit) && lastVisit <= now ? lastVisit : null,
    lang: isLocale(lang) ? lang : "th",
  };
}

export const serializeSaved = (data: SavedData): string => JSON.stringify(data);
