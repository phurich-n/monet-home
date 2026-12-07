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
    const pause = vi.fn();
    const ctor = vi.fn(function () { return { play, pause, currentTime: 0 }; });
    vi.stubGlobal("Audio", ctor);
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
    show(line(5, "happy.belly"), false);
    expect(play).toHaveBeenCalledTimes(2);
    expect(ctor).toHaveBeenCalledTimes(1); // สร้าง Audio ครั้งเดียวแล้วใช้ซ้ำ
    expect(pause).not.toHaveBeenCalled();
    show(line(5, "happy.belly"), true); // ปิดเสียงระหว่างเล่น → หยุด
    expect(pause).toHaveBeenCalledTimes(1);
    show(line(5, "happy.belly"), false);
    act(() => root.unmount());
    expect(pause).toHaveBeenCalledTimes(2); // unmount หยุดด้วย
  });
});
