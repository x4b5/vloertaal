import { Film } from '../film';
import { loop, recht } from '../gang';
import type { JSX } from 'react';
import { TRUI } from '../leven/vreemde';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "weglopen": to walk away — Jada stands on the left; the customer (a stranger)
  // has turned his back on her and strides off to the right, motion lines behind him.
  // On the intro card he walks away from her, then the lines.
  'w.weglopen': () => (
    <Film ms={1700} draw={(t) => <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={52} ry={3.6} />
      <Figure who="jada" x={24} y={104} s={0.8} step={0} expr="disappointed" />
      {/* Speed lines behind him */}
      <g opacity={recht(t, 0.75, 1)}><path d="M62 46H74M58 58H72M62 70H74" fill="none" stroke={PAL.steel} strokeWidth="3" /></g>
      <Figure who="stranger" y={104} s={0.84} step={1} emotion="angry" trui={TRUI} {...loop(t, { x: 92, s: 0.84, n: 2 })} />
    </g>} />
  ),
} as Record<string, () => JSX.Element>;
