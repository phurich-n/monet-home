# Backlog: Monet Home v1

ที่มา: `docs/spec.md` (final), `DESIGN.md`, `PLAN.md`, ADR-0006 ถึง 0013 · โปรเจกต์ Jira: **CAT** · สถานะ: **ร่างแล้ว ยังไม่ได้สร้างใน Jira** (ดูหัวข้อ "สถานะการสร้างใน Jira" ท้ายไฟล์)

กติกาที่ใช้ทุก story: ทำให้ครบ AC ด้วย mouse, touch และ keyboard ที่เกี่ยวข้อง; เคารพ `prefers-reduced-motion`; ไม่ hard-code สี/ขนาด (ใช้ token จาก `DESIGN.md`); ข้อความทุกอย่างที่ผู้เยี่ยมชมเห็นมาจาก dictionary `th`/`en` (ADR-0013); เพิ่มบรรทัดใน `CHANGELOG.md` `[Unreleased]` เมื่อมีผลที่ผู้เยี่ยมชมเห็น. ทุก story ผ่าน `bun run build`, `bun run test`, `bunx tsc --noEmit` ก่อนส่ง review.

## ลำดับการสร้าง (label `build-order-NN`)

| NN | Task | Story | Epic | Depends on |
|---|---|---|---|---|
| 01 | B1 | ตั้งโครงโปรเจกต์ ผูก token เข้า Tailwind `@theme` และหน้าเปล่าพร้อมฟอนต์ | Foundation | V2 |
| 02 | B2 | เอนจินอารมณ์ (`mood`) และความรัก (`affection`) เป็นโมดูล TS ล้วน (เสร็จแล้ว) | Play scene | spec |
| 03 | H1 | hook `useMonet` และ dictionary บรรทัดพูด (`th`/`en`) | Play scene | B1, B2 |
| 04 | B3 | เวที (`stage`) มิเตอร์ความรัก และกล่องคำพูด แสดง `idle` | Play scene | B1, H1, V3 |
| 05 | B4 | ลูบหัวและเกาคางแล้วโมเน่มีความสุข (`happy`) | Petting | B3 |
| 06 | B5 | กับดักพุง (`belly trap`) แล้วโมเน่หงุดหงิด (`annoyed`) | Petting | B4 |
| 07 | B6 | ให้ขนม (`treat`) พร้อมโควตา 3 ชิ้นต่อ 10 นาที | Feeding & Toys | B3 |
| 08 | B7 | เล่นของเล่น: ปอมปอม (`pompom`) และไม้ล่อ (`wand`) | Feeding & Toys | B3 |
| 09 | B8 | เงียบ 45 วินาทีแล้วหาวและหลับ ความรักลดลง และช่วงสูงสุด (`peak moment`) | Play scene | B3 |
| 10 | B9 | จำข้อมูลผู้เยี่ยมชม ต้อนรับกลับมา และสวิตช์เสียง | Persistence & Language | B6, B8 |
| 11 | B13 | ปุ่มสลับภาษา (`language toggle`) ไทย/อังกฤษ | Persistence & Language | B3, B9 |
| 12 | B10 | Hero, About และ footer | Page sections | B1, V3 |
| 13 | B11 | แกลเลอรี (`gallery`) และ lightbox | Page sections | B1, V5 |
| 14 | B12 | ขัดเกลา: reduced motion, a11y และประสิทธิภาพ | Polish & Accessibility | ทุก story |

Checkpoint ที่ไม่ใช่ story (ตาม `PLAN.md`): O1 หลัง B3 (owner สร้าง verification skill), Checkpoint A หลัง B5 (owner playtest กับดักพุง), Checkpoint B หลัง B9, Checkpoint C หลัง B12.

---

# Epics

| Epic | เป้าหมาย |
|---|---|
| **Foundation** | วางโครงโปรเจกต์ Bun + Vite + React + TS strict + Tailwind v4 + Vitest และผูก design token ของ `DESIGN.md` เข้ากับ `@theme` เพื่อให้ทุก story ต่อไปสร้างบนฐานเดียวกัน |
| **Play scene** | ส่วนเล่นกับโมเน่: เอนจินอารมณ์ hook `useMonet` เวที มิเตอร์ กล่องคำพูด และวงจรเงียบ/หลับ/ช่วงสูงสุด |
| **Petting** | ลูบหัว เกาคาง และกับดักพุงที่เป็นหัวใจของเกม (spec §3.1) |
| **Feeding & Toys** | ให้ขนมและเล่นปอมปอม/ไม้ล่อ พร้อม cooldown (spec §3.2, §3.3) |
| **Persistence & Language** | จำความคืบหน้าใน `localStorage` ต้อนรับผู้กลับมา สวิตช์เสียง และสลับภาษา ไทย/อังกฤษ (spec §7, §6) |
| **Page sections** | Hero, About, footer และแกลเลอรีพร้อม lightbox (spec §2) |
| **Polish & Accessibility** | reduced motion, axe, Lighthouse และเก็บรายละเอียดทั้งหน้า (spec §6) |
| **Release** | เตรียมและปล่อย `v1.0.0` ขึ้น Vercel (R1 ถึง R4 ใน `PLAN.md` ทำโดย `release-engineer`; ยังไม่มี story ใน v1 backlog นี้) |

---

# Stories

## Epic: Foundation

### B1 (build-order-01): ตั้งโครงโปรเจกต์ ผูก token เข้า Tailwind `@theme` และหน้าเปล่าพร้อมฟอนต์
**As a** นักพัฒนา (`frontend-engineer`), **I want** โปรเจกต์ที่ build ได้ พร้อม token ของ `DESIGN.md` ใน Tailwind และหน้าเปล่า, **so that** ทุก story ถัดไปใช้ชื่อ token เดียวกับดีไซน์โดยไม่ hard-code.

