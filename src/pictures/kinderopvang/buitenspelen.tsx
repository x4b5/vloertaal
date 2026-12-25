import { Zon } from '../echt/vast';
import { vlieger } from '../echt/bijmensen';
import type { JSX } from 'react';
import { Move, PAL, SKIN } from '../kit';
import { Child } from '../child';

export default {
  // "buitenspelen": to play outside — a child (the style-B child of child.tsx) runs over the green grass
  // in the sun, a kite on a string high up on the right.
  // On the intro card the kite sways in the wind on its string (playing: three rounds).
  'w.buitenspelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The sun */}
      <Zon x={24} y={24} r={13} />
      {/* The grass */}
      <path d="M8 104Q8 94 20 94H100Q112 94 112 104V106H8Z" fill={PAL.leaf} />
      <path d="M80 94H100Q112 94 112 104V106H80Z" fill={PAL.leafShade} />
      {/* The child (child.tsx), running to the right, the kite's string in its raised hand */}
      <Child
        x={44} y={99} s={1.12} age="child" step={1} skin={SKIN.jada} hair="tails" tone="dark" lash
        top={[PAL.orange, PAL.orangeShade]} legs={[PAL.navyLight, PAL.navy]} shoes={PAL.red} expr="joy"
        near={[[13.4, -46.4], [19.4, -52.6]]} far={[[-12.4, -34], [-16.6, -26]]}
      />
      {/* The kite on its string, swaying from the hand */}
      <Move kind="turn" turn={28} at={[66, 40]}>
        <path d="M66 40Q86 40 96 23" fill="none" stroke={PAL.steelDark} strokeWidth="1.2" />
        {vlieger()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
