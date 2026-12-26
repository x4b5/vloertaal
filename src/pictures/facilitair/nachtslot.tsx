import { deurmetkozijn, nachtschoot, slotkast } from '../echt/vijfentwintigste';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "het nachtslot": the deadlock (the extra lock for the night) — on a wooden door, a sturdy steel lock box
  // with its round key cylinder, its thick bolt shot out into the keeper on the door frame, and a yellow moon above.
  // Once: the bolt shoots out of the lock into the frame.
  'w.nachtslot': () => (
    <g strokeLinejoin="round">
      {/* The door and the frame on the right */}
      {/* Seen a little from the left */}
      <g transform="matrix(.96 .12 0 1 3 -8)">
      {deurmetkozijn()}
      <Move kind="fast" dx={-24} once>
        {nachtschoot()}
      </Move>
      {/* The lock box with its cylinder */}
      {slotkast()}
      </g>
      <path transform="translate(72 -4)" d="M22 8A12 12 0 1 0 34 26A9.5 9.5 0 1 1 22 8Z" fill={PAL.yellow} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
