import { binnenband } from '../echt/ambacht';
import type { JSX } from 'react';
import { Hand, PAL, SKIN, Move } from '../kit';

export default {
  // "plakken": to patch — a finger presses a round patch (black, an orange edge) onto a red inner tube
  // lying across the card; beside it the small silver tube of glue with its cap.
  // On the intro card the finger comes down and presses the patch on.
  'w.plakken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {binnenband()}
      {/* The finger pressing the patch on */}
      <Move kind="from" dy={-22}><Hand pose="press" x={53} y={20} rotate={180} scale={0.92} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} /></Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
