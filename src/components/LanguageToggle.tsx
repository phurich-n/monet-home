import type { Locale } from "../engine/types";
import { t } from "../i18n";

interface LanguageToggleProps {
  readonly lang: Locale;
  readonly onToggle: (next: Locale) => void;
}

/**
 * ปุ่มสลับภาษา (language toggle, spec §6): ป้ายกับชื่อเป็นภาษาปลายทาง
 * จึงต้องใส่ lang ของปุ่มเป็นภาษาปลายทางด้วย (WCAG 3.1.2); ไม่ใช้ aria-pressed เพราะป้ายบอกการกระทำถัดไป
 */
export function LanguageToggle({ lang, onToggle }: LanguageToggleProps) {
  const target: Locale = lang === "th" ? "en" : "th";
  return (
    <button
      type="button"
      lang={target}
      aria-label={t(lang, "btn.lang.aria")}
      onClick={() => onToggle(target)}
      className="flex min-h-tap cursor-pointer select-none items-center justify-center rounded-pill border-2 border-border bg-surface px-chip-x text-small font-semibold text-text shadow-sticker transition-[translate,box-shadow] duration-(--duration-fast) ease-pop hover:shadow-sticker-lg active:bg-surface-pressed active:shadow-sticker-pressed motion-safe:hover:-translate-px motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5"
    >
      {t(lang, "btn.lang")}
    </button>
  );
}
