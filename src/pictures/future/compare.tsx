import { balansarm, balansvoet } from '../echt/drieentwintigste';
import { ladders } from '../echt/buiten';
import type { JSX } from 'react';
import { Box, PAL, r1, Move } from '../kit';

/**
 * Word pictures of "Straks en morgen" (u.future), lesson "Heavier, longer, just as big": two of the
 * same thing side by side, and the one difference is the word. Still pictures.
 */

export default {
  // "zwaarder": heavier (from zwaar: heavy) — a beam balance with the same box on each pan: the left
  // side hangs clearly down, so that box is the heavier one. (Not "zwaar": the iron weight on the floor.)
  // On the intro card the scales are level, then the heavy side goes down.
  'w.zwaarder': () => {
    const pivot = [60, 30] as const;
    const tilt = (16 * Math.PI) / 180;
    const arm = 40;
    const L = [pivot[0] - arm * Math.cos(tilt), pivot[1] + arm * Math.sin(tilt)] as const;
    const R = [pivot[0] + arm * Math.cos(tilt), pivot[1] - arm * Math.sin(tilt)] as const;
    const hang = 34;
    const pan = (px: number, py: number) => (
      <g>
        <path d={`M${r1(px)} ${r1(py)}L${r1(px - 15)} ${r1(py + hang)}M${r1(px)} ${r1(py)}L${r1(px + 15)} ${r1(py + hang)}`} stroke={PAL.steelDark} strokeWidth="1.8" />
        <path d={`M${r1(px - 19)} ${r1(py + hang)}H${r1(px + 19)}L${r1(px + 14)} ${r1(py + hang + 5)}H${r1(px - 14)}Z`} fill={PAL.steel} stroke={PAL.steel} strokeWidth="1.4" />
        <path d={`M${r1(px + 8)} ${r1(py + hang + 0.6)}H${r1(px + 19)}L${r1(px + 14)} ${r1(py + hang + 5)}H${r1(px + 6)}Z`} fill={PAL.steelDark} />
      </g>
    );
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {balansvoet()}
        {/* The boxes on the pans (the same size), each with its pan over its bottom; a pan hangs upright
            while the beam turns */}
        <Move kind="turn" turn={16} at={[60, 30]} once>
          {[L, R].map(([x, y]) => (
            <Move key={x} kind="turn" turn={-16} at={[x, y]} once>
              <Box x={x - 15} y={y + hang - 22} w={24} h={22} depth={7} />
              {pan(x, y)}
            </Move>
          ))}
          <g transform="rotate(-16 60 30)">{balansarm()}</g>
        </Move>
      </g>
    );
  },

  // "langer": longer (from lang: long) — two straight ladders standing side by side, one short and
  // one clearly longer, with a yellow folding rule beside them and a dashed line at the top of the
  // short one. (Not "de ladder": one ladder leaning against a wall.)
  'w.langer': ladders,
} as Record<string, () => JSX.Element>;
