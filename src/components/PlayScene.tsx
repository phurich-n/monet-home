import { useEffect, useRef, useState } from "react";
import type { HitZone } from "../engine/types";
import type { UseMonet } from "../hooks/useMonet";
import { t } from "../i18n";
import { usePurr } from "../hooks/usePurr";
import { AffectionMeter } from "./AffectionMeter";
import { PeakBurst } from "./PeakBurst";
import { zoneCenter } from "./petting";
import { SoundToggle } from "./SoundToggle";
import { SpeechBubble } from "./SpeechBubble";
import { type Heart, Stage } from "./Stage";
import { PompomButton, WandButton } from "./ToyButtons";
import { ToyProps } from "./ToyProps";
import { TreatButton } from "./TreatButton";
import { ZoneChips } from "./ZoneChips";

const MAX_HEARTS = 8;

// state ยกขึ้นไปอยู่ที่ App เพราะ hero (ปุ่มภาษา) ต้องใช้ lang/dispatch ตัวเดียวกัน
export function PlayScene({ monet }: { readonly monet: UseMonet }) {
  const { mood, affection, peakSeen, line, lang, treatsLeft, minutesUntilTreat, muted, dispatch } = monet;
  usePurr(line, muted);
  const [hearts, setHearts] = useState<readonly Heart[]>([]);
  const nextHeart = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const [treatOver, setTreatOver] = useState(false);

  // ประกายเฉพาะตอน peakSeen เปลี่ยน false → true ใน visit นี้ (โหลดมาที่ true แล้วไม่เล่น)
  // reduced motion ไม่ render เลย เหลือแค่มิเตอร์เลมอนกับ line (ไม่มี animationend ให้รอ)
  const [burst, setBurst] = useState(false);
  const prevPeak = useRef(peakSeen);
  useEffect(() => {
    if (!prevPeak.current && peakSeen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBurst(true);
    }
    prevPeak.current = peakSeen;
  }, [peakSeen]);

  // stroke ที่เกินความทนพุง (bellyTolerance) ยังสร้างหัวใจตอน mood เป็น happy/idle; พอเป็น annoyed ต้องเก็บทิ้ง
  useEffect(() => {
    if (mood === "annoyed") setHearts([]);
  }, [mood]);

  const pet = (zone: HitZone, at: { x: number; y: number }) => {
    dispatch({ type: "stroke", zone });
    // หัวใจเฉพาะตอนลูบได้จริง และไม่มีเมื่อ reduced motion (animationend ไม่ยิงด้วย จึงไม่ render เลย)
    if (mood !== "idle" && mood !== "happy") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setHearts((prev) => [...prev, { id: nextHeart.current++, ...at }].slice(-MAX_HEARTS));
  };

  return (
    // ไม่ใส่ outline-none: ได้โฟกัสจากปุ่ม CTA ด้วยคีย์บอร์ดแล้ววง :focus-visible ระดับ global ต้องโผล่ (WCAG 2.4.7)
    <section id="play" aria-labelledby="play-title" tabIndex={-1} className="mx-auto flex w-full max-w-lg flex-col gap-stack px-gutter py-section">
      <h2 id="play-title" className="sr-only">
        {t(lang, "play.title")}
      </h2>
      <AffectionMeter affection={affection} peakSeen={peakSeen} lang={lang} />
      <Stage
        mood={mood}
        lang={lang}
        hearts={hearts}
        boxRef={stageRef}
        dropHint={treatOver}
        onStroke={pet}
        onActivity={() => dispatch({ type: "activity" })}
        onHeartDone={(id) => setHearts((prev) => prev.filter((h) => h.id !== id))}
      >
        <ToyProps mood={mood} line={line} />
        {burst && <PeakBurst onDone={() => setBurst(false)} />}
      </Stage>
      <SpeechBubble line={line} lang={lang} />
      <ZoneChips lang={lang} onStroke={(zone) => pet(zone, zoneCenter(zone))} />
      <div className="flex flex-wrap justify-center gap-stack">
        <TreatButton
          lang={lang}
          treatsLeft={treatsLeft}
          minutesUntilTreat={minutesUntilTreat}
          stageRef={stageRef}
          onFeed={() => dispatch({ type: "treat" })}
          onOverStage={setTreatOver}
        />
        <PompomButton lang={lang} onToss={() => dispatch({ type: "toy", toy: "pompom" })} />
        <WandButton lang={lang} stageRef={stageRef} onWiggle={() => dispatch({ type: "toy", toy: "wand" })} />
        <SoundToggle lang={lang} muted={muted} onToggle={() => dispatch({ type: "setMuted", muted: !muted })} />
      </div>
    </section>
  );
}
