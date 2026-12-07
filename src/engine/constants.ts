/** ตัวเลขจูนทั้งหมดอยู่ที่นี่ที่เดียว (ADR-0008) เพื่อปรับหลัง playtest โดยไม่แตะ logic */
export const CONSTANTS = {
  startAffection: 20,
  maxAffection: 100,
  gainPet: 1,
  gainTreat: 3,
  gainToy: 2,
  lossAnnoyed: 5,
  decayIntervalMs: 60_000,
  decayAmount: 1,

  // hook ส่ง tick เข้าเอนจินทุกกี่ ms (timer ของ mood ละเอียดระดับวินาทีก็พอ)
  tickIntervalMs: 1_000,

  // petting
  strokeTravelPx: 40, // UI ใช้นับ 1 stroke จากการลาก
  happyStrokeCount: 3,
  happyStrokeWindowMs: 2_000,
  bellyToleranceMin: 3,
  bellyToleranceMax: 5,
  bellyResetMs: 6_000,
  lineThrottleMs: 1_500,

  // feed
  treatLimit: 3,
  treatWindowMs: 600_000,

  // play
  toyCooldownMs: 1_500,
  wiggleDirectionChanges: 3, // UI ใช้นับ 1 wiggle จากการลากไม้
  wiggleTravelPx: 24, // ต้องลากสวนทางอย่างน้อยเท่านี้ถึงนับว่าเปลี่ยนทิศ (กันมือสั่น)

  // mood durations
  idleToYawnMs: 45_000,
  yawnMs: 2_000,
  happyMs: 3_000,
  annoyedMs: 4_000,
  eatingMs: 3_000,
  playMs: 3_000,
  curiousPompomMs: 1_000,
  curiousWakeMs: 1_500,

  returningAfterMs: 3_600_000,
} as const;
