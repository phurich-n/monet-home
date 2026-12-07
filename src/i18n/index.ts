import type { Line, Locale } from "../engine/types";
import { en } from "./en";
import { format, resolveLine } from "./format";
import { th } from "./th";
import { uiEn, uiTh } from "./ui";
import type { UiKey } from "./ui";

export type { UiKey } from "./ui";

// component เรียกผ่านสองฟังก์ชันนี้เท่านั้น ไม่ import th/en ตรงๆ (ADR-0013)
const lines = { th, en } as const satisfies Record<Locale, typeof th>;
const ui = { th: uiTh, en: uiEn } as const satisfies Record<Locale, typeof uiTh>;

export function t(lang: Locale, key: UiKey, values?: Readonly<Record<string, string | number>>): string {
  const text = ui[lang][key];
  return values ? format(text, values) : text;
}

export const lineText = (lang: Locale, line: Line): string => resolveLine(lines[lang], line);
