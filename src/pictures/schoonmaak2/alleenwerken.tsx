import { nachtpand, nachtraam } from '../echt/handdingen';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Figure } from '../bust';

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
          <Figure who="amina" x={34} y={76} s={0.31} step={0.3} expr="neutral" near={[[17, -58], [24, -66]]} />
          <path d="M43 50L40.5 74" stroke={PAL.wood} strokeWidth="1.6" strokeLinecap="round" /><path d="M36 76L37.5 73H43.5L45 76Z" fill={PAL.steel} />
        </g>
      </g>
      {nachtraam()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
