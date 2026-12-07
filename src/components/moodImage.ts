import type { Mood } from "../engine/types";

/** ตำแหน่ง photo card บนเวที เป็น % ของเวที (DESIGN.md §4) */
export interface CardPlacement {
  readonly left: string;
  readonly top: string;
  readonly width: string;
}

export interface MoodImage {
  readonly src: string;
  /** ตัวเลือกความกว้างของภาพ (มีเฉพาะ idle ซึ่งเป็น LCP) */
  readonly srcSet?: string;
  readonly width: number;
  readonly height: number;
  /** null = cutout เต็มผืนผ้าใบเวที (inset-0) ที่ฝัง head anchor มาแล้ว */
  readonly card: CardPlacement | null;
}

// cutout ทั้งหมดเป็นผ้าใบ 1200×1500 (4:5) เท่าเวที ส่วน play-pompom เป็น photo card 848×1060
const canvas = (mood: Mood): MoodImage => ({
  src: `/moods/${mood}.webp`,
  width: 1200,
  height: 1500,
  card: null,
});

/** ความกว้างที่ภาพ idle แสดงจริง: คอลัมน์ max-w-lg (32rem) ลบ gutter ทั้งสองข้าง ใช้ร่วมกันทั้ง hero และเวทีเพื่อให้เบราว์เซอร์เลือกไฟล์เดียวกัน */
export const IDLE_SIZES = "(min-width: 32rem) 28rem, calc(100vw - 2rem)";
const IDLE_SRCSET = "/moods/idle-800.webp 800w, /moods/idle.webp 1200w";

export const MOOD_IMAGES: Readonly<Record<Mood, MoodImage>> = {
  // idle เป็น LCP: มือถือโหลดไฟล์ 800 px (78 KB) แทน 1200 px (134 KB) ให้ภาพแรกมาเร็วขึ้น
  idle: { ...canvas("idle"), srcSet: IDLE_SRCSET },
  happy: canvas("happy"),
  annoyed: canvas("annoyed"),
  eating: canvas("eating"),
  curious: canvas("curious"),
  "play-pompom": {
    src: "/moods/play-pompom.webp",
    width: 848,
    height: 1060,
    card: { left: "7%", top: "1.9%", width: "86%" },
  },
  "play-wand": canvas("play-wand"),
  yawn: canvas("yawn"),
  sleeping: canvas("sleeping"),
};
