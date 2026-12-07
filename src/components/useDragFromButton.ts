import { useRef, useState } from "react";

/** ระยะขยับก่อนนับเป็นการลาก ไม่งั้นการแตะที่นิ้วสั่นเล็กน้อยจะกลายเป็นลาก */
const DRAG_THRESHOLD_PX = 8;

/** click หลัง pointerup มาถึงภายในไม่กี่ ms; เกินนี้ถือว่าเป็นการกดใหม่ */
const CLICK_AFTER_DRAG_MS = 100;

export interface DragOptions {
  /** เวที = จุดหมาย; ใช้ rect ของเวทีตัดสิน ไม่ผูกกับพิกเซลของรูป */
  readonly stageRef: React.RefObject<HTMLElement | null>;
  /** เรียกทุก pointermove หลังเริ่มลากแล้ว */
  readonly onDragMove?: (e: React.PointerEvent, overStage: boolean) => void;
  /** เรียกครั้งเดียวตอนลากจบ; released = ปล่อยนิ้ว/เมาส์ (false = ถูกยกเลิก) */
  readonly onDragEnd?: (e: React.PointerEvent, overStage: boolean, released: boolean) => void;
}

/**
 * ลากจากปุ่ม (ขนม, ไม้ล่อ) พร้อมเส้นทาง click ธรรมดาที่ยังใช้ได้
 * ปุ่มต้อง spread `handlers` และเช็ค `isClickAfterDrag()` ใน onClick เอง
 */
export function useDragFromButton({ stageRef, onDragMove, onDragEnd }: DragOptions) {
  const [ghost, setGhost] = useState<{ x: number; y: number } | null>(null);
  const drag = useRef<{ id: number; x: number; y: number; active: boolean } | null>(null);
  // drag ที่ปล่อยบนปุ่มเองยังยิง click ตามมา ต้องกลืนทิ้ง ไม่งั้นทำงานซ้ำสองครั้ง
  // เก็บเป็นช่วงเวลาสั้นๆ ไม่ใช่ flag: pointercancel ไม่มี click ตาม flag จึงค้างแล้วกลืนการกดครั้งถัดไป
  const swallowClickUntil = useRef(0);

  const overStage = (e: React.PointerEvent) => {
    const r = stageRef.current?.getBoundingClientRect();
    return !!r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  };

  const finish = (e: React.PointerEvent, released: boolean) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.active) return; // แตะเฉยๆ ให้ click จัดการ
    if (released) swallowClickUntil.current = performance.now() + CLICK_AFTER_DRAG_MS;
    setGhost(null);
    onDragEnd?.(e, overStage(e), released);
  };

  const handlers = {
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, active: false };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const d = drag.current;
      if (!d || d.id !== e.pointerId) return;
      if (!d.active && Math.hypot(e.clientX - d.x, e.clientY - d.y) < DRAG_THRESHOLD_PX) return;
      d.active = true;
      setGhost({ x: e.clientX, y: e.clientY });
      onDragMove?.(e, overStage(e));
    },
    onPointerUp: (e: React.PointerEvent) => finish(e, true),
    onPointerCancel: (e: React.PointerEvent) => finish(e, false),
    // capture หลุดโดยไม่มี up/cancel (เช่นปุ่มถูกถอด) ต้องเคลียร์ ghost และสถานะลากด้วย; ซ้ำกับ up/cancel ได้ เพราะ finish เห็น drag เป็น null แล้ว
    onLostPointerCapture: (e: React.PointerEvent) => finish(e, false),
  };

  return { ghost, handlers, isClickAfterDrag: () => performance.now() < swallowClickUntil.current };
}
