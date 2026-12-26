import type { JSX } from 'react';
import { Motion, Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "prikken": to prick — a big hand, the index finger up; a used needle from the rubbish (a syringe with
  // its orange cap off) comes in from the right and its point goes into the fingertip: one red drop of blood
  // and short red lines.
  // On the intro card the needle comes to the finger, then the drop: once (an accident happens once).
  'w.prikken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Hand pose="point" x={62} y={104} rotate={0} scale={1.24} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} />
      {/* The syringe */}
      <Move kind="from" dx={24} dy={-10} once>
        <g transform="translate(.5 -6.4) rotate(-24 82 46)">
          <path d="M51 46H66" stroke={PAL.steelDark} strokeWidth="1.400" />
          <rect x="66" y="41" width="8" height="10" rx="1" fill={PAL.orange} />
          <rect x="74" y="39" width="30" height="14" rx="2" fill="#e3f5ff" />
          <rect x="74" y="47" width="30" height="6" rx="1" fill={PAL.ice} />
          <path d="M82 39V44M90 39V44M98 39V44" stroke={PAL.line} strokeWidth="1.4" />
          <rect x="104" y="43" width="8" height="6" fill={PAL.steel} />
          <rect x="111" y="37" width="3" height="18" rx="1" fill={PAL.steelDark} />
          <Hand pose="hold" x={106} y={47} rotate={-90} scale={0.72} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={90} />
        </g>
      </Move>
      {/* The prick: one drop of blood */}
      <Move kind="show">
        <path d="M50 53.5Q53.8 59 53.8 61.4A3.8 3.8 0 0 1 46.2 61.4Q46.2 59 50 53.5Z" fill={PAL.red} />
        <Motion x={42} y={46} dir={-150} spread={70} n={3} len={7} gap={8} color={PAL.red} width={3} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
