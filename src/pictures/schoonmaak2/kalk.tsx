import type { JSX } from 'react';
import { PAL, Shine, r1 } from '../kit';

/**
 * A rough, chalky crust: a jagged blob round (cx, cy), r wide, `k` high, with a grey edge underneath
 * and a few speckles (seeded, so the picture never changes).
 */
const crust = (cx: number, cy: number, r: number, k = 0.6, seed = 1) => {
  const n = 28;
  const pts = Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const rr = r * (1 + 0.16 * Math.sin(3 * t + seed) + 0.1 * Math.sin(7 * t + seed * 2) + 0.05 * Math.sin(13 * t));
    return `${r1(cx + rr * Math.cos(t))} ${r1(cy + rr * k * Math.sin(t))}`;
  });
  const d = `M${pts.join('L')}Z`;
  return (
    <g>
      <path d={d} fill={PAL.line} transform="translate(0.8 1.8)" />
      <path d={d} fill={PAL.paper} />
      <circle cx={cx - r * 0.3} cy={cy} r={r * 0.12} fill={PAL.mist} />
      <circle cx={cx + r * 0.3} cy={cy + r * 0.15 * k} r={r * 0.1} fill={PAL.mist} />
    </g>
  );
};

export default {
  // "de kalk": the limescale — close up, a chrome tap over a white sink: its spout and arm thick with a
  // lumpy grey-white crust, and a folded yellow cleaning cloth lying ready on the sink's rim.
  'w.kalk': () => (
    <g strokeLinejoin="round">
      {/* The wall and the sink */}
      <rect x="6" y="8" width="108" height="72" rx="3" fill={PAL.ice} />
      <rect x="6" y="78" width="108" height="10" rx="2" fill={PAL.white} />
      <rect x="6" y="86" width="108" height="20" rx="2" fill={PAL.paperShade} />
      <rect x="30" y="88" width="66" height="14" rx="6" fill={PAL.mist} />
      {/* The tap: wall flange, arm, spout, handle */}
      <rect x="8" y="26" width="14" height="28" rx="4" fill={PAL.steel} />
      <rect x="16" y="32" width="66" height="14" rx="7" fill={PAL.steel} />
      <rect x="16" y="32" width="66" height="5" rx="2.5" fill={PAL.mist} />
      <rect x="68" y="32" width="16" height="36" rx="6" fill={PAL.steel} />
      <rect x="78" y="34" width="6" height="34" rx="3" fill={PAL.slate} />
      <rect x="40" y="18" width="7" height="14" rx="2" fill={PAL.slate} />
      <rect x="32" y="13" width="24" height="7" rx="3.5" fill={PAL.steel} />
      <Shine d="M24 35H44" width={2.4} opacity={0.9} />
      {/* The thick crust on the arm and round the spout's mouth */}
      {crust(46, 44, 12, 0.35)}
      {crust(76, 66, 15, 0.7, 2)}
      {crust(77, 78, 8, 0.6, 3)}
      {/* The cleaning cloth on the rim */}
      <path d="M88 80H112V88Q112 90 110 90H90Q88 90 88 88Z" fill={PAL.yellowShade} />
      <rect x="86" y="73" width="26" height="10" rx="2.4" fill={PAL.yellow} />
      <path d="M90 78H108" stroke={PAL.yellowShade} strokeWidth="1.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
