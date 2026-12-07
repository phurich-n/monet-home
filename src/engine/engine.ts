import { CONSTANTS as C } from "./constants";
import type {
  EngineEvent,
  HitZone,
  LineKey,
  Mood,
  MonetState,
  Rng,
  SavedData,
  Toy,
} from "./types";

// ค่าเริ่มต้นของแต่ละ mood: อยู่นานเท่าไร แล้วไปไหน และพูด line อะไรตอนเข้า
// curious เข้าได้ 3 แบบ (ปลุก / โยน pompom / ทักทาย) จึงให้ผู้เรียก override ms/then/line
const AFTER: Record<
  Mood,
  { ms: number | null; then: Mood | null; line: LineKey | null }
> = {
  idle: { ms: C.idleToYawnMs, then: "yawn", line: null },
  happy: { ms: C.happyMs, then: "idle", line: null },
  annoyed: { ms: C.annoyedMs, then: "idle", line: "annoyed" },
  eating: { ms: C.eatingMs, then: "happy", line: "eating" },
  curious: { ms: C.curiousWakeMs, then: "idle", line: null },
  "play-pompom": { ms: C.playMs, then: "idle", line: "play-pompom" },
  "play-wand": { ms: C.playMs, then: "idle", line: "play-wand" },
  yawn: { ms: C.yawnMs, then: "sleeping", line: "yawn" },
  sleeping: { ms: null, then: null, line: "sleeping" },
};

interface EnterOptions {
  readonly ms?: number;
  readonly then?: Mood;
  readonly line?: LineKey | null;
}

function assertNever(x: never): never {
  throw new Error(`unreachable: ${String(x)}`);
}

const clampAffection = (n: number) => Math.min(C.maxAffection, Math.max(0, n));

export interface CreateStateInput {
  readonly saved: SavedData;
  readonly now: number;
  readonly rng: Rng;
}

export function createState({ saved, now, rng }: CreateStateInput): MonetState {
  const base: MonetState = {
    mood: "idle",
    timer: null,
    affection: saved.affection,
    peakSeen: saved.peakSeen,
    // ซ่อนจาก visitor และสุ่มครั้งเดียวต่อ visit (spec §3.1)
    bellyTolerance:
      C.bellyToleranceMin +
      Math.floor(rng() * (C.bellyToleranceMax - C.bellyToleranceMin + 1)),
    bellyCount: 0,
    lastBellyAt: null,
    recentStrokes: [],
    treatTimestamps: saved.treatTimestamps,
    toyReadyAt: { pompom: 0, wand: 0 },
    decayAnchor: now,
    hidden: null,
    line: null,
    lastStrokeLineAt: null,
    muted: saved.muted,
    lang: saved.lang,
    // ตั้งเป็นเวลาเริ่ม visit; ค่าเก่าของ saved ถูกใช้ตัดสิน returning visitor ตรงนี้แล้วทิ้ง
    lastVisit: now,
  };
  const idle = enter(base, "idle", now, rng);
  const returning =
    saved.lastVisit !== null && now - saved.lastVisit > C.returningAfterMs;
  return returning
    ? enter(idle, "curious", now, rng, { line: "welcome.back" })
    : idle;
}

export function toSaved(s: MonetState): SavedData {
  return {
    affection: s.affection,
    treatTimestamps: s.treatTimestamps,
    muted: s.muted,
    peakSeen: s.peakSeen,
    lastVisit: s.lastVisit,
    lang: s.lang,
  };
}

/** จำนวน treat ที่ให้ได้ตอนนี้ (นับเฉพาะ timestamp ที่ยังไม่ครบ 10 นาที) */
export function treatsLeft(s: MonetState, now: number): number {
  return Math.max(0, C.treatLimit - activeTreats(s, now).length);
}

/** นาทีที่ต้องรอจนได้ treat ถัดไป (ปัดขึ้น) 0 = ให้ได้เลย */
export function minutesUntilTreat(s: MonetState, now: number): number {
  const active = activeTreats(s, now);
  if (active.length < C.treatLimit) return 0;
  const oldest = Math.min(...active);
  return Math.ceil((oldest + C.treatWindowMs - now) / 60_000);
}

function activeTreats(s: MonetState, now: number): readonly number[] {
  return s.treatTimestamps.filter((t) => now - t < C.treatWindowMs);
}