- Spec: `docs/spec.md` §2 (โครงหน้า), §6 (focus ring, reduced motion) · ADR-0006, 0009
- DESIGN.md: §2.1–2.6 (tokens), §2.3 (ฟอนต์), §3 Common (focus ring), §6 (`public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/og-image.jpg`)

**Acceptance Criteria**
1. Given โปรเจกต์ใหม่ When รัน `bun install` แล้ว `bun run build`, `bun run test`, `bunx tsc --noEmit` Then ทุกคำสั่งผ่าน, `bun.lock` ถูก commit และ `tsconfig` เป็น `strict`.
2. Given `src/index.css` When เปิดไฟล์ Then primitive token ทั้งหมดใน DESIGN.md §2.1 (เช่น `--color-paper`, `--color-ink`, `--color-sakura`), §2.3–2.6 (`--font-*`, `--text-*` พร้อม `--text-*--line-height`, `--spacing-tap`, `--radius-*`, `--shadow-sticker*`, `--ease-*`, `--animate-*`) ประกาศใน `@theme` ด้วยชื่อตรงกับ DESIGN.md ทุกตัว.
3. Given semantic token (`--color-bg`, `--color-surface`, `--color-text`, `--color-border`, `--color-accent`, `--color-stage`, `--color-heart`, `--color-focus`, `--color-overlay` ฯลฯ ใน §2.2) When ประกาศ Then ใช้ `@theme inline` ให้ `var()` ชี้ไป primitive ได้, และ class เช่น `bg-bg`, `text-text`, `bg-stage` ทำงาน (ตรวจด้วยหน้าตัวอย่างหรือ test ที่อ่าน CSS ที่ build).
4. Given หน้าเปล่า When เปิดในเบราว์เซอร์ Then พื้นหลัง `--color-bg` ข้อความ `--color-text`, ฟอนต์ Mali (display), IBM Plex Sans Thai (body) และ Zen Maru Gothic (deco) โหลดด้วย `font-display: swap`, preload Mali 700 และ IBM Plex Sans Thai 400/600, และตัวอักษรไทยแสดงถูกต้อง.
5. Given ปุ่มหรือลิงก์ใดๆ ที่โฟกัสด้วยคีย์บอร์ด When `:focus-visible` Then มีวงแหวน `outline: 2px solid var(--color-focus)` และ `outline-offset: 2px` ที่ระดับ global.
6. Given ผู้ใช้ตั้ง `prefers-reduced-motion: reduce` When โหลดหน้า Then ตัวแปร `--animate-*` เป็น `none` และ transition เป็น `0ms` ตาม DESIGN.md §2.6.
7. Given `index.html` When ตรวจ Then `<html lang="th">`, มี favicon/apple-touch-icon/OG image จาก `public/`, และค้นไม่พบสี hex หรือขนาด px ที่ hard-code ในไฟล์ component (`rg "#[0-9A-Fa-f]{3,6}" src` ไม่พบนอก `index.css`).

**Out of scope**: component จริงของหน้า (เวที ปุ่ม ฯลฯ), การ deploy preview (ทำโดย `release-engineer`), สลับภาษา.

---

## Epic: Play scene

### B2 (build-order-02): เอนจินอารมณ์ (`mood`) และความรัก (`affection`) เป็นโมดูล TS ล้วน
**สถานะ: เสร็จแล้ว (Done) ใน `main`** · **As a** นักพัฒนา, **I want** กฎเกมทั้งหมดอยู่ในโมดูลที่ไม่มี DOM/React และทดสอบด้วย fake timer, **so that** บั๊กเรื่องเวลาและลำดับความสำคัญถูกจับก่อนมี UI.

- Spec: §3, §4 (state machine, ลำดับความสำคัญ), §7 (รูป `monet:v1`) · ADR-0008
- DESIGN.md: ไม่ใช้
- โค้ด: `src/engine/` (`constants.ts`, `engine.ts`, `saved.ts`, `types.ts`) · commits: `0d5267a` (merge `feature/b2-mood-engine`, fast-forward) และ `09f0944` (docs: settle B2 review decisions in the spec)

**Acceptance Criteria (สรุปที่ทดสอบแล้ว, 53 tests)**
1. Given ทุก transition ใน spec §4 When ส่ง event Then ลำดับความสำคัญ `annoyed` > `eating` > `play-*` > `happy` > `curious` > `idle` ถูกต้อง, ขนมจบ `annoyed` เสมอ, และมี timer เดียวต่อ mood.
2. Given belly tolerance 3–5 When ลูบพุงเกินค่า Then `annoyed` 4 วินาที, ความรัก -5 (ไม่ได้ +1 ในจังหวะนั้น) และตัวนับรีเซ็ตเมื่อไม่ลูบพุง 6 วินาที.
3. Given ขนม When ให้ครบ 3 ชิ้นใน 10 นาที Then ชิ้นที่ 4 ถูกปฏิเสธและ `minutesUntilTreat` คืนนาทีที่เหลือ.
4. Given ไม่มี input 45 วินาที When แท็บแสดงอยู่ Then `idle` → `yawn` 2 วินาที → `sleeping`, และ timer หยุดเมื่อแท็บถูกซ่อน (event `visibility`).
5. Given ความรัก When ลดตามเวลา Then ลด 1 ต่อ 60 วินาที ไม่ต่ำกว่า 0, และ peak moment เกิดครั้งเดียวเมื่อถึง 100 ครั้งแรก.

**Out of scope**: UI, hook, การเขียน/อ่าน `localStorage` จริง (ฟังก์ชัน `parseSaved`/`serializeSaved` อยู่ในเอนจินแล้ว แต่การเรียกใช้เป็นงานของ H1).

**ข้อเสนอแนะต่อเนื่องจาก code review (ไปอยู่ใน H1 และ B9)**: `parseSaved` ต้องปัดเศษ `affection` (ดู H1 AC 6).

