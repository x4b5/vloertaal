import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shade, limb } from '../kit';

/** The brown dog of these pictures (./hond.tsx): its coat, shade, ear and light muzzle. */
const DOG = { coat: PAL.wood, shade: PAL.woodShade, ear: PAL.brown, light: PAL.tape };
/** The dog's head, big and tilted up a little into the hand: its own head units to the 120 box. */
const HEAD = 'translate(40 66) rotate(-6) scale(2)';

export default {
  // "aaien": to stroke, to pet — a hand laid flat on the brown dog's head, stroking it from the brow
  // back over the crown; the dog is calm, its eyes shut, a small smile; a small red heart.
  'w.aaien': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The neck, cut off at the bottom, with its collar */}
      <path d={limb([30, 124], [36, 82], 30, 24)} fill={DOG.coat} />
      <path d="M17 104L46 108" stroke={PAL.red} strokeWidth="5.4" />
      <g transform={HEAD}>
        <Shade color={DOG.shade} opacity={0.7} at={[2, 15, 14, 6]}>
          <path d="M-10 -1Q-10 -11 0 -11Q9 -11 11 -3L20 0.4Q24.6 2 24 6.6Q23.4 11 17 11H5Q-8.4 10 -10 -1Z" fill={DOG.coat} />
        </Shade>
        <path d="M8 4.4L19 3.4Q24.2 4.4 24 6.6Q23.4 11 17 11H6.6Q4.8 7.6 8 4.4Z" fill={DOG.light} />
        <ellipse cx="22.2" cy="2.4" rx="3.3" ry="2.6" fill={PAL.ink} />
        {/* A content smile, the eyes shut */}
        <path d="M21.4 7.6Q17.6 10.2 13.6 8" fill="none" stroke={DOG.ear} strokeWidth="1" />
        <path d="M3.2 -2.2Q5.6 0 8 -2.2" fill="none" stroke={PAL.ink} strokeWidth="1.1" />
        <path d="M-6.4 -10.4Q2.4 -11.8 1.4 -5L-1.4 7.4Q-3 10.8 -6.4 8.6Q-11 4 -10.2 -4.4Q-9.6 -9.4 -6.4 -10.4Z" fill={DOG.ear} />
      </g>
      {/* The hand, flat on the crown, fingers pointing back (the side pose of 5 December 2026, palm
          down); the way it strokes */}
      <Hand pose="side" x={76} y={39} rotate={-96} scale={0.7} skin={SKIN.bram} sleeve={[PAL.green, PAL.greenShade]} mirror />
      <path d="M32 24Q46 18 60 22" fill="none" stroke={PAL.line} strokeWidth="2.6" />
      <path d="M32 24L36.6 19.8M32 24L37.6 26.4" fill="none" stroke={PAL.line} strokeWidth="2.6" />
      {/* The heart */}
      <path d="M98 34C94.6 30.6 89 28.4 89 24C89 21.2 91 19.4 93.4 19.4C95.6 19.4 97 20.6 98 22.2C99 20.6 100.4 19.4 102.6 19.4C105 19.4 107 21.2 107 24C107 28.4 101.4 30.6 98 34Z" fill={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
