// ทิศพุ่งของประกาย เป็น cqw ของเวที (stage-box เป็น size container) เพื่อให้พุ่งสัดส่วนเดียวกันทุกขนาดเวที
const SPARKS: readonly (readonly [number, number])[] = [
  [-30, -22],
  [0, -34],
  [30, -22],
  [-36, 6],
  [36, 6],
  [0, 26],
];

/** ประกายพุ่งออกจากหัวโมเน่ครั้งเดียวตอน peak moment; ผู้เรียกไม่ render ตอน reduced motion เพราะ animationend จะไม่ยิง */
export function PeakBurst({ onDone }: { readonly onDone: () => void }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute left-1/2" style={{ top: "40%" }}>
      {SPARKS.map(([dx, dy], i) => (
        <img
          key={i}
          src="/assets/props/sparkle.svg"
          alt=""
          width={48}
          height={48}
          className="absolute -left-6 -top-6 size-12 animate-sparkle-burst"
          style={{ "--dx": `${dx}cqw`, "--dy": `${dy}cqw` } as React.CSSProperties}
          onAnimationEnd={i === 0 ? onDone : undefined}
        />
      ))}
    </span>
  );
}
