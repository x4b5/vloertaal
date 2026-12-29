import { BRAM, Vat } from '../vak/delen';
import { spanningstester, neonlicht } from '../echt/klusspul';
import type { JSX } from 'react';
import { PAL, r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "de spanningzoeker": the voltage tester — a small screwdriver lying on a slant, its red see-through
  // handle with a little lamp glowing orange inside, a steel shaft and a flat tip.
  'w.spanningzoeker': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The end of a wire: its copper is bare */}
      <path d="M124 4Q113 5 110 14L107.500 21" fill="none" stroke={PAL.woodShade} strokeWidth="7" />
      <path d="M123 3Q112 4 109 13L107 20" fill="none" stroke={PAL.wood} strokeWidth="3" />
      <path d="M107 22L103.500 33" stroke="#c9742c" strokeWidth="3.600" />
      {/* The tip goes to the copper; only when it touches it the lamp lights up */}
      <Film ms={2800} draw={(t) => {
        const ver = 1 - zacht(t, 0.08, 0.5);
        return (
          <g transform={`translate(${r1(-16 * ver)} ${r1(12.500 * ver)})`}>
            {spanningstester()}
            <Vat op={[32, 90]} as={148} s={1.8} arm={[-40, -50]} wie={BRAM} />
            {(t > 0.62 || (t > 0.52 && t < 0.56)) && <g transform="translate(10 -7.6)">{neonlicht()}</g>}
          </g>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
