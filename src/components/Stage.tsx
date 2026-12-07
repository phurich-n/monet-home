import { useEffect, useRef, useState } from "react";
import type { HitZone, Locale, Mood } from "../engine/types";
import { t } from "../i18n";
import { MOOD_IMAGES } from "./moodImage";
import { createStrokeTracker, zoneAt } from "./petting";

export interface Heart {
  readonly id: number;
  /** ตำแหน่งเป็น % ของเวที */
  readonly x: number;
  readonly y: number;
}

interface StageProps {
  readonly mood: Mood;
  readonly lang: Locale;
  readonly hearts: readonly Heart[];
  readonly onStroke: (zone: HitZone, at: { x: number; y: number }) => void;
  readonly onActivity: () => void;
  readonly onHeartDone: (id: number) => void;
  readonly boxRef: React.RefObject<HTMLDivElement | null>;
  /** กำลังลากขนมอยู่เหนือเวที: ขึ้นกรอบเส้นประบอกว่าปล่อยตรงนี้ได้ (ไม่พึ่งสีอย่างเดียว) */
  readonly dropHint: boolean;
  /** ชั้นของเล่นที่วาดทับ (อยู่ใต้ชั้นรับ pointer) */
  readonly children?: React.ReactNode;
}

export function Stage({ mood, lang, hearts, onStroke, onActivity, onHeartDone, boxRef, dropHint, children }: StageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [overZone, setOverZone] = useState(false);
  const tracker = useRef(createStrokeTracker());
  const { src, width, height, card } = MOOD_IMAGES[mood];

  // โหลดภาพ mood อื่นล่วงหน้า (รวมราว 830 KB) ไม่งั้นลูบแล้ว mood เปลี่ยนจะเห็นภาพหายแวบหนึ่ง
  // รอจนเบราว์เซอร์ว่างหลังโหลดหน้าเสร็จ และ fetchPriority ต่ำ เพื่อไม่แย่งแบนด์วิดท์กับภาพแรก
  useEffect(() => {
    const preload = () => {
      for (const m of Object.values(MOOD_IMAGES)) {
        const img = new Image();
        img.fetchPriority = "low";
        img.src = m.src;
      }
    };
    const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(preload) : setTimeout(preload, 1));
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => window.removeEventListener("load", idle);
  }, []);

  const pettable = mood === "idle" || mood === "happy";
  // annoyed ยังรับการลากเพื่อให้ได้ line "ยังงอนอยู่นะ" (engine ล็อกการลูบเอง) แต่เคอร์เซอร์ยังเป็น not-allowed
  const strokeable = pettable || mood === "annoyed";
  // cursor ว่างนอกโซนตั้งใจ: ใน idle/happy ที่ไม่ได้ชี้โซนต้องเป็นเคอร์เซอร์ปกติ ไม่บอกว่าลูบได้หรือห้าม
  // sleeping: ลูบตรงไหนก็ปลุก (spec §3.1) จึงใช้เมาส์อุ้งเท้าทั้งเวที; mood อื่นคือ "ไม่ใช่ตอนนี้"
  const cursor =
    mood === "sleeping" || (pettable && overZone) ? "cursor-paw" : pettable ? "" : "cursor-not-allowed";

  // พิกัดเป็น % ของเวทีเสมอ ไม่ผูกกับพิกเซลของรูป (hit zone อิง head anchor)
  const toPct = (e: React.PointerEvent) => {
    const r = boxRef.current?.getBoundingClientRect();
    if (!r || r.width === 0) return null;
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    // เมาส์รับเฉพาะปุ่มหลัก; touch/pen button เป็น 0 อยู่แล้ว
    if (e.button !== 0) return;
    const p = toPct(e);
    if (!p) return;
    onActivity();
    if (mood === "sleeping") {
      onStroke("head", p);
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    tracker.current.start(strokeable ? zoneAt(p.x, p.y) : null, e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const p = toPct(e);
    if (!p) return;
    const zone = strokeable ? zoneAt(p.x, p.y) : null;
    setOverZone(pettable && zone !== null);
    if (!e.currentTarget.hasPointerCapture(e.pointerId) || !zone) {
      // ยังไม่ได้กด หรืออยู่นอกโซน: ให้ tracker รีเซ็ตระยะ
      tracker.current.move(null, e.clientX, e.clientY);
      return;
    }
    const strokes = tracker.current.move(zone, e.clientX, e.clientY);
    for (let i = 0; i < strokes; i++) onStroke(zone, p);
  };

  const stopDrag = () => tracker.current.end();

  return (
    <div
      ref={boxRef}
      className={`stage-box relative mx-auto overflow-hidden rounded-stage border-2 bg-stage shadow-sticker-lg ${dropHint ? "border-dashed border-accent outline-4 outline-accent" : "border-border"}`}
    >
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
      {/* หัวใจลอยจากจุดลูบ: wrapper จัดกึ่งกลาง ส่วน img เล่น animation (กัน transform ชนกัน) */}
      {hearts.map((h) => (
        <span
          key={h.id}
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${h.x}%`, top: `${h.y}%` }}
        >
          <img
            src="/assets/props/heart.svg"
            alt=""
            width={24}
            height={24}
            className="size-6 animate-heart-float"
            onAnimationEnd={() => onHeartDone(h.id)}
          />
        </span>
      ))}
      {children}
      {/* ชั้นรับ pointer ไม่โฟกัสได้: เส้นทางคีย์บอร์ดคือ zone chip (spec §6) */}
      <div
        className={`absolute inset-0 select-none ${cursor}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
        onPointerLeave={() => setOverZone(false)}
      />
    </div>
  );
}
