import type { JSX } from 'react';
import { PAL, Shade, limb } from '../kit';

/** The brown dog of these pictures (./hond.tsx): its coat, shade, ear and light muzzle. */
const DOG = { coat: PAL.wood, shade: PAL.woodShade, ear: PAL.brown, light: PAL.tape };
/** The dog's head, big: its own head units (the eye at about (5.6, -2)) to the 120 box. */
const HEAD = 'translate(36 58) scale(2.1)';

export default {
  // "de muilkorf": the muzzle — the brown dog's head from the side, calm, wearing a basket muzzle: a
  // cage of grey straps round its snout, a strap over the back of its head and one under its jaw.
  'w.muilkorf': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The neck, cut off at the bottom, with its collar */}
      <path d={limb([28, 124], [32, 74], 30, 24)} fill={DOG.coat} />
      <path d="M15 100L44 105" stroke={PAL.red} strokeWidth="5.4" />
      <g transform={HEAD}>
        {/* The head: skull, light muzzle, nose, eye, ear */}
        <Shade color={DOG.shade} opacity={0.7} at={[2, 15, 14, 6]}>
          <path d="M-10 -1Q-10 -11 0 -11Q9 -11 11 -3L20 0.4Q24.6 2 24 6.6Q23.4 11 17 11H5Q-8.4 10 -10 -1Z" fill={DOG.coat} />
        </Shade>
        <path d="M8 4.4L19 3.4Q24.2 4.4 24 6.6Q23.4 11 17 11H6.6Q4.8 7.6 8 4.4Z" fill={DOG.light} />
        <ellipse cx="22.2" cy="2.4" rx="3.3" ry="2.6" fill={PAL.ink} />
        <circle cx="5.6" cy="-2" r="1.8" fill={PAL.ink} />
        <circle cx="6.1" cy="-2.6" r=".6" fill={PAL.white} />
        {/* The straps: over the back of the head (behind the ear) and under the jaw */}
        <path d="M8.6 -4.2Q4 -8.4 -3 -9.4M8.4 12.6Q2 14 -5 12" fill="none" stroke={PAL.steelDark} strokeWidth="1.6" />
        <path d="M-6.4 -10.4Q2.4 -11.8 1.4 -5L-1.4 7.4Q-3 10.8 -6.4 8.6Q-11 4 -10.2 -4.4Q-9.6 -9.4 -6.4 -10.4Z" fill={DOG.ear} />
        {/* The basket round the snout: its rim at the back, the bars along and across */}
        <path d="M8.6 -4.4L20 -2.8Q27.2 -1.6 27.2 5Q27.2 13.4 18.4 13.6H8.6Z" fill="none" stroke={PAL.steelDark} strokeWidth="1.3" />
        <path d="M8.6 1.6Q18 1.6 27 2.6M8.6 7.8Q18 8.4 26.6 8.2M13.6 -3.6V13.6M18.6 -2.9V13.6M23 -1.6V12.4" fill="none" stroke={PAL.steelDark} strokeWidth="1.1" />
        <path d="M8.6 -4.6V13.8" stroke={PAL.steelDark} strokeWidth="2.2" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
