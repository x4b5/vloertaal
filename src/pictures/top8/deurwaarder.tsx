import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, PAL } from '../kit';

export default {
  // "de deurwaarder": the bailiff (an official who collects a debt, often after a judge has decided) — a
  // man in a long dark coat (no face: a stranger, not one of the cast) stands calmly at a front door,
  // a briefcase in one hand and in the other an official paper with a red seal, held out to the door.
  'w.deurwaarder': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={66} cy={105} rx={46} ry={4} />
      {/* The front door in its frame, a step under it */}
      <rect x="10" y="14" width="44" height="90" rx="2" fill={PAL.mist} />
      <rect x="14" y="18" width="36" height="86" fill={PAL.green} />
      <rect x="42" y="18" width="8" height="86" fill={PAL.greenShade} />
      <rect x="19" y="24" width="20" height="18" rx="2" fill={PAL.ice} opacity=".8" />
      <rect x="20" y="58" width="18" height="4" rx="2" fill={PAL.slateDark} />
      <circle cx="42" cy="68" r="3" fill={PAL.yellow} />
      <rect x="6" y="102" width="52" height="5" rx="2" fill={PAL.steel} />
      {/* The bailiff (style B: the stranger, standing, no face), facing the door: the official
          paper held out in one hand, the briefcase in the other */}
      <Figure who="stranger" x={84} y={104} s={0.82} step={0.15} left near={[[15, -64], [22, -66]]} far={[[-13.4, -59], [-14.4, -46]]}>
        <path d="M-12.6 -44V-47Q-12.6 -49.6 -15 -49.6H-18.4Q-20.8 -49.6 -20.8 -47V-44" fill="none" stroke={PAL.brown} strokeWidth="1.8" />
        <rect x="-26" y="-44" width="20" height="15" rx="1.4" fill={PAL.cardDark} />
        <path d="M-26 -39H-6" stroke={PAL.brown} strokeWidth="1.3" />
      </Figure>
      <g transform="rotate(-8 40 52)">
        <rect x="28" y="36" width="26" height="32" rx="1.6" fill={PAL.paperShade} transform="translate(2 3)" />
        <rect x="28" y="36" width="26" height="32" rx="1.6" fill={PAL.white} />
        <path d="M33 43H49M33 49H49M33 55H43" stroke={PAL.line} strokeWidth="2" />
        <circle cx="47" cy="61" r="4.4" fill={PAL.red} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
