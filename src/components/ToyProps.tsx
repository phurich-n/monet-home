import type { Line, Mood } from "../engine/types";

interface ToyPropsProps {
  readonly mood: Mood;
  readonly line: Line | null;
}

/**
 * ของเล่นที่วาดทับบนเวที (DESIGN.md §3.4 toy prop layer)
 * ปอมปอมโค้ง: ใช้ mood curious + line "curious" เป็นสัญญาณ (เฉพาะตอนเอนจินรับการโยนจริง
 * ถูก cooldown/ไม่รับ จะไม่มี line ใหม่ จึงไม่โค้งโดยไม่ต้องเก็บ cooldown ซ้ำฝั่ง UI)
 */
export function ToyProps({ mood, line }: ToyPropsProps) {
  const arc = mood === "curious" && line?.key === "curious";
  return (
    <>
      {arc && (
        // key = id ของ line ให้โยนซ้ำแล้วเล่นโค้งใหม่; hidden เมื่อ reduced motion (ไม่แสดงการโค้ง)
        <span
          key={line?.id}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-4 hidden size-12 animate-pompom-arc motion-safe:block"
        >
          <img src="/assets/props/pompom.svg" alt="" width={120} height={120} className="size-full" />
          <img
            src="/assets/props/motion-lines.svg"
            alt=""
            width={64}
            height={64}
            className="absolute -top-4 -left-6 size-10"
          />
        </span>
      )}
      {mood === "play-wand" && (
        <img
          aria-hidden="true"
          src="/assets/props/wand.svg"
          alt=""
          width={300}
          height={270}
          className="pointer-events-none absolute right-4 bottom-4 h-auto w-2/5"
        />
      )}
    </>
  );
}
