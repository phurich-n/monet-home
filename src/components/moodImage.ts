import type { Mood } from "../engine/types";

/** ตำแหน่ง photo card บนเวที เป็น % ของเวที (DESIGN.md §4) */
export interface CardPlacement {
  readonly left: string;
  readonly top: string;
  readonly width: string;
}

export interface MoodImage {
  readonly src: string;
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

export const MOOD_IMAGES: Readonly<Record<Mood, MoodImage>> = {
  idle: canvas("idle"),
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
