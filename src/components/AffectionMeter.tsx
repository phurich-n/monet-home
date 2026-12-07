import { useId } from "react";
import type { Locale } from "../engine/types";
import { t } from "../i18n";

interface AffectionMeterProps {
  readonly affection: number;
  readonly peakSeen: boolean;
  readonly lang: Locale;
}

export function AffectionMeter({ affection, peakSeen, lang }: AffectionMeterProps) {
  const labelId = useId();
  const label = t(lang, "meter.label", { v: affection });
  // เต็มแบบ "ช่วงสูงสุดแล้ว" เท่านั้นถึงเปลี่ยนเป็นเลมอน (DESIGN.md §3.3); เต็มแบบอื่นยังเป็นสีหัวใจ
  const full = affection >= 100 && peakSeen;

  return (
    <div className="flex flex-col gap-1">
      <p id={labelId} className="text-small">
        {label}
      </p>
      <div className="flex items-center gap-2">
        <img src="/assets/props/heart.svg" alt="" width={24} height={24} className="size-6 shrink-0" />
        <div
          role="meter"
          aria-labelledby={labelId}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={affection}
          aria-valuetext={label}
          className="h-7 flex-1 rounded-pill border-2 border-border bg-surface shadow-sticker"
        >
          <div
            style={{ width: `${affection}%` }}
            className={`h-full rounded-pill border-border transition-[width] duration-(--duration-slow) ease-soft ${
              affection > 0 ? "border-r-2" : ""
            } ${full ? "bg-highlight" : "bg-heart"}`}
          />
        </div>
        {full && <img src="/assets/props/sparkle.svg" alt="" width={24} height={24} className="size-6 shrink-0 animate-pop" />}
      </div>
    </div>
  );
}
