import '../handwerk';
import { leuning } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Hand, PAL, SKIN, type Pt } from '../kit';

/** Where the bar runs through the hand of pose "stang". */
const STANG: Pt = [0, -21];
/** The middle of the top rail where the hand holds it, the hand's turn and size. */
const HOLD: Pt = [42, 34];
const TURN = -20;
const S = 1.02;

/** The wrist, so that the hand's STANG lies on HOLD (the rail runs through the fist). */
const wrist = (): Pt => {
  const a = (TURN * Math.PI) / 180;
  const [gx, gy] = [STANG[0] * S, STANG[1] * S];
  return [HOLD[0] - (gx * Math.cos(a) - gy * Math.sin(a)), HOLD[1] - (gx * Math.sin(a) + gy * Math.cos(a))];
};

export default {
  // "de leuning": the railing — a yellow guard rail along the edge of a concrete platform: three
  // posts, a thick round top rail, a middle rail and a toe board; a hand holds on to the top rail:
  // the fist round the tube (pose "stang": the back of the hand, the fingers over the rail), the forearm in a blue sleeve coming up at a slant from the bottom right.
  'w.leuning': () => {
    const [wx, wy] = wrist();
    return (
      <g>
        {leuning()}
        {/* The hand round the rail (5 December 2026, pose "stang": the rail through STANG, the thumb
            under it), the forearm slanting down to the bottom right edge */}
        <Hand pose="stang" x={wx} y={wy} rotate={TURN} scale={S} skin={SKIN.amina} sleeve={[PAL.blue, PAL.blueShade]} arm={96} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
