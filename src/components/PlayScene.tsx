import { useEffect, useRef, useState } from "react";
import type { HitZone } from "../engine/types";
import { useMonet } from "../hooks/useMonet";
import { AffectionMeter } from "./AffectionMeter";
import { zoneCenter } from "./petting";
import { SpeechBubble } from "./SpeechBubble";
import { type Heart, Stage } from "./Stage";
import { PompomButton, WandButton } from "./ToyButtons";
import { ToyProps } from "./ToyProps";
import { TreatButton } from "./TreatButton";
import { ZoneChips } from "./ZoneChips";

const MAX_HEARTS = 8;

export function PlayScene() {
  const { mood, affection, peakSeen, line, lang, treatsLeft, minutesUntilTreat, dispatch } = useMonet();
  const [hearts, setHearts] = useState<readonly Heart[]>([]);
  const nextHeart = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const [treatOver, setTreatOver] = useState(false);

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
    <section id="play" className="mx-auto flex w-full max-w-lg flex-col gap-stack px-gutter py-section">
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
      </div>
    </section>
  );
}
