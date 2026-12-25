import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, PAL, Shade, Shine } from '../kit';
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
      <Figure who="amina" x={41} y={104} s={1.02} step={0.1} expr="pleased" gaze={[1, 0.4]} near={[[12, -58], [20, -51]]} />
      {/* The bed's end */}
      <rect x="82" y="72" width="34" height="13" rx="4" fill={PAL.mist} />
      <rect x="82" y="72" width="34" height="5" rx="2.5" fill={PAL.paper} />
      <rect x="82" y="85" width="34" height="6" rx="2.6" fill={PAL.slate} />
      <rect x="104" y="91" width="6" height="14" rx="2" fill={PAL.steel} />
      {/* The wheelchair */}
      <path d="M12 30V70H40" fill="none" stroke={PAL.steel} strokeWidth="4" />
      <rect x="8" y="32" width="10" height="38" rx="4" fill={PAL.blue} />
      <rect x="8" y="66" width="34" height="8" rx="4" fill={PAL.blueShade} />
      <circle cx="20" cy="86" r="17" fill={PAL.slate} />
      <circle cx="20" cy="86" r="11" fill="none" stroke={PAL.mist} strokeWidth="2.4" />
      <circle cx="20" cy="86" r="3" fill={PAL.steel} />
      {/* The board */}
      <path d="M24 66L96 68Q100 68 100 71Q100 74 96 74L24 72Q20 72 20 69Q20 66 24 66Z" fill={PAL.cardDark} transform="translate(0 2.4)" />
      <Shade color={PAL.cardShade} opacity={1} at={[100, 70, 8, 8]}>
        <path d="M24 66L96 68Q100 68 100 71Q100 74 96 74L24 72Q20 72 20 69Q20 66 24 66Z" fill={PAL.card} />
      </Shade>
      <Shine d="M28 68L50 68.6" color={PAL.white} width={1.6} opacity={0.6} />
      {/* Henk sits on the board from the side, his feet on the floor, a hand on the board */}
      <Pose who="henk" x={62} y={66} s={1.22} expr="pleased" thighFront
        clothes={[PAL.clay, PAL.clayShade, PAL.clay, PAL.clayShade, PAL.steelDark, PAL.slate]}
        near={[[20, 0.4], [21, 26]]} far={[[18, 1], [18, 26]]}
        nearArm={[[8, -13], [15, -3.6]]} farArm={[[-1, -13], [11, -5]]} />
      <Arrow from={[52, -11]} to={[94, -11]} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
