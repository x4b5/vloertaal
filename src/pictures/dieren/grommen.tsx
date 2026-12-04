import type { JSX } from 'react';
import { PAL, Shade, limb } from '../kit';

/** The brown dog of these pictures (./hond.tsx): its coat, shade, ear and light muzzle. */
const DOG = { coat: PAL.wood, shade: PAL.woodShade, ear: PAL.brown, light: PAL.tape };
/** The dog's head, big: its own head units (the eye at about (5.6, -2)) to the 120 box. */
const HEAD = 'translate(46 58) scale(2)';

export default {
  // "grommen": to growl — the brown dog's head from the side, its ears laid back, the brow low, the
  // nose wrinkled and the lips drawn up over its teeth; a red zigzag in front of its mouth for the
  // low, rough sound (no letters).
  'w.grommen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The neck, cut off at the bottom, with its collar */}
      <path d={limb([38, 124], [42, 74], 28, 23)} fill={DOG.coat} />
      <path d="M26 100L53 105" stroke={PAL.red} strokeWidth="5.4" />
      <g transform={HEAD}>
        {/* The ear, laid back flat */}
        <path d="M-6.4 -10.4Q2.4 -11.8 1.4 -5L-1.4 7.4Q-3 10.8 -6.4 8.6Q-11 4 -10.2 -4.4Q-9.6 -9.4 -6.4 -10.4Z" fill={DOG.ear} transform="rotate(24 -3 -9)" />
        {/* The inside of the mouth, the lower jaw */}
        <path d="M2 6.6H22L21 10.6H2Z" fill={PAL.mouth} />
        <path d="M0 9.4L20 9.8Q23 10.6 22 12.8Q20.6 14.8 16 14.6H4Q-2.4 13.2 0 9.4Z" fill={DOG.coat} />
        {/* The skull and the upper jaw, the lip drawn up */}
        <Shade color={DOG.shade} opacity={0.7} at={[2, 14, 14, 6]}>
          <path d="M-10 -1Q-10 -11 0 -11Q9 -11 11 -3L20 0.4Q24.6 2 24 4.4Q23.6 6 21 6H8Q2 7 -1 9.6Q-8.6 7.4 -10 -1Z" fill={DOG.coat} />
        </Shade>
        <path d="M9 1.6L19.4 1Q24.2 2.2 24 4.4Q23.6 6 21 6H9Q7 3.8 9 1.6Z" fill={DOG.light} />
        {/* The gum and the bared teeth, the canines long */}
        <path d="M7 5.4H21.4V6.8H7Z" fill={PAL.redLight} />
        <path d="M7 6.6H21.2L20.6 8H7.4ZM16.8 6.8L17.8 10.8L18.8 6.8ZM8 6.8L8.8 9.4L9.6 6.8Z" fill={PAL.white} />
        <path d="M5 10.4H19.6L19.2 11.2H5.2ZM13.4 11L14.4 7.6L15.4 11Z" fill={PAL.white} />
        <ellipse cx="22.2" cy="1.6" rx="3.3" ry="2.5" fill={PAL.ink} />
        {/* The wrinkles on the nose */}
        <path d="M11.6 -3.4Q13.4 -1.6 12.6 0.4M15 -2.2Q16.8 -0.4 16 1.2" fill="none" stroke={DOG.shade} strokeWidth=".9" />
        {/* A low, frowning brow over the eye */}
        <path d="M1.6 -6L8.6 -3.4" stroke={DOG.ear} strokeWidth="1.3" />
        <circle cx="5.4" cy="-2" r="1.7" fill={PAL.ink} />
      </g>
      {/* The growl: a red zigzag going out from the mouth */}
      <path d="M97 62L100 57.4L103 62L106 57.4L109 62M97 73L100 68.4L103 73L106 68.4L109 73" fill="none" stroke={PAL.red} strokeWidth="2.8" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
