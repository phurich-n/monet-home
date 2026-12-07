import type { Line } from "../engine/types";
import type { LineDictionary, LineVariants } from "./types";

/** เลือกประโยคในกลุ่มด้วย roll [0, 1) ของเอนจิน; roll นอกช่วงถูกบีบกลับเข้าช่วง */
export function pickVariant(variants: LineVariants, roll: number): string {
  const i = Math.min(variants.length - 1, Math.max(0, Math.floor(roll * variants.length)));
  return variants[i] ?? variants[0];
}

export const resolveLine = (dict: LineDictionary, line: Line): string =>
  pickVariant(dict[line.key], line.roll);

/** แทน {n} {m} {v}; placeholder ที่ไม่มีค่าให้แทนปล่อยไว้ตามเดิม จะได้เห็นความผิดพลาดชัด */
export function format(
  template: string,
  values: Readonly<Record<string, string | number>>,
): string {
  return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in values ? String(values[name]) : whole,
  );
}
