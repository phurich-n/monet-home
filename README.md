<p align="center">
  <img src="public/assets/cartoon/monet-avatar.svg" alt="โมเน่ฉบับการ์ตูน" width="120" />
</p>

<h1 align="center">🐾 Monet Home · บ้านของโมเน่ 🐾</h1>

<p align="center">
  เว็บเล็ก ๆ สไตล์ J-pop น่ารัก ๆ ที่เอาไว้อวด <b>โมเน่</b> แมวสามสีอดีตแมวจรตัวจริง<br />
  มาลูบหัว เกาคาง ป้อนขนม และเล่นของเล่นกับเธอได้เลย (แต่พุงห้ามนานนะ 😾)
</p>

<p align="center">
  <img src="public/moods/idle.webp" alt="โมเน่นั่งมองกล้อง" width="170" />
  <img src="public/moods/happy.webp" alt="โมเน่อารมณ์ดี" width="170" />
  <img src="public/moods/sleeping.webp" alt="โมเน่หลับ" width="170" />
</p>

---

## โมเน่ทำอะไรได้บ้าง

| ทำอะไร | เกิดอะไรขึ้น |
|---|---|
| 🖐️ ลูบหัว / เกาคาง | ลาก (หรือกดปุ่มโซน) ลูบสามครั้งใน 2 วินาที โมเน่จะอารมณ์ดี มีหัวใจลอยขึ้น |
| 😾 ลูบพุง | ทนได้แค่ 3–5 ครั้ง แล้วจะงอน 4 วินาที ความรักลด 5 |
| 🍬 ป้อนขนม | ลากหลอดขนมไปวางบนตัวโมเน่ (หรือกดปุ่ม) ให้ได้ 3 ครั้งต่อ 10 นาที |
| 🧶 ของเล่น | โยนปอมปอม หรือแกว่งไม้ล่อ (เปลี่ยนทิศ 3 ครั้ง = 1 แกว่ง) |
| 😴 ปล่อยไว้เฉย ๆ | 45 วินาทีแล้วหาว จากนั้นหลับ ความรักค่อย ๆ ลดลง นาทีละ 1 |
| ✨ ความรักเต็ม 100 ครั้งแรก | ประกายพุ่งออกมา แล้วโมเน่หลับพร้อมคำพูดไว้ใจ |
| 🔊 เสียงคราง | ปิดไว้เป็นค่าเริ่มต้น กดเปิดได้ จำค่าไว้ให้ |
| 🌐 ภาษา | สลับไทย / English ได้ (ค่าเริ่มต้นเป็นไทย โมเน่เรียกตัวเองว่า "ชั้น") |

ทุกอย่างใช้ได้ทั้งเมาส์ นิ้วสัมผัส และคีย์บอร์ด และเคารพ `prefers-reduced-motion`

<p align="center">
  <img src="public/moods/annoyed.webp" alt="โมเน่งอน" width="150" />
  <img src="public/moods/eating.webp" alt="โมเน่กินขนม" width="150" />
  <img src="public/moods/curious.webp" alt="โมเน่สงสัย" width="150" />
  <img src="public/moods/yawn.webp" alt="โมเน่หาว" width="150" />
</p>

## ความเป็นมา

- โมเน่คือแมวตัวจริงของเจ้าของเว็บ รูปทุกรูปของเธอเป็น **รูปถ่ายจริง** (ตัดพื้นหลังแล้ว) ไม่ใช้ AI สร้างหน้าแมว
- AI ใช้ได้เฉพาะของประกอบ (ขนม ของเล่น พื้นหลัง) และโมเน่ฉบับการ์ตูนวาดตามรูปถ่ายเป็น SVG
- รายละเอียดดูที่ [`PRODUCT.md`](PRODUCT.md) และ [`docs/spec.md`](docs/spec.md)

## เทคโนโลยี

Bun · Vite · React · TypeScript (strict) · Tailwind CSS v4 · Vitest