export function reduce(
  state: MonetState,
  event: EngineEvent,
  now: number,
  rng: Rng,
): MonetState {
  const s = advance(state, now, rng);
  switch (event.type) {
    case "tick":
      return s;
    case "setLang":
      return { ...s, lang: event.lang };
    case "setMuted":
      return { ...s, muted: event.muted };
    case "visibility":
      return setHidden(s, event.hidden, now);
    case "stroke":
      return stroke(noteInput(s, now, rng), event.zone, now, rng);
    case "treat":
      return treat(noteInput(s, now, rng), now, rng);
    case "toy":
      return toy(noteInput(s, now, rng), event.toy, now, rng);
    case "activity": {
      const next = noteInput(s, now, rng);
      return next.mood === "sleeping" ? wake(next, now, rng) : next;
    }
    default:
      return assertNever(event);
  }
}

// ---- เวลา: timer ของ mood และ decay -------------------------------------

function advance(state: MonetState, now: number, rng: Rng): MonetState {
  let s = state;
  // เข้า mood ถัดไปที่เวลาหมดจริง (ไม่ใช่ now) เพื่อให้ chain eating→happy→idle ได้เวลาถูกแม้ tick มาช้า
  for (let t = s.timer; t !== null && t.at <= now; t = s.timer) {
    s = enter(s, t.then, t.at, rng);
  }
  if (s.hidden === null) {
    const steps = Math.floor((now - s.decayAnchor) / C.decayIntervalMs);
    if (steps > 0) {
      s = {
        ...s,
        affection: clampAffection(s.affection - steps * C.decayAmount),
        decayAnchor: s.decayAnchor + steps * C.decayIntervalMs,
      };
    }
  }
  return s;
}

function enter(
  s: MonetState,
  mood: Mood,
  at: number,
  rng: Rng,
  opts: EnterOptions = {},
): MonetState {
  const d = AFTER[mood];
  const ms = opts.ms ?? d.ms;
  const then = opts.then ?? d.then;
  // กลับเข้า idle จาก mood อื่นพูด line idle (spec §4) แต่ไม่ใช่จาก curious: นั่นคือปลุก/ทักทาย
  // ที่ line woken / welcome.back ต้องค้างอยู่ และตอนเริ่มหน้า (s.mood เป็น idle อยู่แล้ว) ก็ไม่พูด
  const returnsToIdle = mood === "idle" && s.mood !== "idle" && s.mood !== "curious";
  const line = opts.line === undefined ? (returnsToIdle ? "idle" : d.line) : opts.line;

  let next: MonetState = { ...s, mood, timer: null };
  if (ms !== null && then !== null) {
    // idle timer หยุดนับตอนแท็บซ่อน (spec §4) จึงเก็บเวลาที่เหลือไว้แทนการตั้ง timer
    next =
      mood === "idle" && s.hidden !== null
        ? { ...next, hidden: { ...s.hidden, idleRemainingMs: ms } }
        : { ...next, timer: { at: at + ms, then } };
  }
  return line === null ? next : say(next, line, rng);
}

function setHidden(s: MonetState, hidden: boolean, now: number): MonetState {
  if (hidden) {
    if (s.hidden !== null) return s;
    const idleTimer = s.mood === "idle" ? s.timer : null;
    return {
      ...s,
      lastVisit: now, // page hide นับเป็น lastVisit (spec §7)
      timer: idleTimer === null ? s.timer : null,
      hidden: {
        idleRemainingMs: idleTimer === null ? null : idleTimer.at - now,
        decayCarryMs: now - s.decayAnchor,
      },
    };
  }
  if (s.hidden === null) return s;
  const { idleRemainingMs, decayCarryMs } = s.hidden;
  return {
    ...s,
    hidden: null,
    decayAnchor: now - decayCarryMs,
    timer:
      s.mood === "idle" && idleRemainingMs !== null
        ? { at: now + idleRemainingMs, then: "yawn" }
        : s.timer,
  };
}

// ---- line ------------------------------------------------------------------

function say(s: MonetState, key: LineKey, rng: Rng): MonetState {
  return { ...s, line: { key, roll: rng(), id: (s.line?.id ?? 0) + 1 } };
}

/** line จาก stroke พูดได้ไม่เกิน 1 ประโยค / 1.5 s (spec §3.1) ส่วน line ตอนเปลี่ยน mood ไม่โดน throttle */
function sayThrottled(
  s: MonetState,
  key: LineKey,
  now: number,
  rng: Rng,
): MonetState {
  if (
    s.lastStrokeLineAt !== null &&
    now - s.lastStrokeLineAt < C.lineThrottleMs
  ) {
    return s;
  }
  return { ...say(s, key, rng), lastStrokeLineAt: now };
}

// ---- input ---------------------------------------------------------------

/** input ทุกชนิดรีเซ็ต decay และ idle timer ต่อให้ action นั้นถูกเมินก็ตาม */
function noteInput(s: MonetState, now: number, rng: Rng): MonetState {
  const next = { ...s, lastVisit: now, decayAnchor: now };
  return next.mood === "idle" ? enter(next, "idle", now, rng) : next;
}

