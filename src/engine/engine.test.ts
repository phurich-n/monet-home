import { describe, expect, it } from "vitest";
import { CONSTANTS as C } from "./constants";
import {
  createState,
  minutesUntilTreat,
  reduce,
  toSaved,
  treatsLeft,
} from "./engine";
import { FIRST_VISIT } from "./saved";
import type { EngineEvent, MonetState, Rng, SavedData } from "./types";

// mulberry32: rng แบบ seed ได้ ผลซ้ำทุกครั้ง
function seeded(seed: number): Rng {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const T0 = 1_000_000;
const MID: Rng = () => 0.5;
const TOL3: Rng = () => 0; // tolerance 3
const TOL5: Rng = () => 0.999; // tolerance 5

const make = (rng: Rng = MID, saved: Partial<SavedData> = {}, now = T0) =>
  createState({ saved: { ...FIRST_VISIT, ...saved }, now, rng });

// ส่ง event ที่เวลา T0 + ms
const send = (s: MonetState, e: EngineEvent, ms: number, rng: Rng = MID) =>
  reduce(s, e, T0 + ms, rng);
const stroke = (zone: "head" | "chin" | "belly"): EngineEvent => ({ type: "stroke", zone });
const tick: EngineEvent = { type: "tick" };
const treat: EngineEvent = { type: "treat" };
const pompom: EngineEvent = { type: "toy", toy: "pompom" };
const wand: EngineEvent = { type: "toy", toy: "wand" };

describe("createState", () => {
  it("starts idle with the first-visit affection", () => {
    const s = make();
    expect(s.mood).toBe("idle");
    expect(s.affection).toBe(20);
    expect(s.line).toBeNull();
  });

  it("picks belly tolerance 3..5 from rng, edges included", () => {
    expect(make(TOL3).bellyTolerance).toBe(3);
    expect(make(TOL5).bellyTolerance).toBe(5);
    const seen = new Set<number>();
    for (let seed = 1; seed < 60; seed++) seen.add(make(seeded(seed)).bellyTolerance);
    expect([...seen].sort()).toEqual([3, 4, 5]);
  });

  it("greets a returning visitor only when more than 1 h has passed", () => {
    const greet = make(MID, { lastVisit: T0 - C.returningAfterMs - 1 });
    expect(greet.mood).toBe("curious");
    expect(greet.line?.key).toBe("welcome.back");
    expect(send(greet, tick, C.curiousWakeMs).mood).toBe("idle");

    expect(make(MID, { lastVisit: T0 - C.returningAfterMs }).mood).toBe("idle");
    expect(make(MID, { lastVisit: null }).mood).toBe("idle");
  });
});

describe("petting head and chin", () => {
  it("gives +1 affection per stroke but stays idle until 3 strokes within 2 s", () => {
    let s = make();
    s = send(s, stroke("head"), 0);
    s = send(s, stroke("chin"), 1000);
    expect(s.mood).toBe("idle");
    expect(s.affection).toBe(22);
    s = send(s, stroke("head"), 2000); // ขอบ 2000 ms พอดียังนับ
    expect(s.mood).toBe("happy");
    expect(s.affection).toBe(23);
    expect(s.line?.key).toBe("happy.pet");
  });

  it("does not turn happy when the 3 strokes spread over more than 2 s", () => {
    let s = make();
    s = send(s, stroke("head"), 0);
    s = send(s, stroke("head"), 1500);
    s = send(s, stroke("head"), 2001);
    expect(s.mood).toBe("idle");
  });

  it("keeps happy while stroking and returns to idle 3 s after the last stroke", () => {
    let s = make();
    for (const ms of [0, 500, 1000]) s = send(s, stroke("head"), ms);
    s = send(s, stroke("chin"), 3500); // ต่ออายุ happy
    expect(send(s, tick, 6499).mood).toBe("happy");
    expect(send(s, tick, 6500).mood).toBe("idle");
  });

  it("throttles stroke lines to one per 1.5 s", () => {
    let s = make();
    for (const ms of [0, 100, 200]) s = send(s, stroke("head"), ms);
    const first = s.line;
    expect(first?.id).toBe(1);
    s = send(s, stroke("head"), 1000);
    expect(s.line?.id).toBe(1);
    s = send(s, stroke("head"), 1700);
    expect(s.line?.id).toBe(2);
  });
});

describe("belly trap", () => {
  const bellyStrokes = (s: MonetState, n: number, gap = 500) => {
    for (let i = 0; i < n; i++) s = send(s, stroke("belly"), i * gap);
    return s;
  };

  it("tolerance 3: three strokes are fine, the fourth makes her annoyed", () => {
    const s3 = bellyStrokes(make(TOL3), 3);
    expect(s3.mood).toBe("happy");
    expect(s3.line?.key).toBe("happy.belly");
    expect(s3.affection).toBe(23);
    const s4 = send(s3, stroke("belly"), 1500);
    expect(s4.mood).toBe("annoyed");
    expect(s4.line?.key).toBe("annoyed");
    expect(s4.affection).toBe(18); // 23 - 5 และ stroke ที่ทำให้งอนไม่ได้ +1
  });

  it("tolerance 5: five strokes are fine, the sixth makes her annoyed", () => {
    const s5 = bellyStrokes(make(TOL5), 5);
    expect(s5.mood).toBe("happy");
    expect(send(s5, stroke("belly"), 2500).mood).toBe("annoyed");
  });

  it("resets the belly counter after 6 s without a belly stroke (boundary)", () => {
    let s = bellyStrokes(make(TOL3), 3, 1000); // ครั้งสุดท้ายที่ 2000
    expect(send(s, stroke("belly"), 2000 + 5999).mood).toBe("annoyed");
    s = send(s, stroke("belly"), 2000 + 6000); // ครบ 6 s พอดี → นับใหม่
    expect(s.mood).toBe("happy");
    expect(s.bellyCount).toBe(1);
  });

  it("locks petting for 4 s, then goes idle; the counter starts over", () => {
    let s = bellyStrokes(make(TOL3), 4); // annoyed ที่ 1500
    const lockedAt = 1500;
    const locked = send(s, stroke("head"), lockedAt + 1000);
    expect(locked.mood).toBe("annoyed");
    expect(locked.line?.key).toBe("annoyed.locked");
    expect(locked.affection).toBe(s.affection);
    expect(send(s, tick, lockedAt + C.annoyedMs - 1).mood).toBe("annoyed");
    s = send(s, tick, lockedAt + C.annoyedMs);
    expect(s.mood).toBe("idle");
    expect(s.bellyCount).toBe(0);
  });

  it("never lets affection drop below 0", () => {
    let s = make(TOL3, { affection: 2 });
    s = bellyStrokes(s, 4);
    expect(s.affection).toBe(0);
  });
});

describe("treats", () => {
  it("runs eating 3 s → happy 3 s → idle and adds +3", () => {
    const s = send(make(), treat, 0);
    expect(s.mood).toBe("eating");
    expect(s.affection).toBe(23);
    expect(send(s, tick, 2999).mood).toBe("eating");
    expect(send(s, tick, 3000).mood).toBe("happy");
    expect(send(s, tick, 5999).mood).toBe("happy");
    expect(send(s, tick, 6000).mood).toBe("idle");
  });

  it("allows 3 treats per 10 min and refuses the 4th with the full line", () => {
    let s = make();
    for (const ms of [0, 10_000, 20_000]) s = send(s, treat, ms);
    expect(treatsLeft(s, T0 + 20_000)).toBe(0);
    s = send(s, tick, 30_000);
    const refused = send(s, treat, 40_000);
    expect(refused.line?.key).toBe("feed.empty");
    expect(refused.mood).toBe("idle");
    expect(refused.affection).toBe(s.affection);
  });

  it("cooldown boundary: free again exactly 10 min after the oldest treat", () => {
    let s = make();
    for (const ms of [0, 10_000, 20_000]) s = send(s, treat, ms);
    s = send(s, tick, 30_000);
    expect(minutesUntilTreat(s, T0 + 540_000)).toBe(1);
    expect(minutesUntilTreat(s, T0 + 30_000)).toBe(10);
    expect(treatsLeft(s, T0 + C.treatWindowMs - 1)).toBe(0);
    expect(send(s, treat, C.treatWindowMs - 1).line?.key).toBe("feed.empty");
    expect(treatsLeft(s, T0 + C.treatWindowMs)).toBe(1);
    expect(send(s, treat, C.treatWindowMs).mood).toBe("eating");
  });

  it("ignores a treat while eating or playing, without using up the quota", () => {
    let s = send(make(), treat, 0);
    s = send(s, treat, 1000);
    expect(s.treatTimestamps).toHaveLength(1);
    const p = send(make(), wand, 0);
    expect(send(p, treat, 500).mood).toBe("play-wand");
    expect(send(p, treat, 500).treatTimestamps).toHaveLength(0);
  });

  it("ends annoyance and wakes her from sleep straight into eating", () => {
    let s = make(TOL3);
    for (let i = 0; i < 4; i++) s = send(s, stroke("belly"), i * 500);
    expect(s.mood).toBe("annoyed");
    expect(send(s, treat, 2000).mood).toBe("eating");

    const sleepy = send(make(), tick, C.idleToYawnMs + C.yawnMs);
    expect(sleepy.mood).toBe("sleeping");
    expect(send(sleepy, treat, 60_000).mood).toBe("eating");
  });
});

describe("toys", () => {
  it("pompom: curious 1 s → play-pompom 3 s → idle, +2", () => {
    const s = send(make(), pompom, 0);
    expect(s.mood).toBe("curious");
    expect(s.line?.key).toBe("curious");
    expect(s.affection).toBe(22);
    expect(send(s, tick, 999).mood).toBe("curious");
    const playing = send(s, tick, 1000);
    expect(playing.mood).toBe("play-pompom");
    expect(playing.line?.key).toBe("play-pompom");
    expect(send(s, tick, 3999).mood).toBe("play-pompom");
    expect(send(s, tick, 4000).mood).toBe("idle");
  });

  it("wand: play-wand 3 s → idle, +2", () => {
    const s = send(make(), wand, 0);
    expect(s.mood).toBe("play-wand");
    expect(s.affection).toBe(22);
    expect(send(s, tick, 2999).mood).toBe("play-wand");
    expect(send(s, tick, 3000).mood).toBe("idle");
  });

  it("respects the 1.5 s cooldown per toy (boundary)", () => {
    const base = { ...make(), toyReadyAt: { pompom: T0 + 1500, wand: T0 + 1500 } };
    expect(send(base, wand, 1499).mood).toBe("idle");
    expect(send(base, wand, 1500).mood).toBe("play-wand");
    // cooldown แยกตามของเล่น
    expect(send(base, pompom, 1499).mood).toBe("idle");
  });

  it("arms the cooldown when a toy is used", () => {
    const s = send(make(), wand, 0);
    expect(s.toyReadyAt.wand).toBe(T0 + C.toyCooldownMs);
    expect(s.toyReadyAt.pompom).toBe(0);
  });

  it("works from happy and curious, not from annoyed or eating", () => {
    let happy = make();
    for (const ms of [0, 100, 200]) happy = send(happy, stroke("head"), ms);
    expect(send(happy, wand, 300).mood).toBe("play-wand");

    const curious = send(make(), pompom, 0);
    expect(send(curious, wand, 500).mood).toBe("play-wand"); // curious → play-wand

    let annoyed = make(TOL3);
    for (let i = 0; i < 4; i++) annoyed = send(annoyed, stroke("belly"), i * 500);
    expect(send(annoyed, wand, 2000).mood).toBe("annoyed");
    expect(send(send(make(), treat, 0), wand, 500).mood).toBe("eating");
  });
});

describe("priority between moods", () => {
  it("strokes are ignored in every mood except idle/happy/annoyed(lock)/sleeping", () => {
    const eating = send(make(), treat, 0);
    const playing = send(make(), wand, 0);
    const curious = send(make(), pompom, 0);
    const yawn = send(make(), tick, C.idleToYawnMs);
    expect(yawn.mood).toBe("yawn");
    for (const s of [eating, playing, curious, yawn]) {
      const after = send(s, stroke("head"), 1);
      expect(after.mood).toBe(s.mood);
      expect(after.affection).toBe(s.affection);
    }
  });

  it("a stroke that would make her happy cannot interrupt eating or play", () => {
    let s = send(make(), treat, 0);
    for (const ms of [100, 200, 300]) s = send(s, stroke("head"), ms);
    expect(s.mood).toBe("eating");
  });

  it("ignores a toy while another toy is playing", () => {
    const s = send(make(), wand, 0);
    expect(send(s, pompom, 2000).mood).toBe("play-wand");
  });
});

describe("sleeping and waking", () => {
  const sleeping = () => send(make(), tick, C.idleToYawnMs + C.yawnMs);

  it.each([
    ["stroke", stroke("belly")],
    ["toy", wand],
    ["activity", { type: "activity" } as EngineEvent],
  ])("wakes via curious on %s without giving affection", (_name, event) => {
    const s = sleeping();
    const woke = send(s, event, 100_000);
    expect(woke.mood).toBe("curious");
    expect(woke.line?.key).toBe("woken");
    expect(woke.affection).toBe(send(s, tick, 100_000).affection); // ลดตาม decay เท่านั้น
    expect(send(woke, tick, 100_000 + 1499).mood).toBe("curious");
    expect(send(woke, tick, 100_000 + 1500).mood).toBe("idle");
  });
});

describe("idle → yawn → sleeping", () => {
  it("yawns after 45 s and sleeps 2 s later (boundaries)", () => {
    const s = make();
    expect(send(s, tick, 44_999).mood).toBe("idle");
    const yawn = send(s, tick, 45_000);
    expect(yawn.mood).toBe("yawn");
    expect(yawn.line?.key).toBe("yawn");
    expect(send(s, tick, 46_999).mood).toBe("yawn");
    const sleeping = send(s, tick, 47_000);
    expect(sleeping.mood).toBe("sleeping");
    expect(sleeping.line?.key).toBe("sleeping");
  });

  it("restarts the 45 s when the visitor does anything", () => {
    let s = make();
    s = send(s, { type: "activity" }, 40_000);
    expect(send(s, tick, 84_999).mood).toBe("idle");
    expect(send(s, tick, 85_000).mood).toBe("yawn");
  });

  it("a long gap between ticks still walks the whole chain", () => {
    const s = send(make(), treat, 0);
    expect(send(s, tick, 3000 + 3000 + 45_000 + 2000).mood).toBe("sleeping");
  });
});

describe("hidden tab", () => {
  it("pauses the idle timer and resumes with the time that was left", () => {
    let s = make();
    s = send(s, { type: "visibility", hidden: true }, 10_000);
    s = send(s, tick, 500_000);
    expect(s.mood).toBe("idle");
    s = send(s, { type: "visibility", hidden: false }, 600_000);
    expect(send(s, tick, 600_000 + 34_999).mood).toBe("idle");
    expect(send(s, tick, 600_000 + 35_000).mood).toBe("yawn");
  });

  it("restarts a full idle timer when she became idle while hidden", () => {
    let s = send(make(), treat, 0);
    s = send(s, { type: "visibility", hidden: true }, 1000);
    s = send(s, tick, 100_000); // eating → happy → idle ขณะซ่อน
    expect(s.mood).toBe("idle");
    s = send(s, { type: "visibility", hidden: false }, 200_000);
    expect(send(s, tick, 200_000 + 44_999).mood).toBe("idle");
    expect(send(s, tick, 200_000 + 45_000).mood).toBe("yawn");
  });

  it("pauses decay too and keeps the partial minute", () => {
    let s = make();
    s = send(s, { type: "visibility", hidden: true }, 30_000);
    s = send(s, { type: "visibility", hidden: false }, 3_630_000);
    expect(s.affection).toBe(20);
    expect(send(s, tick, 3_630_000 + 29_999).affection).toBe(20);
    expect(send(s, tick, 3_630_000 + 30_000).affection).toBe(19);
  });
});

describe("affection decay", () => {
  it("loses 1 per 60 s of no input (boundary)", () => {
    const s = make();
    expect(send(s, tick, 59_999).affection).toBe(20);
    expect(send(s, tick, 60_000).affection).toBe(19);
    expect(send(s, tick, 180_000).affection).toBe(17);
  });

  it("restarts the minute on input", () => {
    const s = send(make(), { type: "activity" }, 50_000);
    expect(send(s, tick, 109_999).affection).toBe(20);
    expect(send(s, tick, 110_000).affection).toBe(19);
  });

  it("stops at 0", () => {
    const s = make(MID, { affection: 2 });
    expect(send(s, tick, 100 * 60_000).affection).toBe(0);
  });
});

describe("peak moment", () => {
  it("fires once when affection first reaches 100", () => {
    const s = send(make(MID, { affection: 99 }), stroke("head"), 0);
    expect(s.mood).toBe("sleeping");
    expect(s.line?.key).toBe("peak");
    expect(s.affection).toBe(100);
    expect(s.peakSeen).toBe(true);
  });

  it("is a plain cap afterwards: no second peak, no overflow", () => {
    let s = make(MID, { affection: 100, peakSeen: true });
    s = send(s, treat, 0);
    expect(s.mood).toBe("eating");
    expect(s.affection).toBe(100);

    // ตกจาก 100 แล้วกลับขึ้นไป 100 ก็ไม่ซ้ำ
    let t = make(MID, { affection: 99, peakSeen: true });
    for (const ms of [0, 100, 200]) t = send(t, stroke("head"), ms);
    expect(t.mood).toBe("happy");
    expect(t.peakSeen).toBe(true);
  });

  it("beats the mood of the action that caused it (treat at 99)", () => {
    const s = send(make(MID, { affection: 99 }), treat, 0);
    expect(s.mood).toBe("sleeping");
    expect(s.line?.key).toBe("peak");
  });
});

describe("persistence glue", () => {
  it("lastVisit follows input and page hide; toSaved keeps the shape", () => {
    let s = send(make(), stroke("head"), 5000);
    expect(s.lastVisit).toBe(T0 + 5000);
    s = send(s, { type: "visibility", hidden: true }, 9000);
    expect(toSaved(s).lastVisit).toBe(T0 + 9000);
  });

  it("stores lang and muted", () => {
    let s = send(make(), { type: "setLang", lang: "en" }, 0);
    s = send(s, { type: "setMuted", muted: false }, 0);
    expect(toSaved(s)).toMatchObject({ lang: "en", muted: false });
  });

  it("is deterministic for the same seed and events", () => {
    const run = () => {
      const rng = seeded(7);
      let s = make(rng);
      for (const [e, ms] of [[stroke("belly"), 0], [treat, 100], [pompom, 4000]] as const) {
        s = reduce(s, e, T0 + ms, rng);
      }
      return s;
    };
    expect(run()).toEqual(run());
  });
});

describe("idle line", () => {
  it("is not said on first load", () => {
    expect(make().line).toBeNull();
  });

  it("is said each time she returns to idle from another mood", () => {
    const s = send(make(), treat, 0);
    expect(send(s, tick, 3000).line?.key).toBe("eating"); // eating → happy ไม่พูด idle
    const back = send(s, tick, 6000);
    expect(back.mood).toBe("idle");
    expect(back.line?.key).toBe("idle");
  });

  it("keeps the woken line when curious ends in idle", () => {
    const woke = send(send(make(), tick, C.idleToYawnMs + C.yawnMs), { type: "activity" }, 100_000);
    const idle = send(woke, tick, 100_000 + 1500);
    expect(idle.mood).toBe("idle");
    expect(idle.line?.key).toBe("woken");
  });

  it("is not repeated when input only restarts the idle timer", () => {
    const s = send(make(), { type: "activity" }, 1000);
    expect(s.line).toBeNull();
  });
});
