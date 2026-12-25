import { Thermometer } from '../echt/thermometer';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "de graden": the degrees (°C) — a thermometer: a tall glass tube with a round red bulb at the bottom
  // and the red column in it, standing at one of the many even steps of its scale (each step one
  // degree; every fifth a long one); small at the top right, the degree sign (a ring), drawn as a
  // shape. No digits, no sun or snowflake ("de temperatuur" has those): the steps and the ring.
  'w.graden': () => {
    return (
      <g strokeLinejoin="round">
        <Thermometer x={48} y={114} h={110} stand={0.55} />
        {/* The degree sign */}
        <circle cx="94" cy="22" r="9" fill="none" stroke={PAL.sky} strokeWidth="5.6" />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
