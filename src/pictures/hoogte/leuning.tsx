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
        {/* The platform: its top seen a little from above, and its front edge */}
        <path d="M14 88H106L110 94H10Z" fill={PAL.paperShade} />
        <rect x="10" y="94" width="100" height="10" rx="1" fill={PAL.steel} />
        <rect x="10" y="94" width="100" height="2.4" fill={PAL.line} />
        {/* The posts */}
        {[18, 64, 102].map((x) => (
          <g key={x}>
            <rect x={x - 3.5} y="34" width="7" height="56" rx="1" fill={PAL.yellow} />
            <rect x={x + 0.6} y="34" width="2.9" height="56" fill={PAL.yellowShade} />
            <rect x={x - 5} y="87" width="10" height="3.4" rx="1" fill={PAL.yellowDark} />
          </g>
        ))}
        {/* The middle rail and the toe board */}
        <rect x="14" y="58" width="92" height="6" rx="1" fill={PAL.yellow} />
        <rect x="14" y="61.4" width="92" height="2.6" fill={PAL.yellowShade} />
        <rect x="14" y="78" width="92" height="9" rx="1" fill={PAL.yellow} />
        <rect x="14" y="83" width="92" height="4" fill={PAL.yellowShade} />
        {/* The top rail: a thick round tube (light on top, shade underneath) */}
        <rect x="10" y={HOLD[1] - 7} width="100" height="14" rx="2" fill={PAL.yellow} />
        <rect x="10" y={HOLD[1] + 1.4} width="100" height="5.6" rx="1.6" fill={PAL.yellowShade} />
        <path d={`M14 ${HOLD[1] - 4}H26M64 ${HOLD[1] - 4}H100`} stroke={PAL.yellowShine} strokeWidth="2" strokeLinecap="round" opacity=".9" />
        {/* The hand round the rail (5 December 2026, pose "grip": the rail through GRIP, the thumb
            over it), the forearm slanting down to the bottom right edge */}
        <Hand pose="grip" x={wx} y={wy} rotate={TURN} scale={S} skin={SKIN.amina} sleeve={[PAL.blue, PAL.blueShade]} arm={96} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
