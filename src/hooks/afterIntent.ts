import { useEffect, useState } from "react";

const INTENT_EVENTS = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"] as const;

/**
 * เรียก callback ครั้งเดียว เมื่อผู้ใช้แสดงเจตนาครั้งแรก (แตะ/กด/คีย์บอร์ด/เลื่อน) หรือเมื่อผ่านไป delayMs หลังหน้า load
 * ใช้เลื่อนการโหลดของที่ไม่ใช่ LCP (ภาพ mood อื่น, ภาพย่อแกลเลอรี) ไปหลังภาพแรก: การกระทำของผู้ใช้ทำให้ LCP จบแล้วเสมอ
 * คืนฟังก์ชันยกเลิก
 */
export function onFirstIntent(win: Window, callback: () => void, delayMs: number): () => void {
  let done = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const cleanup = () => {
    for (const type of INTENT_EVENTS) win.removeEventListener(type, fire);
    win.removeEventListener("load", onLoad);
    clearTimeout(timer);
  };
  function fire() {
    if (done) return;
    done = true;
    cleanup();
    callback();
  }
  function onLoad() {
    timer = setTimeout(fire, delayMs);
  }
  for (const type of INTENT_EVENTS) win.addEventListener(type, fire, { passive: true });
  if (win.document.readyState === "complete") onLoad();
  else win.addEventListener("load", onLoad, { once: true });
  return cleanup;
}

/** true เมื่อถึงเวลาโหลดของรอง (ดู onFirstIntent); สำรอง 4 วินาทีหลัง load สำหรับคนที่ไม่แตะอะไรเลย */
export function useAfterIntent(delayMs = 4000): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => onFirstIntent(window, () => setReady(true), delayMs), [delayMs]);
  return ready;
}
