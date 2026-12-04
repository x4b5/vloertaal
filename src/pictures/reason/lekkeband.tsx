import type { JSX } from 'react';
import { Ground, Motion, PAL, Shine } from '../kit';

/** The spokes of the front wheel: from the hub to the rim. */
const SPOKES = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * 2 * Math.PI + 0.13;
  return `M${(52 + Math.cos(a) * 4).toFixed(1)} ${(60 + Math.sin(a) * 4).toFixed(1)}L${(52 + Math.cos(a) * 28).toFixed(1)} ${(60 + Math.sin(a) * 28).toFixed(1)}`;
}).join('');

export default {
  // "de lekke band": the flat tyre — the front of a bicycle: the wheel with its spokes, the fork and
  // the handlebar. The tyre is round at the top but squashed flat and bulging where the rim presses
  // it onto the ground; a nail sticks in it there and the air puffs out beside it.
  'w.lekkeband': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={54} cy={102} rx={42} ry={3.6} />
      {/* The tyre: a thin ring on top, squashed and bulging at the bottom (the hole is the rim's);
          a lighter rim round it, so the dark tyre also reads on the dark card */}
      <path
        d="M31 87A35 35 0 1 1 73 87C78 91 81 97 76 100H28C23 97 26 91 31 87ZM52 30.6A29.4 29.4 0 1 0 52.1 30.6Z"
        fill={PAL.tyre}
        fillRule="evenodd"
        stroke={PAL.steelDark}
        strokeWidth="2.6"
        paintOrder="stroke"
      />
      <path d="M68 36A35 35 0 0 1 73 87C78 91 81 97 76 100H66C72 95 76 80 76 60Q76 46 68 36Z" fill={PAL.slateDark} opacity=".6" />
      {/* The rim and the spokes */}
      <path d={SPOKES} stroke={PAL.steel} strokeWidth="1.3" />
      <circle cx="52" cy="60" r="28" fill="none" stroke={PAL.silver} strokeWidth="3.6" />
      <circle cx="52" cy="60" r="5" fill={PAL.steelDark} />
      {/* The fork, the head tube and the handlebar */}
      <path d="M52 60L67 19" stroke={PAL.blue} strokeWidth="5.4" />
      <path d="M67 19L70.4 10.6" stroke={PAL.blueShade} strokeWidth="6.4" />
      <path d="M70 11Q78 10 85 13" stroke={PAL.steelDark} strokeWidth="3.6" fill="none" />
      <path d="M84 12.6L97 16.6" stroke={PAL.slate} strokeWidth="5.6" />
      <circle cx="52" cy="60" r="2.4" fill={PAL.steel} />
      <Shine d="M24 46Q30 32 44 27" color={PAL.steel} width={3} opacity={0.9} />
      {/* The nail in the squashed tyre, and the air coming out */}
      <path d="M68 93L79 88" stroke={PAL.steel} strokeWidth="2.6" />
      <path d="M77.6 84.4L81 91.4" stroke={PAL.steelDark} strokeWidth="3.6" />
      <Motion x={80} y={92} dir={-10} spread={70} n={3} len={8} gap={7} color={PAL.sky} width={3.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
