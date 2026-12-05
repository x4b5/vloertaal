import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** A stack of folded white linen on a shelf: `n` layers, `w` wide, the fold (round side) on the left; `stripe` adds a blue towel stripe. */
const stack = (x: number, base: number, w: number, n: number, h: number, stripe = false) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const y = base - (i + 1) * h;
      return (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.paperShade} />
          <rect x={x} y={y} width={w - 4} height={h - 1.4} rx="2" fill={PAL.paper} />
          {stripe && <rect x={x + w - 11} y={y} width="3" height={h - 1.4} fill={PAL.sky} />}
        </g>
      );
    })}
  </g>
);

export default {
  // "de linnenkamer": the linen room — through an open door frame: wooden shelves, neatly stacked
  // with folded white towels (some with a blue stripe) and sheets.
  'w.linnenkamer': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The room inside: the back of the shelves */}
      <rect x="18" y="16" width="84" height="94" fill={PAL.woodShade} />
      {/* The shelves */}
      {[42, 70, 98].map((y) => (
        <g key={y}>
          <rect x="18" y={y} width="84" height="5" fill={PAL.wood} />
          <rect x="18" y={y + 5} width="84" height="2" fill={PAL.cardDark} />
        </g>
      ))}
      {/* Top shelf: towels; middle: sheets; bottom: towels and sheets */}
      {stack(22, 42, 24, 4, 6, true)}
      {stack(48, 42, 24, 4, 6, true)}
      {stack(74, 42, 24, 3, 6)}
      {stack(22, 70, 36, 6, 4)}
      {stack(62, 70, 36, 5, 4)}
      {stack(22, 98, 24, 4, 6)}
      {stack(48, 98, 24, 3, 6, true)}
      {stack(74, 98, 24, 4, 6, true)}
      {/* The door frame round it */}
      <path d="M10 110V10H110V110H102V16H18V110Z" fill={PAL.steel} />
      <path d="M102 16H110V110H102Z" fill={PAL.steelDark} opacity=".6" />
      <Shine d="M14 18V100" width={2.4} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
