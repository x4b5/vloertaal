import { leuning } from '../echt/werkplaats';
import type { JSX } from 'react';
import { GRIP, Hand, PAL, SKIN, type Pt } from '../kit';

/** The middle of the top rail where the hand holds it, the hand's turn and size. */
const HOLD: Pt = [42, 34];
const TURN = -20;
const S = 1.02;

/** The wrist, so that the hand's GRIP lies on HOLD (the rail runs through the fist). */
const wrist = (): Pt => {
  const a = (TURN * Math.PI) / 180;
  const [gx, gy] = [GRIP[0] * S, GRIP[1] * S];
  return [HOLD[0] - (gx * Math.cos(a) - gy * Math.sin(a)), HOLD[1] - (gx * Math.sin(a) + gy * Math.cos(a))];
};

export default {
  // "de leuning": the railing — a yellow guard rail along the edge of a concrete platform: three
  // posts, a thick round top rail, a middle rail and a toe board; a hand holds on to the top rail:
  // the fist round the tube (pose "grip": the rail runs through it and shows on both sides, the
  // thumb over the front), the forearm in a blue sleeve coming up at a slant from the bottom right.
  'w.leuning': () => {
    const [wx, wy] = wrist();
    return (
      <g>
        {leuning()}
        {/* The hand round the rail (5 December 2026, pose "grip": the rail through GRIP, the thumb
            over it), the forearm slanting down to the bottom right edge */}
        <Hand pose="grip" x={wx} y={wy} rotate={TURN} scale={S} skin={SKIN.amina} sleeve={[PAL.blue, PAL.blueShade]} arm={96} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
