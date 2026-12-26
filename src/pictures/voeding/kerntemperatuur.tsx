import { braadstuk } from '../echt/stoffen';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "de kerntemperatuur": the core temperature (the temperature inside the food) — a piece of cooked
  // meat cut through: a brown crust round pink meat, and right in its middle the core, marked as a red
  // target; the steel probe of a thermometer reaches in from above to exactly that core.
  // On the intro card: the probe is pushed in along its length down to the core. Once.
  'w.kerntemperatuur': () => (
    <g strokeLinejoin="round">
      {braadstuk()}
      {/* The thermometer's probe, its tip at the core, and its dark handle */}
      <Move kind="from" dx={11} dy={-26} once>
      <path d="M40 66L70 22" stroke={PAL.mist} strokeWidth="4" strokeLinecap="round" />
      {/* The display at its end: 75 degrees */}
      <g transform="translate(72 18) rotate(8)">
        <rect x="-6" y="-14" width="38" height="24" rx="5" fill={PAL.slateDark} />
        <rect x="-6" y="-14" width="38" height="20" rx="5" fill={PAL.white} />
        <rect x="-2" y="-11" width="30" height="14" rx="2" fill="#c5dbb5" />
        <path d="M3 -8.500H8.500V.5M18 -8.500H12.500V-4H18V.5H12.500" fill="none" stroke={PAL.ink} strokeWidth="1.900" strokeLinejoin="round" />
        <circle cx="23" cy="-7.500" r="1.700" fill="none" stroke={PAL.ink} strokeWidth="1.200" />
      </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
