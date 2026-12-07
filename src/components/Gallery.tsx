import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import type { Locale } from "../engine/types";
import { useAfterIntent } from "../hooks/afterIntent";
import { GALLERY_PHOTOS, THUMB_SIZES, photoSrc, stepIndex, swipeDirection, thumbSrcSet } from "../gallery/gallery";
import { t } from "../i18n";

const TOTAL = GALLERY_PHOTOS.length;

// GIF โปร่งใส 1x1 ใช้เป็น src จนกว่าจะถึงเวลาโหลดภาพย่อ (ไม่ขอเครือข่าย, ไม่โชว์ alt, ขนาดยังจองไว้ด้วย width/height กัน CLS)
const PLACEHOLDER_SRC = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

// ปุ่มไอคอนใน lightbox: หน้า secondary ตาม DESIGN.md §3.7; วงแหวนโฟกัสเป็นสี paper เพราะวงสีหมึกมองไม่เห็นบน scrim
const ICON_BUTTON =
  "flex size-tap cursor-pointer select-none items-center justify-center rounded-pill border-2 border-border bg-surface text-text shadow-sticker outline-surface transition-[translate,box-shadow] duration-(--duration-fast) ease-pop hover:shadow-sticker-lg active:bg-surface-pressed active:shadow-sticker-pressed motion-safe:hover:-translate-px motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5 aria-disabled:cursor-not-allowed aria-disabled:border-text-muted aria-disabled:bg-surface-pressed aria-disabled:text-text-muted aria-disabled:shadow-none motion-safe:aria-disabled:translate-0";

