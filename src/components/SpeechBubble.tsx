import { useEffect, useState } from "react";
import type { Line, Locale } from "../engine/types";
import { lineText, t } from "../i18n";

interface SpeechBubbleProps {
  readonly line: Line | null;
  readonly lang: Locale;
}

export function SpeechBubble({ line, lang }: SpeechBubbleProps) {
  // ก่อนเอนจินพูดครั้งแรกโชว์ hint (ไม่ใช่ line จากเอนจิน จึงไม่ถูกประกาศ)
  const text = line ? lineText(lang, line) : t(lang, "stage.hint");

  // จำว่าประกาศ line ไหนไปแล้วในภาษาอะไร: เขียน live region เฉพาะตอนมี line ใหม่,
  // ส่วนสลับภาษาแล้ว lang ไม่ตรง ข้อความจึงว่างเอง (การลบไม่ถูกอ่านซ้ำ, spec §6)
  const [announced, setAnnounced] = useState<{ id: number; lang: Locale } | null>(null);
  const lineId = line?.id;
  // สลับภาษาแล้วล้างทิ้ง ไม่งั้นสลับกลับภาษาเดิมจะ lang ตรงอีกครั้งแล้วประกาศซ้ำ (th→en→th)
  // ต้องประกาศก่อน effect ข้างล่าง เพื่อให้ตอน mount line แรกเขียนทับหลังล้าง
  useEffect(() => setAnnounced(null), [lang]);
  useEffect(() => {
    if (lineId !== undefined) setAnnounced({ id: lineId, lang });
    // lang ตั้งใจไม่เป็น dependency: สลับภาษาต้องไม่ทำให้ประกาศใหม่
  }, [lineId]);
  const live = line && announced?.id === line.id && announced.lang === lang ? text : "";

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* หางชี้ขึ้นไปหาโมเน่บนเวที: สี่เหลี่ยมหมุนที่ขอบบนเสมอกับกรอบ */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-0 size-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border-l-2 border-t-2 border-border bg-surface"
      />
      <div className="relative flex items-center gap-3 rounded-bubble border-2 border-border bg-surface p-card shadow-sticker">
        <img
          src="/assets/cartoon/monet-head.svg"
          alt=""
          width={40}
          height={40}
          className="size-10 shrink-0"
        />
        {/* key = id ทำให้ line ใหม่เล่น bubble-in แต่สลับภาษา (id เดิม) ไม่เล่นซ้ำ */}
        <p key={line?.id ?? "hint"} className="animate-bubble-in text-bubble font-medium">
          {text}
        </p>
      </div>
      {/* key = id: line ใหม่ที่ข้อความเหมือนเดิมก็ต้องประกาศ ซึ่ง React จะไม่แตะ DOM ถ้าข้อความเท่าเดิม */}
      <p key={line?.id ?? "hint"} aria-live="polite" className="sr-only">
        {live}
      </p>
    </div>
  );
}