**Jira**: สร้างเป็น Story แล้วย้ายเป็น Done พร้อม comment ภาษาไทยชี้ไปที่ commits ข้างบน.

### H1 (build-order-03): hook `useMonet` และ dictionary บรรทัดพูด (`th`/`en`)
**As a** นักพัฒนา UI, **I want** hook เดียวที่ต่อเอนจินเข้ากับ React เวลา visibility และ storage, **so that** component ทุกตัวเป็นแค่ตัวแสดงผลและส่ง event.

- Spec: §4 (idle timer หยุดตอนแท็บซ่อน), §5 (คีย์ copy), §7 (persistence) · ADR-0007, 0008, 0013
- DESIGN.md: ไม่ใช้
- ไฟล์ที่คาดไว้: `src/hooks/useMonet.ts`, `src/i18n/th.ts`, `src/i18n/en.ts`, `src/i18n/format.ts`

**Acceptance Criteria**
1. Given hook ถูก mount When ผ่านไป Then hook ส่ง event `tick` เข้าเอนจินเป็นระยะ (ตัวแปรช่วงเวลาอยู่ในที่เดียว) เพื่อให้ timer ของ mood และ decay ทำงาน, และเลิก interval เมื่อ unmount (ไม่รั่วใน React StrictMode).
2. Given แท็บถูกซ่อนหรือแสดง When `document.visibilitychange` เกิดขึ้น Then hook ส่ง event `{ type: "visibility", hidden }` เข้าเอนจินทุกครั้ง, ตอนแท็บซ่อนไม่มีการนับเวลา idle/decay, และกลับมานับต่อจากเวลาที่เหลือ (ทดสอบด้วย fake timer และ `document.hidden` จำลอง).
3. Given `localStorage` ใช้ไม่ได้ (throw ตอนอ่านหรือเขียน เช่นโหมดส่วนตัว หรือถูกบล็อก) When hook เริ่มและบันทึก Then ทุก `getItem`/`setItem` อยู่ใน try/catch, ใช้ค่า `FIRST_VISIT` และหน้ายังเล่นได้ปกติโดยไม่มี error ใน console.
4. Given dictionary When เขียน `src/i18n/th.ts` และ `en.ts` Then ชนิดของคีย์บรรทัดพูดได้มาจาก `LineKey` ของเอนจิน (เช่น `Record<LineKey, ...>`), ไม่ประกาศรายการคีย์ซ้ำด้วยมือ, และเมื่อเพิ่ม/ลบ/เปลี่ยนชื่อ `LineKey` ฝั่งเดียว `bunx tsc --noEmit` ต้อง fail (มี test แบบ type-level หรือ `satisfies` พิสูจน์).
5. Given `th` และ `en` When เทียบกัน Then คีย์ชุดเดียวกันทุกตัว (TypeScript บังคับ), ข้อความตรงกับ spec §5 ทั้งสองภาษา, กลุ่มประโยคที่คั่นด้วย `·` เลือกด้วย `roll` ของ `Line`, และ placeholder `{n}`, `{m}`, `{v}` ถูกแทนด้วย format helper ตัวเล็ก (ไม่ใช้ไลบรารี i18n).
6. Given ไฟล์ `saved.ts` When แก้ `parseSaved` (ติดตามจาก code review ของ B2) Then ค่า `affection` ที่โหลดถูกปัดเป็นจำนวนเต็ม (`Math.round`) ก่อน clamp 0–100 และมี unit test ครอบคลุม (เช่น `20.6` → `21`, `NaN` → ค่าเริ่มต้น).
7. Given hook ถูกใช้ Then คืนค่า state ปัจจุบัน (mood, affection, line, treatsLeft, minutesUntilTreat, lang, muted) และ `dispatch` สำหรับส่ง event; component ไม่เรียกเอนจินหรือ `localStorage` ตรงๆ.

**Out of scope**: UI ใดๆ, ตรรกะ returning visitor/`lastVisit` (B9), ปุ่มสลับภาษา (B13). Hook อ่านและเขียนเฉพาะรูป `monet:v1` พื้นฐานตาม ADR-0007.

### B3 (build-order-04): เวที (`stage`) มิเตอร์ความรัก และกล่องคำพูด แสดง `idle`
**As a** ผู้เยี่ยมชม (`visitor`), **I want** เห็นโมเน่บนเวที พร้อมมิเตอร์ความรักและคำพูดของเธอ, **so that** รู้ทันทีว่าเธออยู่ที่นี่และเริ่มเล่นได้.

- Spec: §2 (play scene, mood swap), §3 (`touch-action: none`, ≤ 70vh), §4 (ตาราง mood, alt text), §6 (aria-live, `role="meter"`, alt) · ADR-0005
- DESIGN.md: §3.2 Speech bubble, §3.3 Affection meter, §3.4 Stage (anchor 50%/32%, H = 27%), §3.1 Pill button (shell ของ action bar), §4 (`public/moods/<mood-id>.webp` ขนาด 1200×1500 โปร่งใส มี head anchor ฝังในภาพแล้ว ไม่ต้องคำนวณตำแหน่ง; `play-pompom.webp` เป็น photo card วางด้วยตัวเลขใน §4), `public/assets/cartoon/monet-head.svg` (avatar), `public/assets/props/heart.svg`, `sparkle.svg`

