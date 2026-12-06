export const MOODS = [
  "idle",
  "happy",
  "annoyed",
  "eating",
  "curious",
  "play-pompom",
  "play-wand",
  "yawn",
  "sleeping",
] as const;
export type Mood = (typeof MOODS)[number];

export type HitZone = "head" | "chin" | "belly";
export type Toy = "pompom" | "wand";
export type Locale = "th" | "en";

/** คีย์ของ line ตาม spec §5 (ชื่อ i18n key จริงให้ dictionary ผูกเอง) */
export type LineKey =
  | "idle"
  | "happy.pet"
  | "happy.belly"
  | "annoyed"
  | "annoyed.locked"
  | "eating"
  | "feed.empty"
  | "curious"
  | "play-pompom"
  | "play-wand"
  | "yawn"
  | "sleeping"
  | "woken"
  | "peak"
  | "welcome.back";

/** `id` เพิ่มทุกครั้งที่พูดใหม่ ให้ UI รู้ว่าเป็น line ใหม่ (aria-live) ส่วน `roll` ใช้เลือกประโยคในกลุ่ม */
export interface Line {
  readonly key: LineKey;
  readonly roll: number;
  readonly id: number;
}

/** rng คืนค่า [0, 1) เหมือน Math.random แต่ส่งเข้ามาเพื่อให้ทดสอบได้ */
export type Rng = () => number;

export type EngineEvent =
  | { readonly type: "stroke"; readonly zone: HitZone }
  | { readonly type: "treat" }
  /** toy "wand" = หนึ่ง wiggle (UI นับการเปลี่ยนทิศเอง) */
  | { readonly type: "toy"; readonly toy: Toy }
  /** input อื่นที่ไม่ใช่ action ข้างบน (เช่นแตะ stage พลาด hit zone) */
  | { readonly type: "activity" }
  | { readonly type: "tick" }
  | { readonly type: "visibility"; readonly hidden: boolean }
  | { readonly type: "setLang"; readonly lang: Locale }
  | { readonly type: "setMuted"; readonly muted: boolean };

/** timer เดียวเท่านั้นต่อ mood (spec §4) หมดเวลาแล้วไปที่ `then` */
export interface MoodTimer {
  readonly at: number;
  readonly then: Mood;
}

/** ช่วงที่แท็บถูกซ่อน: เก็บเวลาที่เหลือของ idle timer และเศษของ decay ไว้ต่อหลังกลับมา */
export interface HiddenPause {
  readonly idleRemainingMs: number | null;
  readonly decayCarryMs: number;
}

export interface MonetState {
  readonly mood: Mood;
  readonly timer: MoodTimer | null;
  readonly affection: number;
  readonly peakSeen: boolean;
  readonly bellyTolerance: number;
  readonly bellyCount: number;
  readonly lastBellyAt: number | null;
  readonly recentStrokes: readonly number[];
  readonly treatTimestamps: readonly number[];
  readonly toyReadyAt: Readonly<Record<Toy, number>>;
  readonly decayAnchor: number;
  readonly hidden: HiddenPause | null;
  readonly line: Line | null;
  readonly lastStrokeLineAt: number | null;
  readonly muted: boolean;
  readonly lang: Locale;
  readonly lastVisit: number;
}

/** รูปที่เก็บใน `monet:v1` (spec §7) */
export interface SavedData {
  readonly affection: number;
  readonly treatTimestamps: readonly number[];
  readonly muted: boolean;
  readonly peakSeen: boolean;
  /** null = ยังไม่เคยมา (ไม่ใช่ returning visitor) */
  readonly lastVisit: number | null;
  readonly lang: Locale;
}
