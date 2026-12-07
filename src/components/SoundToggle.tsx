import type { Locale } from "../engine/types";
import { t } from "../i18n";

interface SoundToggleProps {
  readonly lang: Locale;
  readonly muted: boolean;
  readonly onToggle: () => void;
}

/**
 * ปุ่มเสียงแบบ icon 44x44 (DESIGN.md §3.1): ป้ายบอก "การกระทำถัดไป" (btn.sound.on ตอนปิดอยู่)
 * จึงไม่ใส่ aria-pressed ซ้ำ; ไอคอนเปลี่ยนรูป (มีขีดกากบาทเมื่อปิด) ไม่พึ่งสีอย่างเดียว
 */
export function SoundToggle({ lang, muted, onToggle }: SoundToggleProps) {
  const label = t(lang, muted ? "btn.sound.on" : "btn.sound.off");
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="flex size-tap cursor-pointer select-none items-center justify-center rounded-pill border-2 border-border bg-surface text-text shadow-sticker transition-[translate,box-shadow] duration-(--duration-fast) ease-pop hover:shadow-sticker-lg active:bg-surface-pressed active:shadow-sticker-pressed motion-safe:hover:-translate-px motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
        {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />}
      </svg>
    </button>
  );
}
