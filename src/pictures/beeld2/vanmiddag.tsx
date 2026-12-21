import type { JSX } from 'react';
import { PAL } from '../kit';

/** The day of "vanochtend" (groupAbstract.tsx): the horizon line, and the sun's path over it as a
 *  dashed arc, morning on the left, evening on the right. */
const H = 96;
const R = 48;
const CX = 60;
function Day({ deg }: { deg: number }) {
  // The sun on the arc, `deg` degrees above the horizon counted from the left.
  const a = (deg * Math.PI) / 180;
  const sx = CX - Math.cos(a) * R;
  const sy = H - Math.sin(a) * R;
  const rays = Array.from({ length: 8 }, (_, k) => {
    const b = (k * Math.PI) / 4;
    return `M${(sx + Math.cos(b) * 16).toFixed(1)} ${(sy + Math.sin(b) * 16).toFixed(1)}L${(sx + Math.cos(b) * 22).toFixed(1)} ${(sy + Math.sin(b) * 22).toFixed(1)}`;
  });
  return (
    <g>
      <path d={`M${CX - R} ${H}A${R} ${R} 0 0 1 ${CX + R} ${H}`} fill="none" stroke={PAL.line} strokeWidth="2.6" strokeDasharray="5 5" strokeLinecap="round" />
      <path d="M6 96H114" stroke={PAL.line} strokeWidth="4" strokeLinecap="round" />
      <path d={rays.join('')} stroke={PAL.yellow} strokeWidth="4" strokeLinecap="round" />
      <circle cx={sx} cy={sy} r={12.5} fill={PAL.yellow} />
      <path d={`M${sx} ${sy - 12.5}A12.5 12.5 0 0 1 ${sx} ${sy + 12.5}Z`} fill={PAL.yellowShade} opacity=".35" />
      {/* The thing: the orange dot on the day, under the sun */}
      <path d={`M${sx} ${sy + 26}V${H - 10}`} stroke={PAL.line} strokeWidth="2.6" strokeDasharray="3 4" strokeLinecap="round" />
      <circle cx={sx} cy={H} r={9} fill={PAL.orange} stroke={PAL.white} strokeWidth="3" />
    </g>
  );
}

export default {
  // "vanmiddag": this afternoon — the day of "vanochtend": the horizon line with the sun's path over
  // it (dashed). The sun is high, just past the top, on the right (afternoon); the thing (the orange
  // dot) sits on the day right under it. A memory picture ('hook').
  'w.vanmiddag': () => <Day deg={118} />,
} as Record<string, () => JSX.Element>;
