import type { Mood } from "../engine/types";
import type { PhotoId } from "../gallery/gallery";

/** alt ของ mood image ต่อ mood (spec §6) คีย์ตามรายการ Mood ของเอนจินที่เดียว */
export type MoodAltKey = `mood.alt.${Mood}`;

/** alt ของรูปแกลเลอรี (spec §6 ตารางท้ายหัวข้อ) */
export type GalleryAltKey = `gallery.alt.${PhotoId}`;

/** คีย์ข้อความ UI ตาม spec §5/§6; เพิ่ม/ลบฝั่งเดียวแล้ว tsc ต้อง fail (ADR-0013) */
export type UiKey =
  | "hero.title"
  | "hero.sub"
  | "hero.cta"
  | "meta.title"
  | "meta.description"
  | "stage.hint"
  | "btn.treat"
  | "btn.treat.disabled"
  | "btn.pompom"
  | "btn.wand"
  | "btn.sound.on"
  | "btn.sound.off"
  | "btn.lang"
  | "btn.lang.aria"
  | "zone.head"
  | "zone.chin"
  | "zone.belly"
  | "meter.label"
  | "play.title"
  | "gallery.title"
  | "about.title"
  | "about.body"
  | "footer.line"
  | "img.error"
  | "lightbox.close"
  | "lightbox.prev"
  | "lightbox.next"
  | MoodAltKey
  | GalleryAltKey;

export type UiDictionary = Readonly<Record<UiKey, string>>;

// ข้อความจาก spec §5 และ §6 (final copy) ห้ามแก้ที่นี่โดยไม่แก้ spec ก่อน
export const uiTh: UiDictionary = {
  "hero.title": "โมเน่",
  "hero.sub": "แมวสามสีอดีตแมวจร ตอนนี้เป็นเจ้าของบ้านแล้ว",
  "hero.cta": "มาเล่นกับโมเน่",
  "meta.title": "โมเน่ | แมวสามสีอดีตแมวจร",
  "meta.description": "แมวสามสีอดีตแมวจร ตอนนี้เป็นเจ้าของบ้านแล้ว มาเล่นกับโมเน่",
  "stage.hint": "ลูบหัว เกาคาง ให้ขนม หรือโยนของเล่นก็ได้นะ",
  "btn.treat": "ขนม {n}",
  "btn.treat.disabled": "ขนมหมด อีก {m} นาที",
  "btn.pompom": "โยนปอมปอม",
  "btn.wand": "แกว่งไม้ล่อ",
  "btn.sound.on": "เปิดเสียง",
  "btn.sound.off": "ปิดเสียง",
  "btn.lang": "English",
  "btn.lang.aria": "Switch to English",
  "zone.head": "ลูบหัว",
  "zone.chin": "เกาคาง",
  "zone.belly": "ลูบพุง",
  "meter.label": "ความรัก {v}/100",
  "play.title": "เล่นกับโมเน่",
  "gallery.title": "อัลบั้มโมเน่",
  "about.title": "รู้จักโมเน่",
  "about.body":
    "เคยเป็นแมวจร ตอนนี้ซน ขี้อ้อน และชอบนอนหงาย ชอบขนมแมวเลียที่สุด ชอบให้ลูบหัวกับเกาคาง แต่พุงห้ามนานนะ",
  "footer.line": "ทำด้วยความรักให้โมเน่",
  "img.error": "โหลดรูปไม่ขึ้น ลองรีเฟรชอีกที",
  "lightbox.close": "ปิด",
  "lightbox.prev": "รูปก่อนหน้า",
  "lightbox.next": "รูปถัดไป",
  "gallery.alt.shelf-sitting": "โมเน่ แมวสามสีกระดองเต่า นั่งบนชั้นสีขาว มองกล้อง",
  "gallery.alt.shelf-grooming": "โมเน่หลับตา เลียอุ้งเท้าบนชั้นสีขาว",
  "gallery.alt.sofa-yawn": "โมเน่หาวสุดปากพร้อมยืดตัวบนโซฟาสีเทา",
  "gallery.alt.sofa-licking-nose": "โมเน่แลบลิ้นเลียจมูก ตาหรี่ หลังกินขนม",
  "gallery.alt.cushion-curious": "โมเน่ตาโต รูม่านตาขยาย มองขึ้นมาอย่างสงสัย",
  "gallery.alt.floor-pompom": "โมเน่คาบปอมปอมสีเหลือง เดินบนพื้นไม้",
  "gallery.alt.bed-wand-play": "โมเน่นอนหงายบนเตียงสีฟ้า กางเล็บตะปบไม้ล่อ",
  "gallery.alt.bed-sleeping": "โมเน่นอนขดหลับบนเตียงผ้าปูสีฟ้า",
  "gallery.alt.table-sitting": "โมเน่นั่งตัวตรงบนโต๊ะไม้หน้าทีวี",
  "gallery.alt.floor-bandana": "โมเน่ใส่ผ้าพันคอสีแดงลายแมว นั่งบนพื้นไม้",
  "gallery.alt.floor-carrier": "โมเน่นอนบนพื้นไม้ข้างกระเป๋าใส่แมว มีปอมปอมสีเขียวอยู่ข้างหน้า",
  "mood.alt.idle": "โมเน่ แมวสามสีกระดองเต่า นั่งตัวตรง มองมาที่เรา",
  "mood.alt.happy": "โมเน่หลับตา เลียอุ้งเท้าอย่างสบายใจ",
  "mood.alt.annoyed": "โมเน่อ้าปากกว้าง ยื่นอุ้งเท้ามาจะคว้ามือ ไม่พอใจ",
  "mood.alt.eating": "โมเน่แลบลิ้นเลียจมูก ตาหรี่ หลังกินขนม",
  "mood.alt.curious": "โมเน่ตาโต รูม่านตาขยาย มองขึ้นมาอย่างสงสัย",
  "mood.alt.play-pompom": "โมเน่คาบปอมปอมสีเหลืองกลับมา",
  "mood.alt.play-wand": "โมเน่นอนหงาย กางเล็บตะปบไม้ล่อ",
  "mood.alt.yawn": "โมเน่หาวสุดปากพร้อมยืดตัว",
  "mood.alt.sleeping": "โมเน่นอนขดหลับ",
};

