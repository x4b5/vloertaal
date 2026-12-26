import { Envelope } from '../gedeeld';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "ontslag nemen": to quit your job — Bram himself hands his letter (an envelope) to Henk, the boss,
  // behind his desk: he stops, it is his own step. A memory picture ('hook'): "het ontslag" (another
  // lesson) is the box with your things going out of the door.
  'w.ontslagnemen': () => (
    <g>
      <Bust who="henk" x={90} y={110} scale={0.66} expr="thinking" flip />
      <rect x="56" y="90" width="64" height="8" rx="1" fill={PAL.wood} />
      <rect x="56" y="98" width="64" height="22" fill={PAL.woodShade} />
      <Bust who="bram" x={30} y={122} scale={0.7} expr="neutral" reach={[{ side: 'r', pose: 'vel', x: 64, y: 101, rotate: 14, scale: 0.56, elbow: [58, 126], keep: true, hold: (
        <Envelope x={57} y={64} w={28} h={20} rot={-4} />
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