**Acceptance Criteria**
1. Given หน้าโหลด When เลื่อนมาที่ play scene Then เห็นเวที 4:5 (`aspect-ratio: 4/5`, `max-height: 70vh`, `touch-action: none`) สี `--color-stage` ขอบหมึก 2 px และ `--shadow-sticker-lg`, แสดง `idle.webp` เต็ม `inset-0`, และ `hint` (`stage.hint`) ในกล่องคำพูดตอนเริ่ม.
2. Given mood เปลี่ยน When อัปเดต `<img>` Then ภาพเก่าถูกแทนที่ทันทีและภาพใหม่เล่น `--animate-pop` (scale 0.94 → 1, 200 ms, `transform-origin: 50% 32%`); ภายใต้ `prefers-reduced-motion` เป็นการสลับทันที; มี test ครอบ mood ทั้ง 9 ว่าโหลดไฟล์ถูกชื่อและ `play-pompom` ใช้ตำแหน่ง card จาก DESIGN.md §4.
3. Given mood ใดๆ When อ่าน alt Then alt ของ `<img>` ตรงตาราง spec §6 ตาม mood และ locale และเปลี่ยนเมื่อ mood เปลี่ยน; รูปโหลดไม่ขึ้นแสดงข้อความ `img.error`.
4. Given มิเตอร์ When ความรัก = v Then มี `role="meter"` พร้อม `aria-valuemin=0`, `aria-valuemax=100`, `aria-valuenow=v` และป้าย `meter.label` ("ความรัก {v}/100") แสดงตัวเลขด้วย (ไม่พึ่งสีอย่างเดียว); เมื่อเต็มและ peak เกิดแล้ว fill เป็น `--color-lemon` พร้อม `sparkle.svg`; ความกว้างเปลี่ยนด้วย `--duration-slow` (ทันทีเมื่อ reduced motion).
5. Given กล่องคำพูด When โมเน่พูด line ใหม่ Then ข้อความเห็นได้ (ไม่ `aria-hidden`) เล่น `--animate-bubble-in`, และมี twin ที่ซ่อนด้วยสายตา `aria-live="polite"` เขียนทีละ line ใหม่เท่านั้น.
6. Given ผู้เยี่ยมชมใช้ mobile 390×844 When เลื่อนผ่านเวที Then เลื่อนต่อได้จากบริเวณนอกเวที (เวทีสูงไม่เกิน 70vh) ไม่ติดกับดัก `touch-action: none`.

**Out of scope**: hit zone และ action bar ที่ใช้งานได้ (B4–B7), เสียง, สลับภาษา (B13; B3 ใช้ dictionary `th` เป็นค่าตั้งต้น), hero/gallery.

---

## Epic: Petting

### B4 (build-order-05): ลูบหัวและเกาคางแล้วโมเน่มีความสุข (`happy`)
**As a** ผู้เยี่ยมชม, **I want** ลูบหัวและเกาคางด้วยการลากหรือกดปุ่ม, **so that** โมเน่มีความสุขและความรักเพิ่ม.

- Spec: §3.1 (hit zones, chips, input, rules, feedback), §4 (`happy` exit), §6 (keyboard, tab order) · Glossary: ลูบ (`stroke`), จุดสัมผัส (`hit zone`), ชิปโซน (`zone chip`)
- DESIGN.md: §3.4 ตาราง hit zone `head` (x 33.8–66.2%, y 15.8–33.1%) และ `chin` (x 40.6–59.4%, y 37.4–48.2%), §3.1 pill button (secondary) สำหรับ chips, `public/assets/props/heart.svg` (หัวใจลอย), `--animate-heart-float`, `public/moods/happy.webp`

**Acceptance Criteria**
1. Given โมเน่อยู่ใน `idle` หรือ `happy` When ลาก (mouse/touch) ผ่านโซน `head` หรือ `chin` ครบ 40 px ของระยะลากในโซนเดียว Then นับเป็น 1 ลูบ (`stroke`) ความรัก +1; ช่องว่างระหว่างโซนไม่นับ; เคอร์เซอร์เป็นรูปอุ้งเท้าเมื่อชี้โซน และ "ไม่ใช่ตอนนี้" ใน mood อื่น.
2. Given ลูบหัวหรือคางครบ 3 ครั้งใน 2 วินาที When ลูบครั้งที่ 3 Then mood เป็น `happy`; ลูบต่อเนื่องคง `happy` และรีเฟรช timer; ไม่ลูบ 3 วินาทีกลับ `idle`.
3. Given action bar When ดู Then มี zone chip 3 ปุ่ม (`zone.head`, `zone.chin`, `zone.belly`) ขนาดอย่างน้อย 44×44 px เห็นตลอดทุกอุปกรณ์; แตะ/คลิก = 1 ลูบ.
4. Given โฟกัสที่ zone chip When กด Enter หรือ Space Then = 1 ลูบ; การกดค้าง (auto-repeat) ไม่นับซ้ำ; ลำดับ Tab เป็น chips → treat → pompom → wand → sound ตาม spec §6.
5. Given ลูบสำเร็จ When มี burst Then กล่องคำพูดแสดง line (`happy.pet`) ไม่เกิน 1 line ต่อ 1.5 วินาที, หัวใจลอยจากจุดลูบ (ไม่แสดงเมื่อ reduced motion).
6. Given โมเน่อยู่ใน `sleeping` When ลูบที่ใดก็ได้บนเวที Then เธอตื่น (`woken` → `curious` → `idle` ตามเอนจิน); mood อื่นๆ (`eating`, `play-*`, `annoyed`) เพิกเฉยการลูบ.

**Out of scope**: โซน `belly` และ belly trap (B5), เสียง purr (B9), ขนมและของเล่น. ลูบด้วยการลากขณะถือขนมหรือไม้ล่อไม่นับเป็นลูบ.

### B5 (build-order-06): กับดักพุง (`belly trap`) แล้วโมเน่หงุดหงิด (`annoyed`)
**As a** ผู้เยี่ยมชม, **I want** ลูบพุงได้นิดหน่อยก่อนที่เธอจะคว้ามือ, **so that** ได้เจอพฤติกรรมจริงของโมเน่ที่ชอบนอนหงายแต่ห้ามลูบพุงนาน.

