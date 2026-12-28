import { tandartsLamp, tandartsStoel } from '../echt/bijplekken';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, PAL } from '../kit';
import { Pose } from '../poses';

/** The white coat, a little grey: white itself disappears on the light card. */
const JAS: [string, string] = [PAL.paperShade, '#8a96a1'];

export default {
  // "de tandarts": the dentist — Amina in a white coat stands by the dentist chair and holds a small
  // mirror to the teeth of Henk, who lies back in it; the round lamp above. Friendly, nothing sharp.
  'w.tandarts': () => (
    <g strokeLinecap="round" strokeLinejoin="round" transform="translate(3 0)">
      <Ground cx={60} cy={107} rx={54} ry={4} />
      {/* The lamp */}
      {tandartsLamp()}
      {tandartsStoel()}
      {/* The patient lies back, the mouth open */}
      <Pose who="henk" x={68} y={75} lean={-38} tilt={8} s={0.98} expr="joy" gaze={[0.4, -1]} thighFront
        clothes={[PAL.clay, PAL.clayShade, PAL.clay, PAL.clayShade, '#5d6a76', PAL.slate]}
        near={[[20, 1], [36, 13]]} far={[[19, 0], [34, 12]]}
        nearArm={[[-4, -13], [7, -7]]} farArm={[[-3, -14], [9, -8]]} />
      {/* The dentist stands at the chair's head end, the mirror to his teeth */}
      <Figure who="amina" x={21} y={106} s={1.04} step={0.1} expr="pleased" gaze={[1.4, 1.8]}
        clothes={[JAS[0], JAS[1], JAS[0], JAS[1], PAL.skyShade, PAL.blue]}
        near={[[13, -57], [18.4, -57]]}>
        <path d="M19 -57.6L27 -59.4" stroke={PAL.steelDark} strokeWidth="1.5" /><circle cx="27.6" cy="-59.5" r="1.7" fill={PAL.ice} stroke={PAL.steelDark} strokeWidth=".7" />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
