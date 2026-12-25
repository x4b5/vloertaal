import { achterwiel, fietsBlauw, voorwiel } from '../echt/fietszij';
import { Pose } from '../poses';
import { Ground, PAL } from '../kit';

/** "fietsen": Jada on a bike, seen from the side. */
export const dorpFietser = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <Ground cx={60} cy={108} rx={50} ry={3.6} />
    {achterwiel()}
    {voorwiel()}
    {fietsBlauw()}
    {/* The whole of her from the side, on the saddle: one foot on the low pedal, the hands on the bar */}
    <Pose who="jada" x={47} y={57} s={0.84} lean={16} tilt={-8} expr="pleased" gaze={[1, 0]}
      near={[[17, 15], [12, 37]]} far={[[19, 8], [7, 24]]} nearArm={[[25, -20], [38, -15]]} farArm={[[27, -20], [40, -15]]} />
  </g>
);
