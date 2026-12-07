import { useRef, useState } from "react";
import type { Locale } from "../engine/types";
import { t } from "../i18n";

/** ระยะขยับก่อนนับเป็นการลาก ไม่งั้นการแตะที่นิ้วสั่นเล็กน้อยจะกลายเป็นลาก */
const DRAG_THRESHOLD_PX = 8;

/** click หลัง pointerup มาถึงภายในไม่กี่ ms; เกินนี้ถือว่าเป็นการกดใหม่ */
const CLICK_AFTER_DRAG_MS = 100;

interface TreatButtonProps {
  readonly lang: Locale;
  readonly treatsLeft: number;
  readonly minutesUntilTreat: number;
  /** เวที = จุดปล่อย; ใช้ rect ของเวทีตัดสิน ไม่ผูกกับพิกเซลของรูป */
  readonly stageRef: React.RefObject<HTMLElement | null>;
  readonly onFeed: () => void;
  readonly onOverStage: (over: boolean) => void;
}

interface Ghost {
  readonly x: number;
  readonly y: number;
}

/** ปุ่มขนม: คลิก/แตะ/Enter/Space = ให้ขนม; ลากปุ่มไปปล่อยบนเวทีได้ผลเท่ากัน (spec §3.2) */
export function TreatButton({ lang, treatsLeft, minutesUntilTreat, stageRef, onFeed, onOverStage }: TreatButtonProps) {
  const [ghost, setGhost] = useState<Ghost | null>(null);
  const drag = useRef<{ id: number; x: number; y: number; active: boolean } | null>(null);
  // drag ที่ปล่อยบนปุ่มเองยังยิง click ตามมา ต้องกลืนทิ้งไม่งั้นให้ขนมซ้ำสองชิ้น
  // เก็บเป็นช่วงเวลาสั้นๆ ไม่ใช่ flag: pointercancel ไม่มี click ตาม flag จึงค้างแล้วกลืนการกดครั้งถัดไป
  const swallowClickUntil = useRef(0);

  const empty = treatsLeft === 0;

  const overStage = (e: React.PointerEvent) => {
    const r = stageRef.current?.getBoundingClientRect();
    return !!r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, active: false };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.active && Math.hypot(e.clientX - d.x, e.clientY - d.y) < DRAG_THRESHOLD_PX) return;
    d.active = true;
    setGhost({ x: e.clientX, y: e.clientY });
    onOverStage(overStage(e));
  };

  const finish = (e: React.PointerEvent, drop: boolean) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.active) return; // แตะเฉยๆ ให้ click จัดการ
    if (drop) swallowClickUntil.current = performance.now() + CLICK_AFTER_DRAG_MS;
    setGhost(null);
    onOverStage(false);
    if (drop && overStage(e)) onFeed();
  };

  return (
    <>
      <button
        type="button"
        // aria-disabled แทน disabled: ยังโฟกัสและกดได้ เพื่อให้เอนจินพูด feed.empty ตามที่ AC กำหนด
        aria-disabled={empty}
        onClick={() => {
          if (performance.now() < swallowClickUntil.current) return;
          onFeed();
        }}
        // Enter ยิง click ทุก keydown ที่ค้าง จึงกัน auto-repeat ไว้
        onKeyDown={(e) => {
          if (e.repeat) e.preventDefault();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => finish(e, true)}
        onPointerCancel={(e) => finish(e, false)}
        className={`flex min-h-tap touch-none select-none items-center justify-center gap-2 rounded-pill border-2 px-chip-x text-button font-semibold ${
          empty
            ? "cursor-not-allowed border-text-muted bg-surface-pressed text-text-muted"
            : "cursor-grab border-border bg-accent text-text shadow-sticker transition-[translate,box-shadow] duration-(--duration-fast) ease-pop hover:shadow-sticker-lg active:cursor-grabbing active:bg-surface-pressed active:shadow-sticker-pressed motion-safe:hover:-translate-px motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5"
        }`}
      >
        <img src="/assets/props/treat-tube.svg" alt="" width={24} height={24} draggable={false} className="h-6 w-auto" />
        {empty ? t(lang, "btn.treat.disabled", { m: minutesUntilTreat }) : t(lang, "btn.treat", { n: treatsLeft })}
      </button>
      {ghost && (
        <img
          aria-hidden="true"
          src="/assets/props/treat-tube.svg"
          alt=""
          width={40}
          height={65}
          draggable={false}
          className="pointer-events-none fixed z-50 h-16 w-auto -translate-x-1/2 -translate-y-1/2 rotate-12"
          style={{ left: ghost.x, top: ghost.y }}
        />
      )}
    </>
  );
}
