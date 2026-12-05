import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

/** A point on the barrier: `t` from its left end (0) to its right end (1), `v` from the top rail (0) to the bottom rail (1). */
const at = (t: number, v: number): [number, number] => {
  const x = 18 + t * 84;
  const top = 30 + t * 10;
  const bottom = 84 - t * 6;
  return [x, top + v * (bottom - top)];
};

export default {
  // "het dranghek": the crowd barrier — the steel festival barrier seen a little from the side:
  // a galvanised frame with a top and a bottom rail, a row of upright bars, the hooks that link it
  // to the next one, and at each end a leg standing on a flat foot.
  'w.dranghek': () => {
    const bars = Array.from({ length: 11 }, (_, i) => (i + 1) / 12);
    const [lx, ly] = at(0, 0);
    const [rx, ry] = at(1, 0);
    const [, lb] = at(0, 1);
    const [, rb] = at(1, 1);
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <Ground cx={62} cy={100} rx={52} ry={4} />
        {/* The feet: flat steel strips across the bottom of the legs */}
        <path d={`M${lx - 10} ${lb + 20}L${lx + 10} ${lb + 12}M${rx - 8} ${rb + 17}L${rx + 8} ${rb + 11}`} stroke={PAL.steelDark} strokeWidth="5" />
        {/* The upright bars */}
        <path d={bars.map((t) => { const [x, y1] = at(t, 0); const [, y2] = at(t, 1); return `M${x.toFixed(1)} ${y1.toFixed(1)}V${y2.toFixed(1)}`; }).join('')} stroke={PAL.steel} strokeWidth="2.8" />
        {/* The frame: the top and bottom rails, the two end legs down to the feet */}
        <path d={`M${lx} ${lb + 16}V${ly}L${rx} ${ry}V${rb + 14}`} fill="none" stroke={PAL.steelDark} strokeWidth="5" />
        <path d={`M${lx} ${lb}L${rx} ${rb}`} stroke={PAL.steelDark} strokeWidth="4.4" />
        <path d={`M${lx + 3} ${ly - 1}L${rx - 3} ${ry - 1}`} stroke={PAL.silver} strokeWidth="1.4" />
        <path d={`M${lx - 1.2} ${ly + 4}V${lb + 12}`} stroke={PAL.silver} strokeWidth="1.4" />
        {/* The linking hooks on the right end */}
        <path d={`M${rx} ${ry + 8}H${rx + 6}V${ry + 13}M${rx} ${rb - 8}H${rx + 6}V${rb - 3}`} fill="none" stroke={PAL.steelDark} strokeWidth="2.6" />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
