import { oorthermometer } from '../echt/zorgding';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';
import { ChildBust } from '../child';

export default {
  // "temperaturen": to take the temperature — an adult's hand holds a white ear thermometer to a
  // toddler's ear (the style-B child of child.tsx); on its little screen a red bar rises.
  // On the intro card the red bar on the screen rises (measuring: three rounds).
  'w.temperaturen': () => (
    <g>
      {/* The toddler (child.tsx): head and shoulders, its ear to the thermometer */}
      <ChildBust x={64} y={126} turn="r" scale={0.92} age="toddler" skin={SKIN.jada} hair="short" tone="dark" shirt={[PAL.green, PAL.greenShade]} expr="neutral" look={[-1, 0]} />
      <g transform="translate(9 53) scale(.64)">
        <Move kind="grow" grow={0.98}>{oorthermometer()}</Move>
      </g>
      {/* The adult's fist round the handle, the arm in from the left (5 December 2026, pose "grip") */}
      <Hand pose="grip" x={18} y={105} rotate={90} scale={0.62} skin={SKIN.bram} sleeve={[PAL.purple, PAL.purpleShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
