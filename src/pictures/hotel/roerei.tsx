import type { JSX } from 'react';
import { PAL, Shade, Shine, r1 } from '../kit';

/** A soft, lumpy curd of scrambled egg round (cx, cy): a smooth closed curve through 7 uneven points. */
const curd = (cx: number, cy: number, r: number, k: number) => {
  const n = 7;
  const p = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + k;
    const rr = r * (0.74 + 0.26 * (((i * 5 + k * 3) % 7) / 6));
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.72];
  });
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(p[n - 1], p[0]);
  let d = `M${r1(m0[0])} ${r1(m0[1])}`;
  for (let i = 0; i < n; i++) {
    const m = mid(p[i], p[(i + 1) % n]);
    d += `Q${r1(p[i][0])} ${r1(p[i][1])} ${r1(m[0])} ${r1(m[1])}`;
  }
  return `${d}Z`;
};

/** The curds: [x, y, size, twist], back to front. */
const CURDS: [number, number, number, number][] = [
  [32, 44, 12, 1], [52, 42, 12, 2], [72, 42, 12, 3], [90, 46, 11, 4],
  [26, 57, 12, 6], [45, 55, 13, 0], [66, 55, 12, 2], [88, 59, 12, 4],
  [24, 70, 11, 3], [42, 69, 13, 5], [60, 70, 12, 1], [80, 71, 12, 6], [98, 71, 9, 2],
];

export default {
  // "het roerei": scrambled eggs — a steel buffet tray full of soft yellow lumps of scrambled egg, a
  // steel serving spoon lying in it with its handle out over the rim.
  'w.roerei': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The tray: the rim seen from above, the front wall, the well */}
      <path d="M8 84L18 32H102L112 84Z" fill={PAL.steel} />
      <path d="M8 84H112V92Q112 94 110 94H10Q8 94 8 92Z" fill={PAL.steelDark} />
      <path d="M8 84H112" stroke={PAL.mist} strokeWidth="1.6" />
      <path d="M14 80L22 36H98L106 80Z" fill={PAL.mist} />
      <path d="M22 36H98L99 41H21Z" fill={PAL.steel} opacity=".7" />
      {/* The scrambled egg: one soft mass, its curds shown by their soft folds and a few light tops */}
      <path d="M20 46Q24 36 40 36H82Q98 36 100 46L104 78H16Z" fill={PAL.yellowLight} />
      {CURDS.map(([x, y, s, k]) => (
        <g key={`${x}-${y}`}>
          <path d={curd(x, y, s, k)} fill="none" stroke={PAL.yellow} strokeWidth="2.2" />
          <path d={curd(x - s * 0.22, y - s * 0.24, s * 0.4, k + 1)} fill={PAL.yellowShine} opacity=".85" />
        </g>
      ))}
      <path d="M16 78H104L103 72Q60 82 17 72Z" fill={PAL.yellow} opacity=".7" />
      {/* The serving spoon: its bowl in the egg, the handle over the back right rim */}
      <path d="M78 52L106 18" stroke={PAL.slate} strokeWidth="6.4" />
      <path d="M78 52L106 18" stroke={PAL.steel} strokeWidth="4.4" />
      <Shade color={PAL.steelDark} opacity={0.9} at={[84, 62, 8, 12]}>
        <ellipse cx="72" cy="60" rx="13" ry="9" fill={PAL.mist} transform="rotate(-30 72 60)" />
      </Shade>
      <path d={curd(66, 66, 7, 3)} fill={PAL.yellowLight} />
      <path d={curd(64.6, 64.6, 3, 4)} fill={PAL.yellowShine} opacity=".8" />
      <Shine d="M100 25L104 20" width={2} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
