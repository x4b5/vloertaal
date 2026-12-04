import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** A coin seen from the front: a brass disc with a raised rim (no letters or digits). */
const coin = (cx: number, cy: number, r: number) => (
  <g>
    <circle cx={cx} cy={cy + r * 0.12} r={r} fill={PAL.yellowDark} />
    <circle cx={cx} cy={cy} r={r} fill={PAL.brass} />
    <circle cx={cx} cy={cy} r={r * 0.7} fill="none" stroke={PAL.yellowDark} strokeWidth={Math.max(1.4, r * 0.12)} />
    <path d={`M${cx - r * 0.55} ${cy - r * 0.15}A${r * 0.6} ${r * 0.6} 0 0 1 ${cx - r * 0.15} ${cy - r * 0.55}`} fill="none" stroke={PAL.yellowShine} strokeWidth={Math.max(1.4, r * 0.12)} strokeLinecap="round" opacity=".8" />
  </g>
);

export default {
  // "de prijs": the price — a white paper price tag on its string, with a big coin on it; a short
  // stack of coins below (not "het prijskaartje", the yellow tag on its own).
  'w.prijs': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={86} cy={104} rx={22} ry={3.4} />
      {/* The string, from the tag's hole up and away */}
      <path d="M33 33Q22 18 12 14" fill="none" stroke={PAL.steelDark} strokeWidth="2.4" />
      {/* The tag: a depth edge, the paper, the hole with its ring */}
      <g transform="rotate(24 60 50)">
        <path d="M26 41L40 27H96Q99 27 99 30V76Q99 79 96 79H40L26 65Z" fill={PAL.paperShade} transform="translate(0 4)" />
        <path d="M26 41L40 27H96Q99 27 99 30V76Q99 79 96 79H40L26 65Z" fill={PAL.white} />
        <circle cx="36" cy="53" r="5" fill={PAL.mist} />
        <circle cx="36" cy="53" r="2.8" fill={PAL.white} stroke={PAL.line} strokeWidth="1.4" />
        {coin(70, 53, 17)}
      </g>
      {/* A short stack of coins on the ground */}
      {[100, 94, 88].map((y) => (
        <g key={y}>
          <rect x="72" y={y - 1} width="28" height="7" rx="1.5" fill={PAL.yellowDark} />
          <rect x="72" y={y - 3} width="28" height="6" rx="1.5" fill={PAL.brass} />
        </g>
      ))}
      <ellipse cx="86" cy="85" rx="14" ry="3.4" fill={PAL.yellowLight} />
      <Shine d="M76 96H82" color={PAL.yellowShine} width={2} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