- Spec: §3.1 rules (belly), §4 (`annoyed` 4 s), §5 (`happy.belly`, `annoyed`, `annoyed.locked`) · Glossary: กับดักพุง (`belly trap`), ความทนพุง (`belly tolerance`)
- DESIGN.md: §3.4 hit zone `belly` (tuned: x 33.8–77.0%, y 51.4–75.2%), `public/moods/annoyed.webp`, §3.1 pill button, ค่าคงที่ในเอนจิน `CONSTANTS` (ห้ามฝังตัวเลขใน component)

**Acceptance Criteria**
1. Given ความทนพุงสุ่ม 3–5 ต่อ visit (ซ่อนจากผู้เยี่ยมชม) When ลูบพุงไม่เกินค่า Then โมเน่เป็น `happy` ความรัก +1 และพูด line `happy.belly`.
2. Given ลูบพุงเกินค่าที่ทนได้ (ทั้งลากและ chip `zone.belly`) When ครั้งที่เกิน Then เป็น `annoyed` 4 วินาที ความรัก -5 (ครั้งที่เกินไม่ได้ +1) และพูด line `annoyed`.
3. Given `annoyed` When ลูบอีก Then ล็อกการลูบ ไม่เปลี่ยนความรัก และพูด `annoyed.locked` ("ยังงอนอยู่นะ"); ครบ 4 วินาทีกลับ `idle`.
4. Given ลูบพุงแล้วหยุด When ไม่ลูบพุง 6 วินาที Then ตัวนับพุงรีเซ็ต.
5. Given ผู้เยี่ยมชมใช้แป้นพิมพ์ When ใช้ chip `zone.belly` ด้วย Enter/Space Then ได้ผลเหมือนการลาก (กดค้างไม่นับซ้ำ).
6. Given รูป `annoyed.webp` When แสดง Then alt ตรง spec §6 และไม่มีส่วนที่ตัดผิดตำแหน่งบนเวที (ตรวจที่ 390×844 และ desktop).

**Out of scope**: การจูนตัวเลขความทนพุง (Checkpoint A: owner playtest แล้วแก้ที่ `CONSTANTS`), เสียง, ขนมที่ปลดโกรธ (B6).

---

## Epic: Feeding & Toys

### B6 (build-order-07): ให้ขนม (`treat`) พร้อมโควตา 3 ชิ้นต่อ 10 นาที
**As a** ผู้เยี่ยมชม, **I want** ลากขนมไปที่เวทีหรือกดปุ่มให้ขนม, **so that** โมเน่กินอย่างมีความสุข.

- Spec: §3.2, §4 (`eating` 3 s → `happy` 3 s), §5 (`eating`, `feed.empty`, `btn.treat`, `btn.treat.disabled`) · Glossary: ขนม (`treat`)
- DESIGN.md: §3.1 pill button primary + `public/assets/props/treat-tube.svg` (24 px ในปุ่ม), disabled state, `public/moods/eating.webp`, `public/moods/happy.webp`

**Acceptance Criteria**
1. Given ขนมเหลือ When กดปุ่ม (คลิก/แตะ/Enter/Space) หรือลากหลอดขนมมาปล่อยบนเวที Then `eating` 3 วินาที → `happy` 3 วินาที → `idle`, ความรัก +3, line `eating`.
2. Given ปุ่มขนม When ดู Then ป้ายแสดงจำนวนที่เหลือ (`btn.treat`: "ขนม 3") และมีไอคอน `treat-tube.svg`.
3. Given ให้ขนมครบ 3 ชิ้นใน 10 นาที (เวลาจริง) When ครบโควตา Then ปุ่ม disabled พร้อมป้าย `btn.treat.disabled` ("ขนมหมด อีก {m} นาที", อ่านได้ชัด ไม่พึ่งสีอย่างเดียว) และกล่องคำพูดพูด `feed.empty`.
4. Given โมเน่อยู่ `annoyed` When ให้ขนม Then ความโกรธจบทันทีและเป็น `eating`; Given `sleeping` When ให้ขนม Then ตื่นตรงเข้า `eating`; Given `eating` หรือ `play-*` When ให้ขนม Then เพิกเฉย.
5. Given ผู้เยี่ยมชมลากขนมหรือใช้ปุ่ม When ใช้ mouse, touch (390×844) และ keyboard Then ทั้งสามทางได้ผลเท่ากัน; ลากขนมไม่นับเป็นลูบ.

**Out of scope**: เก็บ timestamp ขนมใน `localStorage` ข้ามการรีโหลด (B9), เสียง.

### B7 (build-order-08): เล่นของเล่น: ปอมปอม (`pompom`) และไม้ล่อ (`wand`)
**As a** ผู้เยี่ยมชม, **I want** โยนปอมปอมและแกว่งไม้ล่อ, **so that** โมเน่ซนและเล่นด้วย.

- Spec: §3.3, §4 (`curious`, `play-pompom`, `play-wand`), §5 (`curious`, `play-pompom`, `play-wand`, `btn.pompom`, `btn.wand`) · Glossary: ของเล่น (`toy`), แกว่ง (`wiggle`)
- DESIGN.md: §3.1 pill button secondary, §4 (`play-pompom` photo card: `left: 7.0%; top: 1.9%; width: 86.0%`, `play-wand` หมุน 135° มาในไฟล์แล้ว), `public/assets/props/pompom.svg`, `wand.svg`, `motion-lines.svg`, `public/moods/curious.webp`, `play-pompom.webp`, `play-wand.webp`

