import { aircoKast } from '../echt/bijdingen';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

/** A small six-armed snowflake centred on (x, y). */
const flake = (x: number, y: number, r: number) => {
  const arms = [0, 60, 120].map((a) => {
    const c = Math.cos((a * Math.PI) / 180) * r;
    const s = Math.sin((a * Math.PI) / 180) * r;
    return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}L${(x + c).toFixed(1)} ${(y + s).toFixed(1)}`;
  });
  return arms.join('');
};

export default {
  // "de airco": the air conditioning — a white split unit high on the wall, its louvre open at the
  // bottom, a small green light, and three blue lines of cold air blowing down with a snowflake.
  // Three rounds: the cold air keeps blowing out of the unit.
  'w.airco': () => (
    <g strokeLinejoin="round">
      {aircoKast()}
      {/* The cold air */}
      <Move kind="from" dy={-20}>
        {[30, 58, 86].map((x) => (
          <path key={x} d={`M${x} 62C${x - 4} 72 ${x + 4} 80 ${x - 2} 92`} fill="none" stroke={PAL.sky} strokeWidth="5" strokeLinecap="round" />
        ))}
        <path d={flake(72, 98, 8)} stroke={PAL.sky} strokeWidth="3.4" strokeLinecap="round" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