- ลอจิกอารมณ์และความรักของโมเน่เป็นโมดูล TypeScript ล้วน ๆ ไม่แตะ DOM (`src/engine/`) มี test ครบ และต่อกับ React ผ่านฮุกเดียว (`useMonet`)
- ดีไซน์โทเค็นอยู่ใน `@theme` ของ Tailwind ชื่อเดียวกับ [`DESIGN.md`](DESIGN.md)
- ไม่มีแบ็กเอนด์: เก็บข้อมูลใน `localStorage` คีย์ `monet:v1` (ความรัก โควตาขนม ภาษา เสียง ฯลฯ) และเว็บใช้ได้แม้ปิด storage

## เริ่มใช้งาน

ต้องมี [Bun](https://bun.sh) และ Node.js เท่านั้น

```bash
bun install            # ติดตั้ง dependency
bun run dev            # รันเว็บในเครื่อง
bun run test           # รัน test (Vitest)
bunx tsc --noEmit      # ตรวจชนิดข้อมูล
bun run build          # สร้างไฟล์สำหรับ deploy ลง dist/
bun run preview        # เปิดดูผล build
```

ตั้งค่า `SITE_URL` (เช่น `https://ชื่อเว็บของคุณ`) ตอน build เพื่อให้ `og:image` และ `og:url` เป็น URL เต็ม ดูตัวอย่างที่ [`.env.example`](.env.example)

## โครงสร้างโปรเจกต์

```text
src/engine/      ลอจิกอารมณ์ (บริสุทธิ์ ไม่มี DOM)
src/hooks/       useMonet และเสียงคราง
src/components/  เวที มิเตอร์ ฟองคำพูด ปุ่ม แกลเลอรี ฯลฯ
src/i18n/        ข้อความ th / en แบบมี type
public/moods/    รูปโมเน่ตามอารมณ์
public/photos/   รูปแกลเลอรี
public/assets/   ของประกอบ การ์ตูน เสียง
docs/            spec, ทิศทางดีไซน์, ADR, backlog
```

## เอกสารที่ควรอ่าน

| ไฟล์ | เนื้อหา |
|---|---|
| [`PRODUCT.md`](PRODUCT.md) | ทำอะไรและทำไม |
| [`docs/spec.md`](docs/spec.md) | การโต้ตอบ สถานะอารมณ์ ข้อความ การเข้าถึง |
| [`DESIGN.md`](DESIGN.md) | โทเค็น คอมโพเนนต์ ไฟล์ภาพ และรายการที่เจ้าของต้องรีวิว |
| [`GLOSSARY.md`](GLOSSARY.md) | ศัพท์ที่ใช้ในโค้ดและเอกสาร |
| [`PLAN.md`](PLAN.md) | แผนงาน และดัชนี ADR ใน [`docs/decisions/`](docs/decisions/) |
| [`CHANGELOG.md`](CHANGELOG.md) | สิ่งที่เปลี่ยนในแต่ละเวอร์ชัน |
| [`CLAUDE.md`](CLAUDE.md) | กติกาของทีม agent ที่สร้างเว็บนี้ |

## สร้างโดยทีม agent

เว็บนี้สร้างโดยทีม AI agent เล็ก ๆ ที่ทำงานต่อกันเป็นสายพาน:
นักออกแบบเกม/UX → นักออกแบบภาพ → product owner (ticket ใน Jira) → นักพัฒนา frontend → ผู้รีวิวโค้ด → ผู้ทดสอบ QA → วิศวกร release
รายละเอียดอยู่ที่ [`CLAUDE.md`](CLAUDE.md) และโฟลเดอร์ `.claude/agents/`

## ความเป็นส่วนตัวของโมเน่ 🔒

- รูปต้นฉบับอยู่ใน `references/my-cat/` ซึ่งถูก **git-ignore** และไม่ถูก deploy (`.vercelignore`)
- รูปทุกรูปที่ขึ้นเว็บถูกลบ EXIF/GPS แล้ว และรูปที่เห็นรายละเอียดส่วนตัวถูกแก้หรือครอปก่อน

## การ deploy

Deploy ผ่าน Vercel CLI: preview ก่อน แล้วขึ้น production เมื่อเจ้าของอนุมัติเท่านั้น
เวอร์ชันถูกกำหนดด้วย git tag (`vX.Y.Z`)

<p align="center">
  <img src="public/assets/props/paw.svg" alt="" width="36" />
  <br />
  ทำด้วยความรักให้โมเน่
</p>