**Acceptance Criteria**
1. Given `idle`, `happy` หรือ `curious` When กดปุ่ม `btn.pompom` (คลิก/แตะ/Enter/Space) Then ปอมปอมโค้งออกนอกเวที → `curious` 1 วินาที → `play-pompom` 3 วินาที → `idle`, ความรัก +2; ภายใต้ reduced motion ไม่แสดงการโค้ง ไปที่ mood ถัดไปทันที.
2. Given ปุ่ม `btn.wand` When กดด้วย tap/click หรือ Enter/Space Then นับเป็น 1 wiggle → `play-wand` 3 วินาที → `idle`, ความรัก +2, วาด `wand.svg` ทับบนเวที.
3. Given ผู้เยี่ยมชมลากไม้ล่อข้ามเวที When เปลี่ยนทิศ 3 ครั้ง Then นับเป็น 1 wiggle (ค่าจาก `CONSTANTS.wiggleDirectionChanges`).
4. Given ของเล่นชิ้นใดถูกใช้ When ใช้ซ้ำภายใน 1.5 วินาที Then เพิกเฉย (cooldown ต่อของเล่นแต่ละชิ้น) ไม่มีภาพกะพริบ.
5. Given โมเน่ `sleeping` When ใช้ของเล่น Then การใช้ครั้งแรกปลุกเธอ; Given `annoyed`/`eating` Then เพิกเฉย.

**Out of scope**: เสียง, ของเล่นหรือขนมเพิ่ม (spec §8).

### B8 (build-order-09): เงียบ 45 วินาทีแล้วหาวและหลับ ความรักลดลง และช่วงสูงสุด (`peak moment`)
**As a** ผู้เยี่ยมชม, **I want** เห็นโมเน่ง่วงเมื่อเงียบไปนาน และหลับอย่างไว้ใจเมื่อความรักเต็ม, **so that** จบการเล่นด้วยความรู้สึกอบอุ่น.

- Spec: §4 (`yawn`, `sleeping`, ลำดับ transition, idle line trigger, affection meter, peak), §5 (`yawn`, `sleeping`, `woken`, `peak`, `idle`) · Glossary: ความรัก (`affection`), ช่วงสูงสุด (`peak moment`)
- DESIGN.md: §3.3 meter ตอนเต็ม (`--color-lemon` + `sparkle.svg`), `public/moods/yawn.webp`, `sleeping.webp`, `--animate-pop`

**Acceptance Criteria**
1. Given ไม่มี input 45 วินาที ขณะแท็บแสดง When ครบเวลา Then `yawn` 2 วินาที (line `yawn`) → `sleeping` (line `sleeping`); เวลานับหยุดขณะแท็บซ่อน.
2. Given `sleeping` When มี input แรก (ลูบ ขนม ของเล่น หรือแตะเวที) Then `curious` 1.5 วินาที → `idle` พร้อม line `woken`.
3. Given ไม่มี input ขณะแท็บแสดง When ผ่านไป 60 วินาที Then ความรักลด 1 ไม่ต่ำกว่า 0 และมิเตอร์/ค่า `aria-valuenow` อัปเดต.
4. Given ความรักถึง 100 ครั้งแรก When ถึง Then เข้า `sleeping` ทันทีพร้อม line `peak` ("ชั้นไว้ใจเธอแล้ว ขอนอนตรงนี้นะ") มิเตอร์เป็นหัวใจเต็ม (lemon + sparkle); ครั้งต่อไปที่ถึง 100 ไม่ซ้ำ (เป็นแค่เพดาน).
5. Given โมเน่กลับเข้า `idle` จาก mood อื่น When กลับมา Then พูด line `idle` สุ่มในกลุ่ม ไม่พูดตอนโหลดครั้งแรก.

**Out of scope**: บันทึก `peakSeen` ข้ามการรีโหลด (B9), ภาพเคลื่อนไหวหายใจ (spec §8).

---

## Epic: Persistence & Language

### B9 (build-order-10): จำข้อมูลผู้เยี่ยมชม ต้อนรับกลับมา และสวิตช์เสียง
**As a** ผู้เยี่ยมชมที่กลับมา, **I want** โมเน่จำความรัก ขนมที่ให้ไป และทักทายฉัน, **so that** การกลับมาเล่นมีความหมาย.

- Spec: §7 (persistence, `lastVisit`, returning visitor), §6 (sound muted by default), §3.1 (purr), §5 (`welcome.back`, `btn.sound.on`/`btn.sound.off`) · ADR-0007 · Glossary: ผู้เยี่ยมชมที่กลับมา (`returning visitor`)
- DESIGN.md: §3.1 pill button variant icon (ปุ่มเสียง 44×44), ไอคอนเสียง (ใช้ `public/assets/props/` หากไม่มี ให้ใช้ SVG อินไลน์ตาม token)

**Acceptance Criteria**
1. Given ผู้เยี่ยมชม When ความรัก ขนม (`treatTimestamps`) หรือ `peakSeen` เปลี่ยน Then บันทึกลง `monet:v1` (รูป `{ affection, treatTimestamps, muted, peakSeen, lastVisit, lang }`) และโหลดคืนในการเปิดครั้งถัดไป; โควตาขนมข้ามการรีโหลดได้.
2. Given `localStorage` ถูกบล็อกหรือ JSON พัง When เปิดหน้า Then หน้าเล่นได้ด้วยค่าเริ่มต้น ไม่มี error (ตรวจโดยจำลอง `localStorage` ที่ throw).
3. Given `lastVisit` เกิน 1 ชั่วโมงก่อนเริ่ม visit ใหม่ When เปิดหน้า Then `curious` แล้วพูด `welcome.back`; อ่าน `lastVisit` ก่อนการบันทึกครั้งแรกของ visit; รีโหลดภายใน 1 ชั่วโมงไม่ทักทาย; `lastVisit` อัปเดตจาก input ล่าสุดหรือตอนซ่อนหน้า.
4. Given ปุ่มเสียง When เปิดหน้าครั้งแรก Then ปิดเสียงเป็นค่าตั้งต้น ไม่มีเสียงเล่นเอง; ปุ่มใช้ป้าย `btn.sound.on`/`btn.sound.off`, ทำงานด้วย mouse/touch/keyboard, ค่าถูกบันทึก; เมื่อเปิดเสียง การลูบสำเร็จเล่นเสียง purr.
5. Given belly tolerance และ mood When รีโหลด Then เริ่มใหม่ทุก visit (ไม่ถูกบันทึก).