export const uiEn: UiDictionary = {
  "hero.title": "Monet",
  "hero.sub": "A tortie ex-stray who now runs the house",
  "hero.cta": "Play with Monet",
  "meta.title": "Monet | A tortie ex-stray",
  "meta.description": "A tortie ex-stray who now runs the house. Play with Monet",
  "stage.hint": "Head and chin, please. Or a treat. Or a toy.",
  "btn.treat": "Treat ({n} left)",
  "btn.treat.disabled": "No treats. Back in {m} min",
  "btn.pompom": "Toss pompom",
  "btn.wand": "Wiggle wand",
  "btn.sound.on": "Turn sound on",
  "btn.sound.off": "Turn sound off",
  "btn.lang": "ไทย",
  "btn.lang.aria": "เปลี่ยนเป็นภาษาไทย",
  "zone.head": "Pet head",
  "zone.chin": "Scratch chin",
  "zone.belly": "Rub belly",
  "meter.label": "Affection {v}/100",
  "play.title": "Play with Monet",
  "gallery.title": "Monet's photos",
  "about.title": "Meet Monet",
  "about.body":
    "Once a stray, now mischievous, clingy, and always sleeping belly-up. Her favorite: lickable treats. Head pats and chin scratches are welcome. The belly? Briefly.",
  "footer.line": "Made with love for Monet",
  "img.error": "Photo didn't load. Try refreshing.",
  "lightbox.close": "Close",
  "lightbox.prev": "Previous photo",
  "lightbox.next": "Next photo",
  "gallery.alt.shelf-sitting": "Monet, a tortoiseshell cat, sitting on a white shelf and looking at the camera",
  "gallery.alt.shelf-grooming": "Monet with her eyes closed, licking her paw on a white shelf",
  "gallery.alt.sofa-yawn": "Monet mid-yawn, stretching on a grey sofa",
  "gallery.alt.sofa-licking-nose": "Monet licking her nose with narrowed eyes after a treat",
  "gallery.alt.cushion-curious": "Monet with big round pupils, looking up curiously",
  "gallery.alt.floor-pompom": "Monet carrying a yellow pompom across a wooden floor",
  "gallery.alt.bed-wand-play": "Monet lying belly-up on a blue bed, swatting a wand toy with her claws out",
  "gallery.alt.bed-sleeping": "Monet curled up asleep on blue sheets",
  "gallery.alt.table-sitting": "Monet sitting upright on a wooden table in front of the TV",
  "gallery.alt.floor-bandana": "Monet in a red cat-print bandana, sitting on a wooden floor",
  "gallery.alt.floor-carrier": "Monet lying on a wooden floor next to her cat carrier, a green pompom in front of her",
  "mood.alt.idle": "Monet, a tortoiseshell cat, sitting up and looking at you",
  "mood.alt.happy": "Monet with her eyes closed, happily licking her paw",
  "mood.alt.annoyed": "Monet with her mouth wide open, reaching out a paw, displeased",
  "mood.alt.eating": "Monet licking her nose with narrowed eyes after a treat",
  "mood.alt.curious": "Monet with big round pupils, looking up curiously",
  "mood.alt.play-pompom": "Monet bringing back a yellow pompom in her mouth",
  "mood.alt.play-wand": "Monet belly-up, swatting at the wand with her claws out",
  "mood.alt.yawn": "Monet mid-yawn, stretching",
  "mood.alt.sleeping": "Monet curled up asleep",
};
