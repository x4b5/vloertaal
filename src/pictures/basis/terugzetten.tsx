import { gereedschapsbord, klauwhamer } from '../echt/zesentwintigste';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';
import { Langs } from '../film';

export default {
  // "terugzetten": to put back (in its place) — a tool board with the painted shapes of its tools:
  // a wrench and a screwdriver hang in their shapes, and a hand hangs the hammer back in its own
  // dark shape. On the intro card the hammer comes in from the bottom right into its place (once).
  'w.terugzetten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {gereedschapsbord()}
      {/* The hammer, put back by the hand */}
      {/* Up over the hooks, then down until the head rests on them */}
      <Langs ms={3000} at={[80, 95]} weg={[[0, 24, 34, 14], [0.5, 1, -8, 0], [0.62, 0, -8, 0], [0.84, 0, 0, 0]]}>
        {klauwhamer()}
        {/* The fingers round the handle (5 December 2026, pose "rug": we see the back of the hand), the arm up from below */}
        <Hand pose="rug" x={80} y={95} scale={0.78} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={64} />
      </Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