**Out of scope**: บันทึก `lang` จากปุ่มสลับภาษา (B13; โครงสร้างใน `saved.ts` รองรับอยู่แล้ว), ไฟล์เสียงใหม่นอกเหนือจาก purr, haptics.

**หมายเหตุ**: ไฟล์เสียง purr ยังไม่มีใน `DESIGN.md` — ถ้าไม่มีไฟล์ให้ `frontend-engineer` แจ้ง lead ก่อน (ไม่สร้างเสียงเอง).

### B13 (build-order-11): ปุ่มสลับภาษา (`language toggle`) ไทย/อังกฤษ
**As a** ผู้เยี่ยมชมที่อ่านอังกฤษ, **I want** สลับภาษาได้ด้วยปุ่มเดียว, **so that** เข้าใจคำพูดและปุ่มทั้งหมด.

- Spec: §2 (ตำแหน่งปุ่ม), §5 (`btn.lang`, `btn.lang.aria` และ copy ทั้งสองภาษา), §6 (language toggle, screen readers), §7 (`lang`) · ADR-0013 · Glossary: ภาษา (`locale`), ปุ่มสลับภาษา (`language toggle`)
- DESIGN.md: §3.6 Language toggle (secondary pill, `--text-small`/600, ขั้นต่ำ 44 px)

**Acceptance Criteria**
1. Given เปิดครั้งแรก When โหลด Then ภาษาเป็นไทย และ `<html lang="th">`; ไม่ตรวจภาษาเบราว์เซอร์.
2. Given ปุ่มอยู่มุมขวาบนของ hero (ไม่ sticky) When ดูหน้าไทย Then ป้ายเห็นเป็น "English" ชื่อที่เข้าถึงได้ "Switch to English" และปุ่มมี `lang="en"`; หน้าอังกฤษแสดง "ไทย" ชื่อ "เปลี่ยนเป็นภาษาไทย" `lang="th"`; ไม่มี `aria-pressed`.
3. Given กดปุ่ม (คลิก/แตะ/Enter/Space) When สลับ Then copy ทั้งหมด alt text ป้ายมิเตอร์ ปุ่ม และ `<html lang>` เปลี่ยนในที่เดิม ไม่รีโหลด ไม่กระโดดเลื่อน โฟกัสคงอยู่ที่ปุ่ม; mood ความรัก timer และจำนวนขนมไม่เปลี่ยน.
4. Given live region When สลับภาษา Then ไม่ประกาศ line ใหม่ (live region ถูกล้าง ไม่เขียนใหม่) แต่กล่องคำพูดที่มองเห็นแสดง line ปัจจุบันในภาษาใหม่; line ถัดไปประกาศตามปกติในภาษาใหม่.
5. Given ผู้เยี่ยมชมเลือกอังกฤษ When รีโหลด Then ภาษาที่บันทึกใน `monet:v1.lang` ถูกใช้ก่อน render ครั้งแรก (รวม `<html lang>`) ไม่กระพริบภาษาไทยก่อน; ค่า `lang` ผิดหรือหาย → `th`.
6. Given สองภาษา When ตรวจ layout ที่ 390 px Then ข้อความภาษาที่ยาวกว่าไม่ล้นปุ่ม pill หรือกล่องคำพูด.

**Out of scope**: auto-detect ภาษาเบราว์เซอร์, locale ใน URL/`hreflang`, ภาษาที่สาม (spec §8).

---

## Epic: Page sections

### B10 (build-order-12): Hero, About และ footer
**As a** ผู้เยี่ยมชม, **I want** เห็นโมเน่ทันทีที่เปิดและอ่านเรื่องราวของเธอ, **so that** รู้จักเธอก่อนเริ่มเล่น.

- Spec: §2 (hero, about, footer), §5 (`hero.title`, `hero.sub`, `hero.cta`, `about.title`, `about.body`)
- DESIGN.md: §3.9 Hero block (ชื่อ `--text-hero`, แถบ `--color-highlight`, `モネ` ด้วย `--font-deco` สี `--color-caramel-deep` และ `aria-hidden`), §3.1 pill primary (CTA), §3.8 Doodles (`sparkle.svg`, `paw.svg`), §2.4 (`--spacing-section`), `public/moods/idle.webp` บนแผงสี `--color-stage`

**Acceptance Criteria**
1. Given หน้าโหลด When ดู hero Then เห็นชื่อ, `hero.sub`, ภาพ `idle.webp` บนแผงสี sakura (`--radius-stage`, ขอบหมึก, `--shadow-sticker-lg`) และปุ่ม CTA `hero.cta` ที่ขนาด ≥ 44 px.
2. Given กด CTA (คลิก/แตะ/Enter/Space) When Then หน้าเลื่อนไป play scene (เลื่อนทันทีเมื่อ reduced motion) และโฟกัสไม่หลุด.
3. Given ภาพ hero When ตรวจ HTML Then มี `fetchpriority="high"`, ระบุ `width`/`height` กัน CLS, และไม่ lazy-load.
4. Given ส่วน About When ดู Then แสดง `about.title` และ `about.body` ทั้งสองภาษา (ผ่าน dictionary) ในการ์ด `--radius-card`; ส่วนระหว่าง section ใช้ `--spacing-section`.
5. Given footer When ดู Then มีข้อความบรรทัดเดียว พร้อม `paw.svg` (ตกแต่ง `aria-hidden`, `alt=""`) และไม่มีลิงก์.
6. Given การอ่านด้วย screen reader When ผ่าน hero Then ลำดับหัวข้อถูกต้อง (`h1` หนึ่งตัว) และ `モネ` ไม่ถูกอ่าน.

