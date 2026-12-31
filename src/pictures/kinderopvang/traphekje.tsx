import { trapHek, trapInHuis, trapSlot } from '../echt/zestiende';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "het traphekje": the stair gate — the stairs in a house from the foot, with a rail and a newel post, and a
  // white gate across them from the wall to the post, closed: the hinges on the left, the lock on the right.
  // On the intro card the gate swings shut from its hinges on the left, once.
  'w.traphekje': () => (
    <g>
      {trapInHuis()}
      <Move kind="grow" grow={0.35} once>
        {trapHek()}
      </Move>
      {trapSlot()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
