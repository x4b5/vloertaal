import { voordeurDicht } from '../echt/figspul';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, PAL, SKIN } from '../kit';
import { DuimVoor } from '../vuist';

export default {
  // "de deurwaarder": the bailiff (an official who collects a debt, often after a judge has decided) — a
  // man in a long dark coat (a stranger, not one of the cast) stands calmly at a front door,
  // a briefcase in one hand and in the other an official paper with a red seal, held out to the door.
  'w.deurwaarder': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={66} cy={105} rx={46} ry={4} />
      {/* The front door in its frame, a step under it */}
      {voordeurDicht()}

      {/* The bailiff (style B: the stranger, standing), facing the door: the official
          paper held out in one hand, the briefcase in the other */}
      <Figure who="stranger" x={84} y={104} s={0.82} step={0.15} left near={[[15, -64], [22, -66]]} far={[[-13.4, -59], [-14.4, -46]]}>
        <path d="M-12.6 -44V-47Q-12.6 -49.6 -15 -49.6H-18.4Q-20.8 -49.6 -20.8 -47V-44" fill="none" stroke={PAL.brown} strokeWidth="1.8" />
        <rect x="-26" y="-44" width="20" height="15" rx="1.4" fill={PAL.cardDark} />
        <path d="M-26 -39H-6" stroke={PAL.brown} strokeWidth="1.3" />
      </Figure>
      {/* The paper: his fingers behind it, his thumb on it */}
      <g transform="translate(27.500 14) rotate(-8 40 52) scale(.7)">
        <rect x="28" y="36" width="26" height="32" rx="1.6" fill={PAL.paperShade} transform="translate(2 3)" />
        <rect x="28" y="36" width="26" height="32" rx="1.6" fill={PAL.white} />
        <path d="M33 43H49M33 49H49M33 55H43" stroke={PAL.line} strokeWidth="2" />
        <circle cx="47" cy="61" r="4.4" fill={PAL.red} />
      </g>
      <g transform="translate(84 104) scale(-.82 .82)"><DuimVoor x={24.500} y={-66.500} skin={SKIN.henk} /></g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
