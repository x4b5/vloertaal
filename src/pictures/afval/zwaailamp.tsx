import { zwaailamp } from '../echt/signaal';
import type { JSX } from 'react';
import { PAL, r1 } from '../kit';
import { Film } from '../film';

export default {
  // "de zwaailamp": the flashing light — a big orange rotating beacon up close on the yellow roof of
  // a machine: a dark base, a ribbed orange dome lit from inside, and orange beams of light to the
  // sides.
  // On the intro card the beams appear: the light goes on (once, one fade, never a flash).
  'w.zwaailamp': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {zwaailamp()}
      <Film ms={4200} draw={(t) => {
        // The mirror turns round the lamp: the beam comes past from left to right, each ray in its turn
        const h = t * Math.PI * 8;
        const licht = (x: number) => (t >= 1 ? 1 : r1(Math.max(0.1, Math.cos(h - x)) * 10) / 10);
        return (
          <>
            {t < 1 && Math.cos(h) > 0 && <ellipse cx={r1(60 + 15 * Math.sin(h))} cy="62" rx={r1(1.5 + 8 * Math.cos(h))} ry="22" fill="#fffbe6" opacity=".8" />}
            <g stroke={PAL.orangeLight} strokeWidth="6">
              {(['M28 52H12', 'M30 34L18 22', 'M60 16V8', 'M90 34L102 22', 'M92 52H108'] as const).map((d, i) => <path key={d} d={d} opacity={licht((i - 2) * 0.6)} />)}
            </g>
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
