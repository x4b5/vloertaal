import { Thermometer } from '../echt/thermometer';
import { Zon } from '../echt/vast';
import type { JSX } from 'react';
import { Ground, Move, PAL } from '../kit';

export default {
  // "de temperatuur": the temperature — a big thermometer with a scale; its red column stands halfway. At
  // the top a sun (warm), at the bottom a snowflake (cold): how warm or cold it is.
  // On the intro card the red column goes up and down to its value: three rounds (a meter that reads).
  'w.temperatuur': () => (
    <g strokeLinejoin="round">
      <Ground cx={56} cy={106} rx={20} ry={3} />
      <Thermometer x={50} y={110} h={106} stand={0.6} om={(v) => <Move kind="sag" grow={0.4}>{v}</Move>} />
      {/* Warm at the top */}
      <Zon x={95} y={26} r={11} />
      {/* Cold at the bottom */}
      <g stroke={PAL.sky} strokeWidth="3" strokeLinecap="round">
        <path d="M96 74V96M86.5 79.5L105.5 90.5M86.5 90.5L105.5 79.5" />
        <path d="M92 75L96 78L100 75M92 95L96 92L100 95" fill="none" strokeWidth="2.2" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
