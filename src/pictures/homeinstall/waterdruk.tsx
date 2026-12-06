import type { JSX } from 'react';
import { PAL, r1 } from '../kit';

const C: [number, number] = [60, 54];
const p = (deg: number, r: number) => `${r1(C[0] + Math.cos((deg * Math.PI) / 180) * r)} ${r1(C[1] + Math.sin((deg * Math.PI) / 180) * r)}`;
const arc = (a: number, b: number, r: number) => `M${p(a, r)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${p(b, r)}`;

export default {
  // "de waterdruk": the water pressure — the round pressure gauge of the heating (a steel case, a white
  // dial): a red band where the pressure is too low and too high, a green band in between, the needle in
  // the green, and a small blue water drop on the dial. No digits. Under it the brass fitting on its pipe.
  'w.waterdruk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The fitting and the pipe */}
      <path d="M4 108H116" stroke={PAL.clay} strokeWidth="6" />
      <rect x="53" y="88" width="14" height="22" rx="1.6" fill={PAL.brass} />
      <rect x="61" y="88" width="6" height="22" rx="1.4" fill={PAL.yellowDark} opacity=".6" />
      {/* The case and the dial */}
      <circle cx={C[0]} cy={C[1] + 2.4} r="42" fill={PAL.steelDark} />
      <circle cx={C[0]} cy={C[1]} r="42" fill={PAL.steel} />
      <circle cx={C[0]} cy={C[1]} r="35" fill={PAL.white} />
      {/* The bands: too low, good, too high */}
      <path d={arc(135, 175, 28)} fill="none" stroke={PAL.red} strokeWidth="7" strokeLinecap="butt" />
      <path d={arc(195, 290, 28)} fill="none" stroke={PAL.green} strokeWidth="7" strokeLinecap="butt" />
      <path d={arc(330, 405, 28)} fill="none" stroke={PAL.red} strokeWidth="7" strokeLinecap="butt" />
      {/* The tick marks */}
      <path d={[135, 180, 225, 270, 315, 360, 405].map((a) => `M${p(a, 20)}L${p(a, 23)}`).join('')} stroke={PAL.slate} strokeWidth="2" />
      {/* The water drop */}
      <path d="M60 70Q66 78 66 81A6 6 0 0 1 54 81Q54 78 60 70Z" fill={PAL.sky} />
      {/* The needle in the green */}
      <path d={`M${p(65, 6)}L${p(245, 27)}`} stroke={PAL.ink} strokeWidth="3.4" />
      <circle cx={C[0]} cy={C[1]} r="4.4" fill={PAL.slate} />
      <path d="M30 34Q38 22 52 18" fill="none" stroke={PAL.white} strokeWidth="3" opacity=".7" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
