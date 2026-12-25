import { nachtpand, nachtraam } from '../echt/handdingen';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "alleen werken": to work alone (nobody else is in the building) — an office building at night under the
  // moon: every window is dark except one big lit window, where Amina works on her own.
  'w.alleenwerken': () => (
    <g strokeLinejoin="round">
      {nachtpand()}
      <g>
        <clipPath id="alleenwerken-win"><rect x="11" y="46.5" width="77.5" height="30" /></clipPath>
        <g clipPath="url(#alleenwerken-win)">
          {/* The mop in her hand */}
          <path d="M49 44L53 80" stroke={PAL.wood} strokeWidth="2.6" strokeLinecap="round" />
          <Bust who="amina" x={35} y={84} scale={0.36} expr="neutral" bold reach={[{ side: 'r', pose: 'grip', x: 50, y: 70, scale: 0.28, elbow: [50, 82] }]} />
        </g>
      </g>
      {nachtraam()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
