import { transferAchter, transferBlad } from '../echt/bijdingen';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';
import { Pose } from '../poses';

export default {
  // "de transferplank": the transfer board — a smooth wooden board bridges from the seat of a wheelchair (left)
  // to the edge of the bed (right); Henk, the client, sits on it facing us and slides over it to the bed (an
  // arrow to the right); Amina, behind the bed, helps with a hand at his shoulder.
  'w.transferplank': () => (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(9 20) scale(0.84)">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      {/* Amina stands behind him, her hand on his back */}
      <Figure who="amina" x={92} y={100} s={1.02} left step={0.1} expr="pleased" gaze={[-1, 0.4]} near={[[10, -57], [19, -62]]} />
      {/* The bed's end */}
      {transferAchter()}
      {transferBlad()}
      {/* Henk sits on the board from the side, his feet on the floor, a hand on the board */}
      <Pose who="henk" x={62} y={66} s={1.22} expr="pleased" thighFront
        clothes={[PAL.clay, PAL.clayShade, PAL.clay, PAL.clayShade, '#5d6a76', PAL.slate]}
        near={[[20, 0.4], [21, 26]]} far={[[18, 1], [18, 26]]}
        nearArm={[[8, -13], [15, -3.6]]} farArm={[[-1, -13], [11, -5]]} />
      <Arrow from={[52, -11]} to={[94, -11]} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
