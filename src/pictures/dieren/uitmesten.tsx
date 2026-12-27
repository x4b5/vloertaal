import { roostervloer } from '../echt/figspul2';
import { mest } from '../echt/gewas';
import type { JSX } from 'react';
import { Ground, PAL, Move } from '../kit';
import { Figure } from '../bust';

export default {
  // "uitmesten": to muck out — Jada pushes the manure over the stable floor with a manure scraper (a
  // long handle, a wide rubber blade on the floor) towards the slatted floor; a heap of brown
  // manure with bits of straw in front of the blade, a smear behind it.
  // On the intro card she pushes the manure to the slats.
  'w.uitmesten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={105} rx={54} ry={3.4} />
      {/* The concrete floor and the slats at the right, with the dark gaps */}
      {roostervloer()}
      <Move kind="from" dx={-24}><g transform="translate(56.4 61.4) scale(.4)">{mest()}</g></Move>
      {/* Jada with the scraper */}
      <Move kind="from" dx={-24}><Figure who="jada" x={20} y={104} s={0.86} step={1} expr="neutral" near={[[10, -59], [18.4, -55.6]]} far={[[16, -58], [22.6, -45.6]]}>
        <path d="M14 -66L44 -6" stroke={PAL.wood} strokeWidth="3.4" />
        <path d="M44 -16V0" stroke={PAL.slate} strokeWidth="6.4" strokeLinecap="butt" />
        <path d="M41 -10H48" stroke={PAL.steelDark} strokeWidth="3" />
      </Figure></Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
