import { plasDruppel, plasKring, waterplas } from '../echt/huisspul';
import type { JSX } from 'react';
import { Film } from '../film';
import { r1 } from '../kit';
import { zacht } from '../gang';

export default {
  // "de plas": the puddle — a blue puddle with a light shine on a grey floor, one drop falling into it
  // and the rings it makes. Only the puddle: no warning sign (other pictures have that).
  'w.plas': () => (
    <g>
      {waterplas()}
      <Film ms={4200} draw={(t) => {
        // Each drop falls faster and faster; where it lands a ring goes out over the water
        const p = t >= 1 ? 1 : (t * 2) % 1;
        const val = p < 0.4 ? 36 * (p / 0.4) ** 2 : 0;
        const ring = p < 0.4 ? 1 : 0.15 + 0.85 * zacht(p, 0.4, 0.9);
        const druppel = p < 0.4 ? 1 : zacht(p, 0.7, 0.98);
        return (
          <g>
            <g transform={`translate(60 80.500) scale(${ring.toFixed(2)}) translate(-60 -80.500)`} opacity={r1(p < 0.4 ? 1 - p * 2.500 : 1)}>{plasKring()}</g>
            {druppel > 0 && <g transform={`translate(0 ${r1(val)}) translate(60 15) scale(${druppel.toFixed(2)}) translate(-60 -15)`}>{plasDruppel()}</g>}
          </g>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
