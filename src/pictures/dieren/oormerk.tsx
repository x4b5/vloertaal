import { type JSX } from 'react';
import { PAL, Shade } from '../kit';
import { KoeKop } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */

/** The white of the cow and its shade side; the black patches and their lighter rim for the dark card. */
const COW = { white: PAL.paper, shade: PAL.paperShade, far: PAL.mist, patch: PAL.ink, rim: PAL.steelDark, pink: PAL.redLight, pinkShade: '#d99a90' };


export default {
  // "het oormerk": the ear tag — the head of the cow of "de koe", close: in her ear the yellow ear
  // tag, a round stud through the ear and the flat tag hanging from it, with a row of dots (no
  // digits).
  'w.oormerk': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The neck, off to the bottom right */}
      <Shade color={PAL.steel} opacity={0.3} at={[100, 110, 30, 20]}>
        <path d="M60 30Q90 34 116 62L118 120H56Q64 96 54 74Z" fill={COW.white} />
      </Shade>
      <path d="M86 40Q84 58 98 66Q110 70 118 64V56Q104 42 86 40Z" fill={COW.patch} stroke={COW.rim} strokeWidth="2.6" paintOrder="stroke" />
      <g transform="translate(-14 -40) scale(2.3)">
        <KoeKop />
      </g>
      {/* The tag: the stud through the ear, the flat tag hanging from it */}
      <path d="M86 32H104L106 60Q106 64 102 64H90Q86 64 86 60Z" fill={PAL.yellow} transform="rotate(-8 95 32)" />
      <path d="M100 32H104L106 60Q106 64 102 64H100Z" fill={PAL.yellowShade} transform="rotate(-8 95 32)" />
      <circle cx="95" cy="30" r="4.4" fill={PAL.yellowShade} />
      <circle cx="95" cy="30" r="2.2" fill={PAL.yellow} />
      <g transform="rotate(-8 95 32)">
        <circle cx="90.6" cy="50" r="1.8" fill={PAL.ink} />
        <circle cx="95.6" cy="50" r="1.8" fill={PAL.ink} />
        <circle cx="100.6" cy="50" r="1.8" fill={PAL.ink} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
