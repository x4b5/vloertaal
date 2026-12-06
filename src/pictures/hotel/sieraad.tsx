import type { JSX } from 'react';
import { PAL, Shine, Sparkle } from '../kit';

/** The links of a chain along a quadratic curve, as small gold beads. */
const chain = (a: [number, number], c: [number, number], b: [number, number], n: number) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0];
    const y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1];
    return <circle key={i} cx={Math.round(x * 10) / 10} cy={Math.round(y * 10) / 10} r="1.9" fill={i % 2 ? PAL.yellowShade : PAL.yellow} />;
  });

export default {
  // "het sieraad": a piece of jewellery (round 8, 5 December 2026) — loose and big, no cushion: a gold
  // ring standing up with a clear stone on top, glinting, and round it a thin gold necklace lying in
  // a wide curve with a red drop pendant at the bottom. Before, both on a purple cushion: it read as a bag.
  'w.sieraad': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The necklace, a wide loop round the ring, its pendant at the bottom */}
      {chain([8, 30], [10, 96], [60, 98], 22)}
      {chain([60, 98], [110, 96], [112, 30], 22)}
      <path d="M60 98V101" stroke={PAL.yellowShade} strokeWidth="1.6" />
      <path d="M60 101Q68 110 60 116Q52 110 60 101Z" fill={PAL.red} />
      <path d="M60 103Q64 109 60 113Z" fill={PAL.redShade} />
      {/* The ring: the band standing up, the setting and the stone on top */}
      <g transform="translate(-21 -6) scale(1.35)">
        <path d="M60 32A22 22 0 1 1 59.9 32ZM60 39A15 15 0 1 0 60.1 39Z" fill={PAL.yellowShade} fillRule="evenodd" transform="translate(2 0)" />
        <path d="M60 32A22 22 0 1 1 59.9 32ZM60 39A15 15 0 1 0 60.1 39Z" fill={PAL.yellow} fillRule="evenodd" />
        <path d="M76 44A22 22 0 0 1 76 64L72 62A15 15 0 0 0 72 46Z" fill={PAL.yellowShade} />
        <Shine d="M42 46Q44 40 50 37" color={PAL.yellowShine} width={2.8} opacity={0.9} />
        <path d="M52 34L56 26H64L68 34Z" fill={PAL.yellowShade} />
        <path d="M50 22L54 14H66L70 22L60 32Z" fill={PAL.ice} stroke={PAL.sky} strokeWidth="1.2" />
        <path d="M60 32L66 14H70L70 22Z" fill={PAL.sky} />
        <path d="M50 22H70" stroke={PAL.white} strokeWidth="1.4" />
      </g>
      {/* The glint */}
      <Sparkle x={92} y={14} r={9} color={PAL.yellow} />
      <Sparkle x={26} y={22} r={6} color={PAL.yellow} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
