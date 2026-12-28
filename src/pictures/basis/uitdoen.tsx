import { lampBrandt, lampUit, schakelaarUit } from '../echt/bijdingen';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';
import { Film, Langs } from '../film';

export default {
  // "uitdoen": to switch off (the light, a machine) — a finger presses the light switch, and the
  // ceiling lamp above is off: a grey bulb. On the intro card the finger comes to the switch, then
  // the lit yellow bulb goes grey (one fade, once).
  'w.uitdoen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The ceiling lamp: cord, shade, bulb */}
      {lampBrandt()}
      {/* The finger pushes the lower half in; then the lamp goes out */}
      <Film ms={2600} draw={(t) => <>{t > 0.46 && lampUit()}</>} />
      {schakelaarUit()}
      {/* The finger pressing the switch down: its pad on the lower half of the rocker (the press pose
          of 5 December 2026) */}
      <Langs ms={2600} weg={[[0, 14, 22], [0.36, 0.6, 1.4], [0.46, -0.4, -0.8], [0.58, -0.4, -0.8]]}>
        <Hand pose="press" x={98.2} y={97.8} rotate={-22} scale={0.82} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
      </Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
