import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';

/** The diploma laid flat: a sheet with the navy mortarboard of "het diploma" at the top, lines, and
 *  the red ribbon seal at the bottom right. */
function Diploma() {
  return (
    <g transform="rotate(-6 40 64)" strokeLinecap="round">
      <rect x="10" y="26" width="62" height="78" rx="2.4" fill={PAL.paperShade} transform="translate(2.6 3)" />
      <Shade color={PAL.paperShade} opacity={1} at={[78, 64, 10, 80]}>
        <rect x="10" y="26" width="62" height="78" rx="2.4" fill={PAL.white} />
      </Shade>
      {/* The mortarboard */}
      <path d="M33 44V50Q41 55 49 50V44Z" fill={PAL.navyShade} />
      <path d="M41 32L58 40L41 48L24 40Z" fill={PAL.navy} stroke={PAL.navy} strokeWidth="2" strokeLinejoin="round" />
      <path d="M41 40L54 45V51" fill="none" stroke={PAL.yellow} strokeWidth="2" />
      <path d="M18 62H64M18 71H64M36 84H60" stroke={PAL.line} strokeWidth="2.6" />
      <path d="M20 88L16 101L21 98L24 102L25 90Z" fill={PAL.redShade} />
      <path d="M28 88L32 101L27 98L24 102L23 90Z" fill={PAL.red} />
      <circle cx="24" cy="88" r="7" fill={PAL.red} />
      <circle cx="24" cy="88" r="3.4" fill={PAL.redLight} />
    </g>
  );
}

/** A magnifying glass, the lens round (cx, cy) with radius r, the handle down to the right. */
function Magnifier({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const hx = cx + r * 0.72;
  const hy = cy + r * 0.72;
  return (
    <g strokeLinecap="round">
      <path d={`M${hx} ${hy}L${hx + r * 0.95} ${hy + r * 0.95}`} stroke={PAL.slate} strokeWidth={r * 0.5} />
      <circle cx={cx} cy={cy} r={r} fill={PAL.ice} opacity=".55" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={PAL.orange} strokeWidth={r * 0.3} />
      <path d={`M${cx + r} ${cy}A${r} ${r} 0 0 1 ${cx} ${cy + r}`} fill="none" stroke={PAL.orangeShade} strokeWidth={r * 0.3} />
      <Shine d={`M${cx - r * 0.55} ${cy - r * 0.1}A${r * 0.6} ${r * 0.6} 0 0 1 ${cx - r * 0.1} ${cy - r * 0.55}`} width={3} opacity={0.9} />
    </g>
  );
}

export default {
  // "laten waarderen": to have (a diploma) assessed — your diploma on the desk, and Henk (the one who
  // assesses it) looks at it closely through a magnifying glass. A memory picture ('hook'): "het
  // diploma" is the diploma alone; here someone else checks what it is worth.
  'w.waarderen': () => (
    <g>
      <Diploma />
      <Bust
        who="henk"
        x={92}
        y={124}
        scale={0.6}
        expr="thinking"
        flip
        reach={[{ side: 'l', mirror: true, pose: 'hold', x: 57, y: 87, rotate: -30, scale: 0.48, elbow: [61, 104],
          hold: <g transform="rotate(15 57 87)"><Magnifier cx={32} cy={62} r={15} /></g>, keep: true }]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