**Out of scope**: ปุ่มสลับภาษาจริง (B13 วางตำแหน่ง; B10 เว้นที่มุมขวาบน), gallery.

### B11 (build-order-13): แกลเลอรี (`gallery`) และ lightbox
**As a** ผู้เยี่ยมชม, **I want** ดูรูปโมเน่ทั้ง 11 รูปและขยายดู, **so that** เห็นเธอในอีกหลายมุม.

- Spec: §2 (gallery), §6 (lightbox, alt text รูปแกลเลอรี), §5 (`gallery.title`, `img.error`)
- DESIGN.md: §3.5 Gallery card, §3.7 Lightbox, §6 Assets (`public/photos/monet-*.webp` ทั้ง 11 ไฟล์; ตารางจับคู่ชื่อไฟล์กับ alt ใน spec §6 อยู่ท้าย §6), `--color-overlay`

**Acceptance Criteria**
1. Given หน้าโหลด When ดู gallery Then แสดงรูป 11 รูปจาก `public/photos/` เป็นกริด 2 คอลัมน์บนมือถือ 3 คอลัมน์ที่ ≥ 768 px พร้อม alt ตามตาราง spec §6 ตามภาษา, ไม่ crop ใบหน้า, รูปที่อยู่นอกจอใช้ `loading="lazy"`.
2. Given การ์ดรูปเป็น `<button>` When hover/focus/active Then ตามสถานะใน DESIGN.md §3.5 (ไม่ขยับเมื่อ reduced motion).
3. Given คลิก/แตะ/Enter/Space ที่รูป When เปิด Then lightbox แสดงภาพ (≤ 90vw × 85vh) พร้อมตัวนับ ("3 / 11"), ปุ่มปิด, ก่อนหน้า/ถัดไป ≥ 44×44 px, `role="dialog"` พร้อมชื่อ.
4. Given lightbox เปิด When กด Esc Then ปิดและโฟกัสกลับที่ภาพย่อที่เปิดมา; ปุ่ม ←/→ เลื่อนรูป; ปัดซ้าย/ขวาบนมือถือเลื่อนรูป; ลูกศรสุดทางเป็น `aria-disabled`.
5. Given lightbox เปิด When กด Tab Then โฟกัสวนอยู่ใน dialog (focus trap) และหน้าด้านหลังเลื่อนไม่ได้.
6. Given รูปโหลดไม่สำเร็จ When Then แสดง `img.error` แทน.

**Out of scope**: การแก้ไขรูป (ทำเสร็จแล้วใน V5), การแชร์, วิดีโอ (spec §8).

---

## Epic: Polish & Accessibility

### B12 (build-order-14): ขัดเกลา: reduced motion, a11y และประสิทธิภาพ
**As a** ผู้เยี่ยมชมทุกคน, **I want** เว็บที่เร็วและใช้ได้กับทุกอุปกรณ์เสริม, **so that** ทุกคนเล่นกับโมเน่ได้.

- Spec: §6 (ทั้งหมด), §2, PLAN risks (ฟอนต์, `touch-action`)
- DESIGN.md: §2.6 Motion (reduced motion), §2.1 (คู่สี contrast), §3 Common

**Acceptance Criteria**
1. Given `prefers-reduced-motion: reduce` When ทดลองทุก interaction Then การสลับ mood เป็นทันที ไม่มีหัวใจลอย ไม่มีการโค้งของปอมปอม และ hover/active ไม่มี transform.
2. Given axe-core รันบนทุกสถานะหลัก (โหลด, ลูบ, lightbox เปิด, สองภาษา) When สรุป Then ไม่มีปัญหาระดับ serious หรือ critical.
3. Given Lighthouse มือถือบนหน้า production build When วัด Then LCP < 2.5 วินาที และ CLS < 0.1; ฟอนต์ถูก subset/preload ตาม `DESIGN.md` §2.3.
4. Given ผู้ใช้คีย์บอร์ดล้วน When เล่นทั้งวงจร (ลูบ ขนม ปอมปอม ไม้ล่อ เสียง สลับภาษา gallery) Then ทำได้ครบ ลำดับ Tab ตาม spec §6 และ focus ring เห็นชัดทุกที่.
5. Given หน้าจอ 390×844 When เลื่อนผ่านเวทีและใช้ทุกปุ่ม Then ไม่ติดกับดักการเลื่อน เป้าสัมผัสทุกจุด ≥ 44 px ไม่มีเลื่อนแนวนอน.
6. Given `CHANGELOG.md` When ตรวจ Then `[Unreleased]` ครบทุก story ที่ผู้เยี่ยมชมเห็น และในบิลด์ `dist/` ไม่มี metadata EXIF/GPS และไม่มี `references/`.

**Out of scope**: ฟีเจอร์ใหม่, ปล่อยขึ้น production (Epic Release).

---

## สถานะการสร้างใน Jira

- **ยังไม่ได้สร้าง**: site เดียวที่เข้าถึงได้ไม่มี project key **CAT** (มีเพียง `KAN`, `MDP`, `SAM1` ซึ่งเป็นโปรเจกต์อื่น). ไม่เดาและไม่สร้าง project เอง รอ lead/owner สร้าง project CAT (หรือระบุ key ที่ถูกต้อง) แล้วจึงสร้าง Epic และ Story ตามไฟล์นี้.
- เมื่อสร้างได้: Epic ก่อน แล้ว Story ที่มี `parent` = Epic, ใส่ label `build-order-NN`, B2 ย้ายเป็น Done พร้อม comment ภาษาไทยชี้ไป `0d5267a` และ `09f0944`.
- ตาราง task ใน `PLAN.md` ยังไม่ได้ใส่ Jira keys เพราะยังไม่มี key.
