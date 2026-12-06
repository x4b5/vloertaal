import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

/** A knife hanging blade down from the holder: the blade from y0 down `len`, the handle above it, at x. */
const hanging = (x: number, len: number, wide: number) => (
  <g key={x}>
    <path d={`M${x - 6} 52V${52 + len - wide}Q${x - 6} ${52 + len} ${x + 6} ${52 + len}V52Z`} fill={PAL.mist} />
    <path d={`M${x + 2} 52V${52 + len - 2}L${x + 6} ${52 + len}V52Z`} fill={PAL.steel} />
    <rect x={x - 5} y="22" width="10" height="26" rx="3" fill={PAL.blue} />
    <rect x={x + 1} y="22" width="4" height="26" rx="2" fill={PAL.blueShade} />
    <circle cx={x} cy="29" r="1.6" fill={PAL.paper} />
    <circle cx={x} cy="40" r="1.6" fill={PAL.paper} />
  </g>
);

export default {
  // "de messenhouder": the knife holder (the fixed place for the knives) — a steel holder fixed to the
  // wall, with three blue-handled knives each in its own slot, blades down and safe, handles up ready
  // to take.
  'w.messenhouder': () => (
    <g strokeLinejoin="round">
      {/* The wall plate and its screws */}
      <rect x="14" y="14" width="92" height="94" rx="3" fill={PAL.paperShade} />
      <circle cx="22" cy="22" r="2.4" fill={PAL.steel} />
      <circle cx="98" cy="22" r="2.4" fill={PAL.steel} />
      {[34, 60, 86].map((x, i) => hanging(x, [46, 52, 40][i], 12))}
      {/* The slotted block the blades go through */}
      <Shade color={PAL.steel} opacity={1} at={[112, 56, 10, 10]}>
        <rect x="18" y="46" width="84" height="12" rx="2" fill={PAL.mist} />
      </Shade>
      <path d="M27 52H41M53 52H67M79 52H93" stroke={PAL.slate} strokeWidth="2.4" strokeLinecap="round" />
      <Shine d="M22 49H44" width={2} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
