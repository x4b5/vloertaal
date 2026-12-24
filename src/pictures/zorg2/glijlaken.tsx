import { PYJAMA } from '../bed';
import type { JSX } from 'react';
import { Arrow, GRIP, Ground, Hand, Move, PAL, SKIN, Shine, type Pt } from '../kit';
import { Pose } from '../poses';

/** Where the carer's two hands hold the sheet's rolled near edge (y), and the hands' size. */
const EDGE = 79;
const HS = 0.58;
/** The wrist of a "grip" hand turned `turn` degrees, so the bar runs through its GRIP at (x, EDGE). */
const wrist = (x: number, turn: number): Pt => {
  const a = (turn * Math.PI) / 180;
  const [gx, gy] = [GRIP[0] * HS, GRIP[1] * HS];
  return [x - (gx * Math.cos(a) - gy * Math.sin(a)), EDGE - (gx * Math.sin(a) + gy * Math.cos(a))];
};

export default {
  // "het glijlaken": the slide sheet — a care bed from the side with a pillow; a client (Henk) lies on
  // his back on a shiny sky-blue slide sheet; the carer's two hands (in purple sleeves, the arms coming from the front)
  // hold the sheet's rolled near edge, and an arrow shows that sheet and client slide up the bed,
  // towards the head end.
  // On the intro card the sheet, the client and the hands slide along the mattress to the head end (three rounds).
  'w.glijlaken': () => {
    const [ax, ay] = wrist(50, -4);
    const [bx, by] = wrist(86, 4);
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={106} rx={52} ry={4} />
        {/* The bed */}
        <rect x="8" y="44" width="7" height="48" rx="1.6" fill={PAL.wood} />
        <rect x="10" y="84" width="100" height="8" rx="1.6" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
        <rect x="22" y="91" width="5" height="9" rx="1" fill={PAL.steel} />
        <rect x="93" y="91" width="5" height="9" rx="1" fill={PAL.steel} />
        <circle cx="24.5" cy="101" r="4.4" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="1.4" paintOrder="stroke" />
        <circle cx="95.5" cy="101" r="4.4" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="1.4" paintOrder="stroke" />
        <rect x="14" y="70" width="96" height="15" rx="2.4" fill={PAL.mist} />
        <rect x="14" y="70" width="96" height="5" rx="2" fill={PAL.paper} />
        {/* The pillow */}
        <rect x="16" y="58" width="26" height="13" rx="4" fill={PAL.paperShade} />
        <rect x="16" y="58" width="24" height="10" rx="3.4" fill={PAL.white} />
        <Move kind="from" dx={22}>
          {/* The slide sheet: a shiny blue double layer on the mattress, its near edge rolled */}
          <rect x="30" y="66" width="76" height="8" rx="2" fill={PAL.skyShade} />
          <rect x="30" y="65" width="76" height="5" rx="2" fill={PAL.sky} />
          {/* The client, lying on his back on it */}
          <Pose who="henk" x={66} y={60} s={0.98} lean={-90} expr="neutral" gaze={[0, -1]} bare
            clothes={[...PYJAMA, ...PYJAMA, ...PYJAMA]}
            near={[[20.6, 0.4], [40, 0.6]]} far={[[20.6, -0.6], [40, -0.4]]}
            nearFoot={-80} farFoot={-80}
            nearArm={[[-14, -3], [-2, -1.6]]} farArm={[[-15, -4], [-3, -2.6]]}
          />
          {/* The blanket over his legs */}
          <path d="M71 66V56Q73 50.6 80 51Q92 52 103 51.6Q111 52 111 60V66Z" fill={PAL.blueLight} />
          <path d="M71 66V56Q73 50.6 80 51Q77 57 77.6 66Z" fill={PAL.white} />
          <path d="M100 51.7L103 51.6Q111 52 111 60V66H101Q103 58 100 51.7Z" fill={PAL.blue} opacity=".4" />
          <path d={`M28 ${EDGE}H108`} stroke={PAL.skyShade} strokeWidth="7" />
          <path d={`M28 ${EDGE - 1.4}H108`} stroke={PAL.sky} strokeWidth="4" />
          <Shine d="M36 67.4H58" color={PAL.ice} width={2.4} opacity={0.95} />
          {/* The carer's hands round the rolled edge (pose "grip": the edge runs through the fists) */}
          <Hand pose="grip" x={ax} y={ay} rotate={-4} scale={HS} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} arm={60} />
          <Hand pose="grip" x={bx} y={by} rotate={4} scale={HS} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} arm={60} />
        </Move>
        <Arrow from={[96, 30]} to={[50, 30]} color={PAL.sky} width={7} head={12} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
