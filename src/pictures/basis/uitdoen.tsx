import { lampBrandt, lampUit, schakelaarUit } from '../echt/bijdingen';
import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "uitdoen": to switch off (the light, a machine) — a finger presses the light switch, and the
  // ceiling lamp above is off: a grey bulb. On the intro card the finger comes to the switch, then
  // the lit yellow bulb goes grey (one fade, once).
  'w.uitdoen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The ceiling lamp: cord, shade, bulb */}
      {lampBrandt()}
      <Move kind="show" once>{lampUit()}</Move>
      {schakelaarUit()}
      {/* The finger pressing the switch down: its pad on the lower half of the rocker (the press pose
          of 5 December 2026) */}
      <Move kind="from" dx={-22} dy={22}>
        <Hand pose="press" x={98.2} y={97.8} rotate={-22} scale={0.82} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
