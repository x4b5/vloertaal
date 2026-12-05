import type { JSX } from 'react';
import { Motion, PAL, SKIN, Shade, limb } from '../kit';

/** The brown dog of these pictures (./hond.tsx): its coat, shade, ear and light muzzle. */
const DOG = { coat: PAL.wood, shade: PAL.woodShade, ear: PAL.brown, light: PAL.tape };
/** The dog's head, big: its own head units (the eye at about (5, -2)) to the 120 box. */
const HEAD = 'translate(36 50) scale(2)';

export default {
  // "bijten": to bite — the brown dog's head from the side, its jaws open and its teeth closed on a
  // forearm in a blue sleeve that comes in from the right; short red lines where it bites (no blood).
  'w.bijten': () => {
    const [skin, skinShade] = SKIN.bram;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* The neck, cut off at the bottom, with its collar */}
        <path d={limb([28, 122], [33, 68], 28, 23)} fill={DOG.coat} />
        <path d="M17 92L42 98" stroke={PAL.red} strokeWidth="5.4" />
        <g transform={HEAD}>
          {/* The inside of the open mouth */}
          <path d="M-1 6.4L22.6 5.4L20 15.6L1 14.6Z" fill={PAL.mouth} />
        </g>
        {/* The forearm in the mouth: the sleeve and cuff from the right, the wrist between the jaws */}
        <path d={limb([128, 73], [94, 71.4], 20, 18.4)} fill={PAL.blue} />
        <path d={limb([98, 71.6], [93, 71.4], 18.6, 18.4)} fill={PAL.blueShade} />
        <path d={limb([93, 71.4], [52, 70], 14, 12.4)} fill={skin} />
        <path d="M92 76.4L60 75.4" stroke={skinShade} strokeWidth="2.6" />
        <g transform={HEAD}>
          {/* The lower jaw, dropped open, and its teeth */}
          <path d="M-1.4 8L17.4 13Q21.4 14.2 20.4 16.6Q19 18.8 14.6 18.2L1 15.8Q-4.4 13.8 -1.4 8Z" fill={DOG.coat} />
          <path d="M3 15.4L14.6 17.4Q18.6 18 19.6 16.4" fill="none" stroke={DOG.shade} strokeWidth=".8" />
          <path d="M14.4 13.6L15.6 9.6L17 14ZM10.4 12.6L11.2 10.4L12.2 12.9ZM7.4 11.8L8 10L8.8 12.1Z" fill={PAL.white} />
          {/* The skull and the upper jaw, the light muzzle, the black nose */}
          <Shade color={DOG.shade} opacity={0.7} at={[2, 14, 14, 6]}>
            <path d="M-10 -1Q-10 -11 0 -11Q9 -11 11 -3L20 0.4Q24.6 2 24 5Q23.4 7 20 6.6H8Q2 7.4 -1.6 10.4Q-9 8 -10 -1Z" fill={DOG.coat} />
          </Shade>
          <path d="M9 2L19.4 1.2Q24.2 2.4 24 5Q23.4 7 20 6.6H9Q7 4.4 9 2Z" fill={DOG.light} />
          <ellipse cx="22.2" cy="2" rx="3.2" ry="2.5" fill={PAL.ink} />
          {/* The upper teeth, the big canine in front */}
          <path d="M17.2 6.4L18.6 11L20 6.4ZM12.8 6.6L13.6 9.4L14.6 6.6ZM9.6 6.6L10.2 8.8L11 6.6Z" fill={PAL.white} />
          {/* A cross eye under a low brow, the ear */}
          <path d="M2.4 -4.6L8.4 -3" stroke={DOG.ear} strokeWidth="1.2" />
          <circle cx="5.6" cy="-1.6" r="1.7" fill={PAL.ink} />
          <path d="M-6.4 -10.4Q2.4 -11.8 1.4 -5L-1.4 7.4Q-3 10.8 -6.4 8.6Q-11 4 -10.2 -4.4Q-9.6 -9.4 -6.4 -10.4Z" fill={DOG.ear} />
        </g>
        {/* Where it bites: short red lines over and under the arm */}
        <Motion x={90} y={62} dir={-50} spread={70} n={3} len={7} gap={5} color={PAL.red} width={3} />
        <Motion x={78} y={88} dir={70} spread={70} n={3} len={7} gap={5} color={PAL.red} width={3} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
