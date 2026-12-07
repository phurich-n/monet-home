import { useRef } from "react";
import { CONSTANTS } from "../engine/constants";
import type { Locale } from "../engine/types";
import { t } from "../i18n";
import { useDragFromButton } from "./useDragFromButton";
import { createWiggleTracker } from "./wiggle";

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
  const tracker = useRef(createWiggleTracker(CONSTANTS.wiggleTravelPx, CONSTANTS.wiggleDirectionChanges));
  const { ghost, handlers, isClickAfterDrag } = useDragFromButton({
    stageRef,
    onDragMove: (e, over) => {
      // ออกนอกเวทีแล้วเริ่มนับใหม่ ไม่ให้การขยับนอกเวทีไปรวมกับในเวที
      if (!over) return tracker.current.reset();
      if (tracker.current.move(e.clientX) > 0) onWiggle();
    },
    onDragEnd: () => tracker.current.reset(),
  });

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (isClickAfterDrag()) return;
          onWiggle();
        }}
        onKeyDown={blockRepeat}
        {...handlers}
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
