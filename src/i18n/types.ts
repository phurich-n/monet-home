import type { LineKey } from "../engine/types";

/** กลุ่มประโยคของหนึ่ง line (spec §5 คั่นด้วย ·) ต้องมีอย่างน้อย 1 ประโยค */
export type LineVariants = readonly [string, ...string[]];

/** คีย์มาจาก LineKey ของเอนจินที่เดียว: เพิ่ม/ลบ/เปลี่ยนชื่อฝั่งเดียวแล้ว tsc ต้อง fail (ADR-0013) */
export type LineDictionary = Readonly<Record<LineKey, LineVariants>>;
