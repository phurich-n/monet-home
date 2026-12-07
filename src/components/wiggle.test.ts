import { describe, expect, it } from "vitest";
import { createWiggleTracker } from "./wiggle";

const run = (xs: number[], min = 10, n = 3) => {
  const t = createWiggleTracker(min, n);
  return xs.reduce((sum, x) => sum + t.move(x), 0);
};

describe("wiggle tracker", () => {
  it("counts 1 wiggle after 3 direction changes", () => {
    // ขวา → ซ้าย (1) → ขวา (2) → ซ้าย (3)
    expect(run([0, 50, 0, 50, 0])).toBe(1);
  });
  it("2 direction changes are not enough", () => {
    expect(run([0, 50, 0, 50])).toBe(0);
  });
  it("a one-way drag never counts", () => {
    expect(run([0, 20, 40, 60, 80, 100])).toBe(0);
  });
  it("ignores jitter smaller than the min travel", () => {
    expect(run([0, 50, 45, 50, 44, 50, 46, 50])).toBe(0);
  });
  it("counts the next wiggle after another 3 changes", () => {
    expect(run([0, 50, 0, 50, 0, 50, 0, 50, 0])).toBe(2);
  });
  it("reset forgets progress", () => {
    const t = createWiggleTracker(10, 3);
    [0, 50, 0, 50].forEach((x) => t.move(x));
    t.reset();
    expect([0, 50, 0].reduce((s, x) => s + t.move(x), 0)).toBe(0);
  });
});
