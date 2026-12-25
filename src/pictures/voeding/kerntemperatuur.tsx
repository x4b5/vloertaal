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
      <path d="M70 22L77 11" stroke={PAL.slateDark} strokeWidth="10" strokeLinecap="round" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