/**
 * บวก affection; ถ้าถึง 100 เป็นครั้งแรกให้ peak moment ชนะ mood ที่ action ตั้งไว้
 * จึงต้องเรียกเป็นขั้นสุดท้ายของทุก handler
 */
function gain(s: MonetState, amount: number, now: number, rng: Rng): MonetState {
  const affection = clampAffection(s.affection + amount);
  const next = { ...s, affection };
  if (s.peakSeen || affection < C.maxAffection) return next;
  return enter({ ...next, peakSeen: true }, "sleeping", now, rng, {
    line: "peak",
  });
}

/** ปลุกจาก sleeping: แค่ตื่น ไม่ได้ affection และไม่เริ่ม cooldown ของของเล่น */
function wake(s: MonetState, now: number, rng: Rng): MonetState {
  return enter(s, "curious", now, rng, { line: "woken" });
}

function stroke(
  s: MonetState,
  zone: HitZone,
  now: number,
  rng: Rng,
): MonetState {
  switch (s.mood) {
    case "sleeping":
      return wake(s, now, rng);
    case "annoyed":
      return sayThrottled(s, "annoyed.locked", now, rng);
    case "idle":
    case "happy":
      break;
    case "eating":
    case "curious":
    case "play-pompom":
    case "play-wand":
    case "yawn":
      return s;
    default:
      return assertNever(s.mood);
  }

  if (zone === "belly") {
    const resetCounter =
      s.lastBellyAt !== null && now - s.lastBellyAt >= C.bellyResetMs;
    const count = (resetCounter ? 0 : s.bellyCount) + 1;
    // tolerance = จำนวน stroke ที่ยอมรับ; stroke ที่ tolerance+1 คือจุดที่ belly trap ทำงาน
    if (count > s.bellyTolerance) {
      const annoyed = enter(
        { ...s, bellyCount: 0, lastBellyAt: null, recentStrokes: [] },
        "annoyed",
        now,
        rng,
      );
      return {
        ...annoyed,
        affection: clampAffection(annoyed.affection - C.lossAnnoyed),
      };
    }
    let next = enter({ ...s, bellyCount: count, lastBellyAt: now }, "happy", now, rng);
    next = sayThrottled(next, "happy.belly", now, rng);
    return gain(next, C.gainPet, now, rng);
  }

  const recent = [
    ...s.recentStrokes.filter((t) => now - t <= C.happyStrokeWindowMs),
    now,
  ];
  let next: MonetState = { ...s, recentStrokes: recent };
  if (s.mood === "happy" || recent.length >= C.happyStrokeCount) {
    next = enter(next, "happy", now, rng); // เข้าซ้ำเพื่อต่อเวลา happy
    next = sayThrottled(next, "happy.pet", now, rng);
  }
  return gain(next, C.gainPet, now, rng);
}

function treat(s: MonetState, now: number, rng: Rng): MonetState {
  // eating/play-* สำคัญกว่า treat ใหม่ จึงเมินโดยไม่กินโควตา; mood อื่น (รวม annoyed, sleeping) รับได้หมด
  if (s.mood === "eating" || s.mood === "play-pompom" || s.mood === "play-wand") {
    return s;
  }
  const active = activeTreats(s, now);
  if (active.length >= C.treatLimit) {
    // ไม่ throttle: visitor ต้องรู้ว่าทำไมกดแล้วไม่ได้ขนม
    return say({ ...s, treatTimestamps: active }, "feed.empty", rng);
  }
  const next = enter(
    { ...s, treatTimestamps: [...active, now] },
    "eating",
    now,
    rng,
  );
  return gain(next, C.gainTreat, now, rng);
}

function toy(s: MonetState, which: Toy, now: number, rng: Rng): MonetState {
  switch (s.mood) {
    case "sleeping":
      return wake(s, now, rng);
    case "idle":
    case "happy":
    case "curious":
      break;
    case "annoyed":
    case "eating":
    case "play-pompom":
    case "play-wand":
    case "yawn":
      return s;
    default:
      return assertNever(s.mood);
  }
  if (now < s.toyReadyAt[which]) return s;

  const armed = {
    ...s,
    toyReadyAt: { ...s.toyReadyAt, [which]: now + C.toyCooldownMs },
  };
  const next =
    which === "pompom"
      ? enter(armed, "curious", now, rng, {
          ms: C.curiousPompomMs,
          then: "play-pompom",
          line: "curious",
        })
      : enter(armed, "play-wand", now, rng);
  return gain(next, C.gainToy, now, rng);
}
