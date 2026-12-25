import type { JSX } from 'react';
import { PAL } from '../kit';
import { Glove } from '../gear';
import { stukken } from '../echt/textiel';

/** A small snowflake: three crossing bars. */
const flake = (x: number, y: number, r: number) =>
  [0, 60, 120].map((a) => {
    const t = (a * Math.PI) / 180;
    return `M${(x - Math.cos(t) * r).toFixed(1)} ${(y - Math.sin(t) * r).toFixed(1)}L${(x + Math.cos(t) * r).toFixed(1)} ${(y + Math.sin(t) * r).toFixed(1)}`;
  }).join('');

export default {
  // "de thermokleding": the thermal clothes (warm clothes for the cold) — a thick padded freezer jacket
  // in work blue with puffy quilted bands, a high collar, dark knitted cuffs and a zip, and a pair of
  // thick gloves in front; a sky-blue snowflake beside it says: for the cold.
  'w.thermokleding': () => (
    <g strokeLinejoin="round">
      {/* The padded jacket with its high collar */}
      <g transform="translate(-6 -2) scale(1.04)">{stukken.winterjas()}</g>
      {/* The pair of thick insulated gloves in front (the gear's freezer glove) */}
      <Glove kind="thermo" x={79} y={107} rotate={-10} s={0.44} />
      <Glove kind="thermo" x={99} y={107} rotate={10} s={0.44} mirror />
      {/* The snowflake: for the cold */}
      <path d={flake(104, 18, 9)} stroke={PAL.sky} strokeWidth="3" strokeLinecap="round" />
      <circle cx="104" cy="18" r="2.6" fill={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
