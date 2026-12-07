import { useCallback, useEffect, useLayoutEffect, useReducer } from "react";
import { CONSTANTS } from "../engine/constants";
import {
  createState,
  minutesUntilTreat,
  reduce,
  toSaved,
  treatsLeft,
} from "../engine/engine";
import { t } from "../i18n";
import { FIRST_VISIT, parseSaved, serializeSaved, STORAGE_KEY } from "../engine/saved";
import type { EngineEvent, Line, Locale, Mood, MonetState, SavedData } from "../engine/types";

// ทุก getItem/setItem ต้องอยู่ใน try/catch: โหมดส่วนตัวหรือถูกบล็อกจะ throw (spec §7, ADR-0007)
function readSaved(now: number): SavedData {
  try {
    return parseSaved(localStorage.getItem(STORAGE_KEY), now);
  } catch {
    return FIRST_VISIT;
  }
}

function writeSaved(data: SavedData): void {
  try {
    localStorage.setItem(STORAGE_KEY, serializeSaved(data));
  } catch {
    // เขียนไม่ได้ก็เล่นต่อได้ด้วย state ในหน่วยความจำ แค่ไม่จำข้ามรอบ
  }
}

/** state เอนจิน + โควตา treat ที่ขึ้นกับเวลาจริงแต่ไม่อยู่ใน state เก็บคู่กันเพื่อให้ render เฉพาะตอนค่าเปลี่ยน */
interface HookState {
  readonly monet: MonetState;
  readonly treatsLeft: number;
  readonly minutesUntilTreat: number;
}

interface Action {
  readonly event: EngineEvent;
  readonly now: number;
}

function derive(monet: MonetState, now: number): HookState {
  return {
    monet,
    treatsLeft: treatsLeft(monet, now),
    minutesUntilTreat: minutesUntilTreat(monet, now),
  };
}

function step(prev: HookState, { event, now }: Action): HookState {
  const next = derive(reduce(prev.monet, event, now, Math.random), now);
  // tick ที่ไม่ทำให้อะไรเปลี่ยนต้องคืน reference เดิม ไม่งั้นทั้งหน้า render ทุกวินาที
  return next.monet === prev.monet &&
    next.treatsLeft === prev.treatsLeft &&
    next.minutesUntilTreat === prev.minutesUntilTreat
    ? prev
    : next;
}

function init(): HookState {
  const now = Date.now();
  // ต้องอ่าน lastVisit ก่อน save ครั้งแรกของ visit ไม่งั้นคำทักทายผู้กลับมาไม่ทำงาน (spec §7)
  return derive(createState({ saved: readSaved(now), now, rng: Math.random }), now);
}

export interface UseMonet {
  readonly mood: Mood;
  readonly affection: number;
  /** มิเตอร์เต็มแบบ "ช่วงสูงสุดแล้ว" (สีเลมอน) ต้องรู้ว่า peak เกิดแล้ว ไม่ใช่แค่ affection = 100 */
  readonly peakSeen: boolean;
  readonly line: Line | null;
  readonly treatsLeft: number;
  readonly minutesUntilTreat: number;
  readonly lang: Locale;
  readonly muted: boolean;
  readonly dispatch: (event: EngineEvent) => void;
}

export function useMonet(): UseMonet {
  const [state, rawDispatch] = useReducer(step, null, init);

  const dispatch = useCallback(
    (event: EngineEvent) => rawDispatch({ event, now: Date.now() }),
    [],
  );

  useEffect(() => {
    const id = setInterval(() => dispatch({ type: "tick" }), CONSTANTS.tickIntervalMs);
    const onVisibility = () => dispatch({ type: "visibility", hidden: document.hidden });
    document.addEventListener("visibilitychange", onVisibility);
    // เปิดหน้าในแท็บเบื้องหลังจะไม่มี event ให้รอ จึงเช็คสถานะตอน mount
    if (document.hidden) onVisibility();
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [dispatch]);

  const { monet } = state;
  useEffect(() => writeSaved(toSaved(monet)), [monet]);

  // <html lang> ต้องตามภาษาเสมอ (WCAG 3.1.1); layout effect รันก่อน paint แรก จึงไม่มีช่วงที่ lang ผิดให้เห็น
  useLayoutEffect(() => {
    document.documentElement.lang = monet.lang;
    // title และ meta description ตามภาษาเดียวกัน (ค่าเริ่มต้น th อยู่ใน index.html)
    document.title = t(monet.lang, "meta.title");
    const title = t(monet.lang, "meta.title");
    const description = t(monet.lang, "meta.description");
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  }, [monet.lang]);

  return {
    mood: monet.mood,
    affection: monet.affection,
    peakSeen: monet.peakSeen,
    line: monet.line,
    treatsLeft: state.treatsLeft,
    minutesUntilTreat: state.minutesUntilTreat,
    lang: monet.lang,
    muted: monet.muted,
    dispatch,
  };
}
