import type { Locale } from "../engine/types";
import { t } from "../i18n";
import { useDragFromButton } from "./useDragFromButton";

interface TreatButtonProps {
  readonly lang: Locale;
  readonly treatsLeft: number;
  readonly minutesUntilTreat: number;
  /** เวที = จุดปล่อย; ใช้ rect ของเวทีตัดสิน ไม่ผูกกับพิกเซลของรูป */
  readonly stageRef: React.RefObject<HTMLElement | null>;
  readonly onFeed: () => void;
  readonly onOverStage: (over: boolean) => void;
}

/** ปุ่มขนม: คลิก/แตะ/Enter/Space = ให้ขนม; ลากปุ่มไปปล่อยบนเวทีได้ผลเท่ากัน (spec §3.2) */
export function TreatButton({ lang, treatsLeft, minutesUntilTreat, stageRef, onFeed, onOverStage }: TreatButtonProps) {
  const empty = treatsLeft === 0;

  const { ghost, handlers, isClickAfterDrag } = useDragFromButton({
    stageRef,
    onDragMove: (_, over) => onOverStage(over),
    onDragEnd: (_, over, released) => {
      onOverStage(false);
      if (released && over) onFeed();
    },
  });

  return (
    <>
      <button
        type="button"
        // aria-disabled แทน disabled: ยังโฟกัสและกดได้ เพื่อให้เอนจินพูด feed.empty ตามที่ AC กำหนด
        aria-disabled={empty}
        onClick={() => {
          if (isClickAfterDrag()) return;
          onFeed();
        }}
        // Enter ยิง click ทุก keydown ที่ค้าง จึงกัน auto-repeat ไว้
        onKeyDown={(e) => {
          if (e.repeat) e.preventDefault();
        }}
        {...handlers}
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
