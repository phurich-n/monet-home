import { useEffect, useRef } from "react";
import type { Line } from "../engine/types";

/** ไฟล์เสียงให้เจ้าของใส่เอง (ยังไม่มีใน repo); ถ้าไม่มีไฟล์ ปุ่มทำงานปกติแต่ไม่มีเสียง */
export const PURR_SRC = "/assets/sound/purr.mp3";

/**
 * เล่นเสียง purr เมื่อ Monet พูด line ตอบการลูบสำเร็จ (happy.pet / happy.belly);
 * line ถูกจำกัด 1 ครั้ง/1.5 วินาทีอยู่แล้ว เสียงจึงไม่ซ้อนถี่เกินไป
 */
export function usePurr(line: Line | null, muted: boolean): void {
  const audio = useRef<HTMLAudioElement | null>(null);
  const lastId = useRef(line?.id);

  // ปิดเสียงระหว่าง purr กำลังเล่นต้องหยุดทันที และหยุดตอน unmount ด้วย
  useEffect(() => {
    if (muted) audio.current?.pause();
  }, [muted]);
  useEffect(() => () => audio.current?.pause(), []);

  useEffect(() => {
    if (!line || line.id === lastId.current) return;
    lastId.current = line.id;
    if (muted || (line.key !== "happy.pet" && line.key !== "happy.belly")) return;
    try {
      audio.current ??= new Audio(PURR_SRC);
      audio.current.currentTime = 0;
      // ไม่มีไฟล์หรือเบราว์เซอร์บล็อก → reject; เงียบไว้ ไม่ให้หน้าพัง
      void audio.current.play().catch(() => {});
    } catch {
      // Audio ใช้ไม่ได้ในสภาพแวดล้อมนี้
    }
  }, [line, muted]);
}
