import { mest } from '../echt/gewas';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "uitmesten": to muck out — Jada pushes the manure over the stable floor with a manure scraper (a
  // long handle, a wide rubber blade on the floor) towards the slatted floor; a heap of brown
  // manure with bits of straw in front of the blade, a smear behind it.
  'w.uitmesten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={105} rx={54} ry={3.4} />
      {/* The concrete floor and the slats at the right, with the dark gaps */}
      <path d="M6 104H114" stroke={PAL.mist} strokeWidth="4" />
      <path d="M86 102.6H112" stroke={PAL.slateDark} strokeWidth="4.4" strokeDasharray="4 3" strokeLinecap="butt" />
      {/* The smear left behind the blade */}
      <path d="M30 102.4Q42 100.6 56 102" stroke={PAL.brown} strokeWidth="2" opacity=".55" />
      <g transform="translate(56.4 61.4) scale(.4)">{mest()}</g>
      {/* Jada with the scraper */}
      <Figure who="jada" x={20} y={104} s={0.86} step={1} expr="neutral" near={[[10, -59], [18.4, -55.6]]} far={[[16, -58], [22.6, -45.6]]}>
        <path d="M14 -66L44 -6" stroke={PAL.wood} strokeWidth="3.4" />
        <path d="M44 -16V0" stroke={PAL.slate} strokeWidth="6.4" strokeLinecap="butt" />
        <path d="M41 -10H48" stroke={PAL.steelDark} strokeWidth="3" />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
