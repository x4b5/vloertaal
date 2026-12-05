import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** A speaker box with two cones, top-left corner (x, y), 18 x 13. */
const speaker = (x: number, y: number) => (
  <g key={`${x}-${y}`}>
    <rect x={x} y={y} width="18" height="13" rx="1.4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
    <circle cx={x + 6} cy={y + 6.5} r="4" fill={PAL.steelDark} />
    <circle cx={x + 6} cy={y + 6.5} r="1.6" fill={PAL.slateDark} />
    <circle cx={x + 14} cy={y + 6.5} r="2.2" fill={PAL.steelDark} />
  </g>
);

/** A truss: two rails `w` apart from p to q (horizontal or vertical) with a zigzag between them. */
function truss(x1: number, y1: number, x2: number, y2: number, w = 6) {
  const vertical = x1 === x2;
  const len = vertical ? Math.abs(y2 - y1) : Math.abs(x2 - x1);
  const n = Math.round(len / w);
  const zig = Array.from({ length: n + 1 }, (_, i) => {
    const t = (i * len) / n;
    const side = i % 2 ? w : 0;
    return vertical ? `${x1 + side} ${Math.min(y1, y2) + t}` : `${Math.min(x1, x2) + t} ${y1 + side}`;
  });
  const rails = vertical ? `M${x1} ${y1}V${y2}M${x1 + w} ${y1}V${y2}` : `M${x1} ${y1}H${x2}M${x1} ${y1 + w}H${x2}`;
  return (
    <g>
      <path d={`M${zig.join('L')}`} fill="none" stroke={PAL.steel} strokeWidth="1.4" />
      <path d={rails} stroke={PAL.steelDark} strokeWidth="2.2" />
    </g>
  );
}

export default {
  // "het podium": the stage — a wooden stage with a dark floor under a steel truss frame: three
  // spotlights hang from the top and shine down, a stack of two speakers stands on each side, and
  // in the middle a microphone on its stand.
  'w.podium': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={54} ry={3.6} />
      {/* The light from the spots */}
      <path d="M34 28L24 78H48ZM60 28L48 78H72ZM86 28L72 78H96Z" fill={PAL.yellowLight} opacity=".38" />
      {/* The truss frame */}
      {truss(12, 84, 12, 16)}
      {truss(102, 84, 102, 16)}
      {truss(12, 14, 108, 14)}
      {/* The spotlights on the top truss */}
      {[34, 60, 86].map((x) => (
        <g key={x}>
          <path d={`M${x} 20V24`} stroke={PAL.steelDark} strokeWidth="2" />
          <rect x={x - 4.4} y="22" width="8.8" height="9" rx="1.4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" paintOrder="stroke" />
          <rect x={x - 3.4} y="29" width="6.8" height="3" rx="1" fill={PAL.yellow} />
        </g>
      ))}
      {/* The stage: the floor and its wooden front */}
      <rect x="8" y="78" width="104" height="6" rx="1" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      <rect x="10" y="84" width="100" height="20" fill={PAL.wood} />
      <rect x="92" y="84" width="18" height="20" fill={PAL.woodShade} />
      <path d="M35 85V103M60 85V103M85 85V103" stroke={PAL.woodShade} strokeWidth="1.6" />
      {/* The speakers */}
      {speaker(20, 65)}
      {speaker(20, 51)}
      {speaker(82, 65)}
      {speaker(82, 51)}
      {/* The microphone on its stand */}
      <path d="M54 78L60 72L66 78M60 72V50L54 44" fill="none" stroke={PAL.ink} strokeWidth="2" />
      <rect x="50" y="38" width="5" height="9" rx="2" fill={PAL.slate} transform="rotate(-45 52.5 42.5)" />
      <circle cx="50.4" cy="40.4" r="3.4" fill={PAL.steel} />
      <Shine d="M14 88H30" color={PAL.cardLight} width={2} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
