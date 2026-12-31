import { type JSX } from 'react';
import { PAL } from '../kit';
import { KoeKop, halsOormerk } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */


export default {
  // "het oormerk": the ear tag — the head of the cow of "de koe", close: in her ear the yellow ear
  // tag, a round stud through the ear and the flat tag hanging from it, with a row of dots (no
  // digits).
  'w.oormerk': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The neck, off to the bottom right */}
      {halsOormerk()}
      <g transform="translate(-14 -40) scale(2.3)">
        <KoeKop kaal />
      </g>
      <g transform="translate(26.6 7.5) scale(.72)">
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
    </g>
  ),
} as Record<string, () => JSX.Element>;
