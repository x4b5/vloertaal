import { gereedschapsbord, klauwhamer } from '../echt/zesentwintigste';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "terugzetten": to put back (in its place) — a tool board with the painted shapes of its tools:
  // a wrench and a screwdriver hang in their shapes, and a hand hangs the hammer back in its own
  // dark shape. On the intro card the hammer comes in from the bottom right into its place (once).
  'w.terugzetten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {gereedschapsbord()}
      {/* The hammer, put back by the hand */}
      <Move kind="from" dx={22} dy={30} once>
        {klauwhamer()}
        {/* The fingers round the handle (5 December 2026, pose "rug": we see the back of the hand), the arm up from below */}
        <Hand pose="rug" x={80} y={95} scale={0.78} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={36} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
