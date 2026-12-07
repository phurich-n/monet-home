import type { Locale } from "../engine/types";
import { t } from "../i18n";
import { IDLE_SIZES, MOOD_IMAGES } from "./moodImage";
import { LanguageToggle } from "./LanguageToggle";

interface HeroProps {
  readonly lang: Locale;
  readonly onToggleLang: (next: Locale) => void;
}

/** เลื่อนไป play scene แล้วย้ายโฟกัสตาม; reduced motion เลื่อนทันที (spec §2, §6) */
function goToPlay() {
  const play = document.getElementById("play");
  if (!play) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  play.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "start" });
  // preventScroll ไม่งั้น focus() จะแย่งเลื่อนซ้ำกับ smooth scroll; Tab ต่อจากนี้จะไปที่ zone chips พอดี (spec §6)
  play.focus({ preventScroll: true });
}

/** header = ปุ่มภาษา (tab stop แรก) + ชื่อ + intro + CTA + ภาพ idle ตัวเดียวกับเวที (DESIGN.md §3.9) */
export function Hero({ lang, onToggleLang }: HeroProps) {
  return (
    <header className="mx-auto flex w-full max-w-lg flex-col items-center gap-stack px-gutter pt-stack text-center">
      <div className="flex w-full justify-end">
        <LanguageToggle lang={lang} onToggle={onToggleLang} />
      </div>
      <h1 className="font-display text-hero font-bold">
        <span className="highlight-stripe">{t(lang, "hero.title")}</span>
        {/* katakana ตกแต่งอย่างเดียว ห้ามให้ screen reader อ่าน (spec §6) */}
        <span aria-hidden="true" className="ml-2 font-deco text-deco text-caramel-deep">
          モネ
        </span>
      </h1>
      <p className="text-bubble">{t(lang, "hero.sub")}</p>
      <button
        type="button"
        onClick={goToPlay}
        className="flex min-h-tap cursor-pointer select-none items-center justify-center rounded-pill border-2 border-border bg-accent px-chip-x text-button font-semibold text-text shadow-sticker transition-[translate,box-shadow] duration-(--duration-fast) ease-pop hover:shadow-sticker-lg active:bg-surface-pressed active:shadow-sticker-pressed motion-safe:hover:-translate-px motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5"
      >
        {t(lang, "hero.cta")}
      </button>
      <div className="relative mt-stack w-full overflow-hidden rounded-stage border-2 border-border bg-stage shadow-sticker-lg">
        {/* ภาพ LCP: ไม่ lazy, fetchpriority high, width/height กัน CLS (ไฟล์เดียวกับเวที จึงไม่ต้องมีไฟล์เพิ่ม) */}
        <img
          src={MOOD_IMAGES.idle.src}
          srcSet={MOOD_IMAGES.idle.srcSet}
          sizes={IDLE_SIZES}
          alt=""
          width={1200}
          height={1500}
          fetchPriority="high"
          decoding="async"
          className="block h-auto w-full"
        />
        <img
          src="/assets/props/sparkle.svg"
          alt=""
          aria-hidden="true"
          width={64}
          height={64}
          className="absolute top-stack right-stack size-12"
        />
      </div>
    </header>
  );
}
