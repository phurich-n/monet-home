// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Line } from "../engine/types";
import { usePurr } from "./usePurr";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const line = (id: number, key: Line["key"]): Line => ({ id, key, roll: 0 });

describe("usePurr", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("plays only for a new pet line when unmuted, and survives a missing file", () => {
    const play = vi.fn(() => Promise.reject(new Error("no file")));
    vi.stubGlobal("Audio", vi.fn(function () { return { play, currentTime: 0 }; }));
    const root = createRoot(document.createElement("div"));
    const Probe = ({ l, m }: { l: Line | null; m: boolean }) => (usePurr(l, m), null);
    const show = (l: Line | null, m: boolean) => act(() => root.render(createElement(Probe, { l, m })));

    show(line(1, "idle"), true);
    show(line(2, "happy.pet"), true);
    expect(play).not.toHaveBeenCalled(); // เสียงปิดอยู่
    show(line(3, "happy.pet"), false);
    expect(play).toHaveBeenCalledTimes(1);
    show(line(4, "annoyed"), false);
    expect(play).toHaveBeenCalledTimes(1);
    act(() => root.unmount());
  });
});
