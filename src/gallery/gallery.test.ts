import { describe, expect, it } from "vitest";
import { GALLERY_PHOTOS, THUMB_WIDTHS, photoSrc, stepIndex, swipeDirection } from "./gallery";

describe("gallery", () => {
  it("has the 11 photos of DESIGN.md", () => {
    expect(GALLERY_PHOTOS).toHaveLength(11);
  });

  it("stepIndex clamps at both ends", () => {
    expect(stepIndex(0, -1, 11)).toBe(0);
    expect(stepIndex(10, 1, 11)).toBe(10);
    expect(stepIndex(3, 1, 11)).toBe(4);
  });

  it("swipeDirection: left swipe = next, short or vertical = none", () => {
    expect(swipeDirection(-80, 5)).toBe(1);
    expect(swipeDirection(80, 5)).toBe(-1);
    expect(swipeDirection(-20, 0)).toBe(0);
    expect(swipeDirection(-80, 70)).toBe(0);
  });
});

// import.meta.glob ของ Vite แทน node:fs (โปรเจกต์ไม่มี @types/node)
const photoFiles = Object.keys(import.meta.glob("../../public/photos/*.webp"));

describe("gallery boundaries", () => {
  it("swipeDirection: exactly 48 px counts, 47 does not", () => {
    expect(swipeDirection(-48, 0)).toBe(1);
    expect(swipeDirection(-47, 0)).toBe(0);
  });

  it("swipeDirection: dx must be at least 1.5x dy", () => {
    expect(swipeDirection(-90, 60)).toBe(1);
    expect(swipeDirection(-89, 60)).toBe(0);
  });

  it("every gallery id has a file in public/photos", () => {
    for (const { id } of GALLERY_PHOTOS) {
      expect(photoFiles.some((f) => f.endsWith(photoSrc(id))), id).toBe(true);
      for (const w of THUMB_WIDTHS) expect(photoFiles.some((f) => f.endsWith(`monet-${id}-${w}.webp`)), `${id} ${w}`).toBe(true);
    }
  });
});
