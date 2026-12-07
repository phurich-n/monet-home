import { describe, expect, it } from "vitest";
import { MOODS } from "../engine/types";
import { MOOD_IMAGES } from "./moodImage";

// ใช้ glob ของ Vite แทน node:fs จะได้ไม่ต้องเพิ่ม @types/node
const files = Object.keys(import.meta.glob("/public/moods/*.webp"));

describe("MOOD_IMAGES", () => {
  it.each(MOODS)("%s points at an existing public/moods/<id>.webp", (mood) => {
    expect(MOOD_IMAGES[mood].src).toBe(`/moods/${mood}.webp`);
    expect(files).toContain(`/public${MOOD_IMAGES[mood].src}`);
  });

  it("idle has an 800 px variant for the LCP srcset", () => {
    expect(MOOD_IMAGES.idle.srcSet).toContain("/moods/idle-800.webp 800w");
    expect(files).toContain("/public/moods/idle-800.webp");
  });

  it("only play-pompom is a photo card, placed per DESIGN.md §4", () => {
    expect(MOOD_IMAGES["play-pompom"].card).toEqual({ left: "7%", top: "1.9%", width: "86%" });
    for (const mood of MOODS.filter((m) => m !== "play-pompom")) {
      expect(MOOD_IMAGES[mood].card, mood).toBeNull();
    }
  });
});
