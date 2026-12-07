// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import type { Line, Locale } from "../engine/types";
import { SpeechBubble } from "./SpeechBubble";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function mount() {
  const container = document.createElement("div");
  const root = createRoot(container);
  const render = (line: Line | null, lang: Locale) =>
    act(() => root.render(createElement(SpeechBubble, { line, lang })));
  const node = () => container.querySelector("[aria-live=polite]");
  const live = () => container.querySelector("[aria-live=polite]")?.textContent;
  const visible = () => container.querySelector("p[class*=animate-bubble-in]")?.textContent;
  return { render, live, visible, node };
}

describe("SpeechBubble", () => {
  it("shows stage.hint at start without announcing it", () => {
    const m = mount();
    m.render(null, "th");
    expect(m.visible()).toBe("ลูบหัว เกาคาง ให้ขนม หรือโยนของเล่นก็ได้นะ");
    expect(m.live()).toBe("");
  });

  it("announces a new line once and empties the live region on language switch", () => {
    const m = mount();
    const line: Line = { key: "woken", roll: 0, id: 1 };
    m.render(null, "en");
    m.render(line, "en");
    expect(m.live()).toBe("Who woke me up? Rude.");

    m.render(line, "th");
    expect(m.visible()).toBe("ใครปลุกชั้น");
    expect(m.live()).toBe("");

    m.render({ ...line, id: 2 }, "th");
    expect(m.live()).toBe("ใครปลุกชั้น");
  });

  it("does not re-announce when switching th -> en -> th", () => {
    const m = mount();
    const line: Line = { key: "woken", roll: 0, id: 1 };
    m.render(line, "th");
    expect(m.live()).toBe("ใครปลุกชั้น");
    m.render(line, "en");
    m.render(line, "th");
    expect(m.live()).toBe("");
  });

  it("announces an identical consecutive line in a fresh live node", () => {
    const m = mount();
    m.render({ key: "woken", roll: 0, id: 1 }, "en");
    const first = m.node();
    m.render({ key: "woken", roll: 0, id: 2 }, "en");
    expect(m.node()).not.toBe(first);
    expect(m.live()).toBe("Who woke me up? Rude.");
  });
});
