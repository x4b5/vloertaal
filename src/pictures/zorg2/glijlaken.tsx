import { beendeken, glijdoek, zorgbed } from '../echt/figspul2';
import '../handwerk';
import { PYJAMA } from '../bed';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { GRIP, Hand, Move, PAL, SKIN, type Pt } from '../kit';
import { Pose } from '../poses';

/** Where the carer's two hands hold the sheet's rolled near edge (y), and the hands' size. */
const EDGE = 77;
const HS = 0.42;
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
        {zorgbed()}
        <Move kind="from" dx={22}>
          {/* The slide sheet: a shiny blue double layer on the mattress, its near edge rolled */}
          {glijdoek()}
          {/* The client, lying on his back on it */}
          <Pose who="henk" x={66} y={63} s={0.98} lean={-90} expr="neutral" gaze={[0, -1]} bare
            clothes={[...PYJAMA, ...PYJAMA, ...PYJAMA]}
            near={[[20.6, 0.4], [40, 0.6]]} far={[[20.6, -0.6], [40, -0.4]]}
            nearFoot={-80} farFoot={-80}
            nearArm={[[-14, -3], [-2, -1.6]]} farArm={[[-15, -4], [-3, -2.6]]}
          />
          {/* The blanket over his legs */}
          <g transform="translate(0 2.600)">{beendeken()}</g>
          {/* The carer's hands round the rolled edge (pose "rug": their backs towards us) */}
          <Hand pose="rug" x={ax} y={ay} rotate={-8} scale={HS} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} arm={125} mouw={-4} />
          <Hand pose="rug" mirror x={bx} y={by} rotate={8} scale={HS} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} arm={125} mouw={4} />
        </Move>
        <Arrow from={[96, 30]} to={[50, 30]} color={PAL.sky} width={7} head={12} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