const ICON_SVG = { viewBox: "0 0 24 24", "aria-hidden": true, className: "size-6", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** แกลเลอรี 11 รูป + lightbox ด้วย <dialog> แบบ modal (focus trap, inert, Esc, คืนโฟกัส มาจากเบราว์เซอร์) */
export function Gallery({ lang }: { readonly lang: Locale }) {
  const [index, setIndex] = useState<number | null>(null);
  // รูปที่โหลดไม่สำเร็จ (thumbnail หรือในลายบ็อกซ์) แสดง img.error แทน
  const [failed, setFailed] = useState<ReadonlySet<string>>(new Set());
  // ภาพย่ออยู่ใต้จอ ห้ามแย่งแบนด์วิดท์กับภาพ LCP ตอนโหลด (lazy อย่างเดียวไม่พอ: มือถือช้าเบราว์เซอร์ขอครบทุกรูปที่อยู่ในระยะ)
  const ready = useAfterIntent();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  // dialog ต้องอยู่ใน DOM ก่อน showModal; เนื้อหา render เมื่อ index != null เท่านั้น
  useEffect(() => {
    const dialog = dialogRef.current;
    if (index !== null && dialog && !dialog.open) {
      // โฟกัสเริ่มต้นไปที่ปุ่มปิดเอง (ปุ่มแรกที่โฟกัสได้ใน dialog)
      dialog.showModal();
    }
  }, [index]);

  const markFailed = (id: string) => setFailed((prev) => new Set(prev).add(id));
  const step = (delta: -1 | 1) => setIndex((i) => (i === null ? i : stepIndex(i, delta, TOTAL)));

  const onKeyDown = (e: ReactKeyboardEvent) => {
    // Alt+← / Alt+→ คือย้อนกลับ/ไปข้างหน้าของเบราว์เซอร์ ห้ามแย่งปุ่ม
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  };

  const onPointerUp = (e: ReactPointerEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dir = swipeDirection(e.clientX - start.x, e.clientY - start.y);
    if (dir !== 0) step(dir);
  };

  const current = index === null ? null : GALLERY_PHOTOS[index];
  const alt = current ? t(lang, `gallery.alt.${current.id}`) : "";

  return (
    <section aria-labelledby="gallery-title" className="mx-auto w-full max-w-3xl px-gutter pb-section">
      <h2 id="gallery-title" className="font-display text-h1 font-bold">
        <span className="highlight-stripe">{t(lang, "gallery.title")}</span>
      </h2>
      <ul className="mt-stack grid grid-cols-2 items-start gap-stack md:grid-cols-3">
        {GALLERY_PHOTOS.map((photo, i) => {
          const photoAlt = t(lang, `gallery.alt.${photo.id}`);
          const hasFailed = failed.has(photo.id);
          return (
            <li key={photo.id}>
              <button
                type="button"
                aria-label={hasFailed ? photoAlt : undefined}
                onClick={(e) => {
                  openerRef.current = e.currentTarget;
                  setIndex(i);
                }}
                className="block w-full cursor-pointer rounded-photo border-2 border-border bg-surface p-2 shadow-sticker transition-[translate,rotate,box-shadow] duration-(--duration-fast) ease-pop hover:shadow-sticker-lg active:bg-surface-pressed active:shadow-sticker-pressed motion-safe:hover:-translate-px motion-safe:hover:-rotate-1 motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5"
              >
                {hasFailed ? (
                  <span className="flex aspect-square items-center justify-center p-stack text-small text-text-muted">{t(lang, "img.error")}</span>
                ) : (
                  <img
                    src={ready ? photoSrc(photo.id) : PLACEHOLDER_SRC}
                    srcSet={ready ? thumbSrcSet(photo.id) : undefined}
                    sizes={THUMB_SIZES}
                    width={photo.width}
                    height={photo.height}
                    alt={photoAlt}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    onError={() => markFailed(photo.id)}
                    className="block h-auto w-full rounded-photo"
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        onKeyDown={onKeyDown}
        onClose={() => {
          setIndex(null);
          // เผื่อ Safari ที่คลิกปุ่มแล้วไม่ได้โฟกัส ทำให้เบราว์เซอร์คืนโฟกัสให้ไม่ได้
          openerRef.current?.focus();
        }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none overflow-hidden overscroll-contain border-0 bg-overlay p-0 text-text open:grid open:place-items-center"
      >
        {current && index !== null ? (
          <>
            <h1 id="lightbox-title" className="sr-only">
              {t(lang, "gallery.title")}
            </h1>
            {/* ประกาศ "3 / 11" พร้อม alt ทุกครั้งที่เลื่อนรูป ตัวนับที่เห็นเป็น aria-hidden กันอ่านซ้ำ */}
            <p aria-live="polite" className="sr-only">
              {`${index + 1} / ${TOTAL}. ${alt}`}
            </p>
            <div
              onPointerDown={(e) => (swipeStart.current = { x: e.clientX, y: e.clientY })}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipeStart.current = null)}
              className="relative animate-lightbox-in touch-pan-y"
            >
              {failed.has(current.id) ? (
                <p className="flex aspect-square w-72 items-center justify-center rounded-photo border-2 border-surface bg-surface p-card text-center text-text-muted">
                  {t(lang, "img.error")}
                </p>
              ) : (
                <img
                  src={photoSrc(current.id)}
                  width={current.width}
                  height={current.height}
                  alt={alt}
                  draggable={false}
                  onError={() => markFailed(current.id)}
                  className="lightbox-img block h-auto w-auto rounded-photo border-2 border-surface shadow-sticker-lg"
                />
              )}
              <button type="button" aria-label={t(lang, "lightbox.close")} onClick={() => dialogRef.current?.close()} className={`${ICON_BUTTON} absolute -right-3 -top-3`}>
                <svg {...ICON_SVG}><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
              <button type="button" aria-label={t(lang, "lightbox.prev")} aria-disabled={index === 0} onClick={() => step(-1)} className={`${ICON_BUTTON} absolute -left-3 top-1/2 -mt-5.5`}>
                <svg {...ICON_SVG}><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button type="button" aria-label={t(lang, "lightbox.next")} aria-disabled={index === TOTAL - 1} onClick={() => step(1)} className={`${ICON_BUTTON} absolute -right-3 top-1/2 -mt-5.5`}>
                <svg {...ICON_SVG}><path d="M9 5l7 7-7 7" /></svg>
              </button>
              <span aria-hidden="true" className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-pill border-2 border-border bg-surface px-3 text-small font-semibold">
                {index + 1} / {TOTAL}
              </span>
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  );
}
