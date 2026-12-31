import { LeaveCalendar } from '../gedeeld';
import { Pose } from '../poses';
import type { JSX } from 'react';
import { Ground, PAL, SKIN } from '../kit';
import { Child } from '../child';

export default {
  // "het ouderschapsverlof": the parental leave — the leave calendar, and a toddler that holds its
  // parent's big hand (from off the card): time off to be with your young child.
  'w.ouderschapsverlof': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <LeaveCalendar />
      <Ground cx={78} cy={106} rx={38} ry={4} />
      {/* The parent, whole, the child's hand in his */}
      <Pose who="bram" bare x={97} y={62} s={0.98} left lean={3} tilt={6} expr="pleased" gaze={[1, 0.6]} clothes={[PAL.sky, PAL.skyShade, PAL.sky, PAL.skyShade, PAL.navyLight, PAL.navy]}
        near={[[4, 21], [6, 41]]} far={[[-1, 21], [-4, 41]]} nearArm={[[9, -16], [16, 1]]} />
      {/* The toddler, its hand up round the parent's fingers */}
      <Child
        x={61} y={105} s={1.16} age="toddler" step={0.2} skin={SKIN.bram} hair="short" tone="brown"
        top={[PAL.yellow, PAL.yellowShade]} sleeves="short" legs={[PAL.blue, PAL.blueShade]} dungarees shoes={PAL.red} expr="joy"
        near={[[11, -27], [17, -33]]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
