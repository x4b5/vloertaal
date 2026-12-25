import { bus } from '../echt/voertuigen';
import { trein } from '../echt/trein';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { CurveArrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "overstappen": to change (to another train or bus) — on the left a yellow train, on the right a red
  // bus, both seen from the front; a traveller with a bag walks from the train to the bus, a curved
  // sky-blue arrow over her goes from the one to the other. On the intro card she walks over from the
  // train to the bus (once: she changes).
  'w.overstappen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The train behind, the bus in front of it */}
      <g transform="translate(-6 -6) scale(.62)">{trein()}</g>
      <g transform="translate(47 41) scale(.62)">{bus()}</g>
      {/* The arrow from the train to the bus */}
      <CurveArrow from={[78, 24]} to={[100, 48]} bend={-9} color={PAL.sky} width={6} head={11} />
      {/* The traveller with her bag, walking to the right */}
      <Move kind="slow" dx={-24} once>
        <Figure who="jada" x={34} y={108} s={0.46} step={0.75} near={[[13.6, -59], [14.2, -46]]}>
          <path d="M15 -46Q17 -51 20 -46" fill="none" stroke={PAL.orangeShade} strokeWidth="1.6" />
          <path d="M11.4 -46H23.6Q25 -46 25 -44.6V-32.4Q25 -31 23.6 -31H11.4Q10 -31 10 -32.4V-44.6Q10 -46 11.4 -46Z" fill={PAL.orange} />
          <path d="M20 -46H23.6Q25 -46 25 -44.6V-32.4Q25 -31 23.6 -31H20Z" fill={PAL.orangeShade} />
        </Figure>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
