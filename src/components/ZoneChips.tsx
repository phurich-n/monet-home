import type { HitZone, Locale } from "../engine/types";
import { t } from "../i18n";

const ZONES: readonly HitZone[] = ["head", "chin", "belly"];

interface ZoneChipsProps {
  readonly lang: Locale;
  readonly onStroke: (zone: HitZone) => void;
}

/** เส้นทางไม่ใช้การลากของการลูบ: กด/Enter/Space = 1 stroke (spec §3.1) */
export function ZoneChips({ lang, onStroke }: ZoneChipsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-stack">
      {ZONES.map((zone) => (
        <button
          key={zone}
          type="button"
          onClick={() => onStroke(zone)}
          // Enter ยิง click ทุก keydown ที่ค้าง จึงกัน auto-repeat ไว้ (Space ยิงตอนปล่อยปุ่ม ไม่ซ้ำอยู่แล้ว)
          onKeyDown={(e) => {
            if (e.repeat) e.preventDefault();
          }}
          className="min-h-tap min-w-tap cursor-pointer rounded-pill border-2 border-border bg-surface px-chip-x text-button font-semibold text-text shadow-sticker transition-[translate,box-shadow] duration-(--duration-fast) ease-pop hover:shadow-sticker-lg active:bg-surface-pressed active:shadow-sticker-pressed motion-safe:hover:-translate-px motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5"
        >
          {t(lang, `zone.${zone}`)}
        </button>
      ))}
    </div>
  );
}
