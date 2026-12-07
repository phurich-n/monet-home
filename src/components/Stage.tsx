import { useState } from "react";
import type { Locale, Mood } from "../engine/types";
import { t } from "../i18n";
import { MOOD_IMAGES } from "./moodImage";

interface StageProps {
  readonly mood: Mood;
  readonly lang: Locale;
}

export function Stage({ mood, lang }: StageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const { src, width, height, card } = MOOD_IMAGES[mood];

  return (
    <div className="stage-box relative mx-auto overflow-hidden rounded-stage border-2 border-border bg-stage shadow-sticker-lg">
      {failedSrc === src ? (
        <p className="absolute inset-0 flex items-center justify-center p-card text-center text-body">
          {t(lang, "img.error")}
        </p>
      ) : (
        <img
          // key ทำให้ภาพเดิมถูกแทนที่ทันทีและภาพใหม่เล่น pop ใหม่ทุกครั้งที่ mood เปลี่ยน
          key={mood}
          src={src}
          alt={t(lang, `mood.alt.${mood}`)}
          width={width}
          height={height}
          draggable={false}
          onError={() => setFailedSrc(src)}
          style={card ?? undefined}
          className={
            card
              ? "absolute h-auto animate-pop origin-head select-none rounded-photo border-2 border-border shadow-sticker"
              : "absolute inset-0 size-full animate-pop origin-head select-none"
          }
        />
      )}
    </div>
  );
}
