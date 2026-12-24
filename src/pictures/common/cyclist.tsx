import { Pose } from '../poses';
import { Ground, PAL } from '../kit';

/** "fietsen": Jada on a bike, seen from the side. */
export const dorpFietser = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <Ground cx={60} cy={108} rx={50} ry={3.6} />
    {[28, 92].map((x) => <g key={x}><circle cx={x} cy="86" r="19" fill="none" stroke={PAL.tyre} strokeWidth="5" /><circle cx={x} cy="86" r="3" fill={PAL.steel} /><path d={`M${x - 16} 86H${x + 16}M${x} 70V102`} stroke={PAL.line} strokeWidth="1.4" /></g>)}
    <path d="M28 86H56L46 62ZM56 86L82 58L92 86M46 62L82 60" fill="none" stroke={PAL.red} strokeWidth="5" />
    <path d="M40 60H53" stroke={PAL.slateDark} strokeWidth="6" />
    <path d="M56 86L60 92M56 86L52 80" stroke={PAL.steelDark} strokeWidth="3" />
    <path d="M82 60L77 46H84" fill="none" stroke={PAL.steelDark} strokeWidth="4.4" />
    {/* The whole of her from the side, on the saddle: one foot on the low pedal, the hands on the bar */}
    <Pose who="jada" x={47} y={57} s={0.84} lean={16} tilt={-8} expr="pleased" gaze={[1, 0]}
      near={[[17, 15], [12, 37]]} far={[[19, 8], [7, 24]]} nearArm={[[25, -20], [38, -15]]} farArm={[[27, -20], [40, -15]]} />
    <path d="M4 60H16M2 72H10" stroke={PAL.line} strokeWidth="3.4" />
  </g>
);
