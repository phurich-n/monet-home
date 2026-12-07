import { useRef, useState } from "react";
import { CONSTANTS } from "../engine/constants";
import type { Locale } from "../engine/types";
import { t } from "../i18n";
import { createWiggleTracker } from "./wiggle";

/** ระยะขยับก่อนนับเป็นการลาก (เท่ากับ TreatButton) */
const DRAG_THRESHOLD_PX = 8;
/** click หลัง pointerup มาถึงภายในไม่กี่ ms; เกินนี้ถือว่าเป็นการกดใหม่ */
const CLICK_AFTER_DRAG_MS = 100;

const BUTTON_CLASS =
  "flex min-h-tap touch-none select-none items-center justify-center gap-2 rounded-pill border-2 border-border bg-surface px-chip-x text-button font-semibold text-text shadow-sticker transition-[translate,box-shadow] duration-(--duration-fast) ease-pop hover:shadow-sticker-lg active:bg-surface-pressed active:shadow-sticker-pressed motion-safe:hover:-translate-px motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5";

// Enter ยิง click ทุก keydown ที่ค้าง จึงกัน auto-repeat ไว้
const blockRepeat = (e: React.KeyboardEvent) => {
  if (e.repeat) e.preventDefault();
};

export function PompomButton({ lang, onToss }: { readonly lang: Locale; readonly onToss: () => void }) {
  return (
    <button type="button" onClick={onToss} onKeyDown={blockRepeat} className={`${BUTTON_CLASS} cursor-pointer`}>
      <img src="/assets/props/pompom.svg" alt="" width={24} height={24} draggable={false} className="size-6" />
      {t(lang, "btn.pompom")}
    </button>
  );
}

interface WandButtonProps {
  readonly lang: Locale;
  readonly stageRef: React.RefObject<HTMLElement | null>;
  readonly onWiggle: () => void;
}

/** ปุ่มไม้ล่อ: กด/Enter/Space = 1 wiggle; ลากข้ามเวทีแล้วเปลี่ยนทิศครบ = 1 wiggle (spec §3.3) */
export function WandButton({ lang, stageRef, onWiggle }: WandButtonProps) {
  const [ghost, setGhost] = useState<{ x: number; y: number } | null>(null);
  const drag = useRef<{ id: number; x: number; y: number; active: boolean } | null>(null);
  const tracker = useRef(createWiggleTracker(CONSTANTS.wiggleTravelPx, CONSTANTS.wiggleDirectionChanges));
  // เก็บเป็นช่วงเวลาสั้นๆ ไม่ใช่ flag: pointercancel ไม่มี click ตาม flag จึงค้างแล้วกลืนการกดครั้งถัดไป (บทเรียน B6)
  const swallowClickUntil = useRef(0);

  const overStage = (e: React.PointerEvent) => {
    const r = stageRef.current?.getBoundingClientRect();
    return !!r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.active && Math.hypot(e.clientX - d.x, e.clientY - d.y) < DRAG_THRESHOLD_PX) return;
    d.active = true;
    setGhost({ x: e.clientX, y: e.clientY });
    // ออกนอกเวทีแล้วเริ่มนับใหม่ ไม่ให้การขยับนอกเวทีไปรวมกับในเวที
    if (!overStage(e)) return tracker.current.reset();
    if (tracker.current.move(e.clientX) > 0) onWiggle();
  };

  const finish = (e: React.PointerEvent, released: boolean) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    tracker.current.reset();
    if (!d.active) return; // แตะเฉยๆ ให้ click จัดการ
    if (released) swallowClickUntil.current = performance.now() + CLICK_AFTER_DRAG_MS;
    setGhost(null);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (performance.now() < swallowClickUntil.current) return;
          onWiggle();
        }}
        onKeyDown={blockRepeat}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, active: false };
        }}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => finish(e, true)}
        onPointerCancel={(e) => finish(e, false)}
        className={`${BUTTON_CLASS} cursor-grab active:cursor-grabbing`}
      >
        <img src="/assets/props/wand.svg" alt="" width={24} height={22} draggable={false} className="h-6 w-auto" />
        {t(lang, "btn.wand")}
      </button>
      {ghost && (
        <img
          aria-hidden="true"
          src="/assets/props/wand.svg"
          alt=""
          width={300}
          height={270}
          draggable={false}
          className="pointer-events-none fixed z-50 h-16 w-auto -translate-x-1/2 -translate-y-1/2"
          style={{ left: ghost.x, top: ghost.y }}
        />
      )}
    </>
  );
}
