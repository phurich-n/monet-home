import { describe, expect, it } from "vitest";
import { GALLERY_PHOTOS, stepIndex, swipeDirection } from "./gallery";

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
