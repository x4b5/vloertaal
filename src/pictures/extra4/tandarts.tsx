import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, PAL } from '../kit';
import { Pose } from '../poses';

/** The white coat, a little grey: white itself disappears on the light card. */
const JAS: [string, string] = [PAL.paperShade, PAL.steel];

export default {
  // "de tandarts": the dentist — Amina in a white coat stands by the dentist chair and holds a small
  // mirror to the teeth of Henk, who lies back in it; the round lamp above. Friendly, nothing sharp.
  'w.tandarts': () => (
    <g strokeLinecap="round" strokeLinejoin="round" transform="translate(3 0)">
      <Ground cx={60} cy={107} rx={54} ry={4} />
      {/* The lamp */}
      <path d="M98 90V26Q98 14 86 14H74" fill="none" stroke={PAL.steel} strokeWidth="4" />
      <path d="M58 20Q58 10 68 10Q78 10 78 20Z" fill={PAL.slate} />
      <ellipse cx="68" cy="21" rx="8" ry="2.6" fill={PAL.yellowLight} />
      {/* The chair: foot, back leaning, seat, leg rest */}
      <rect x="62" y="88" width="9" height="15" fill={PAL.slate} />
      <rect x="48" y="101" width="38" height="5" rx="2.4" fill={PAL.slateDark} />
      <path d="M31 46Q33 41 38 43L68 79H82L104 91Q108 95 103 98L80 90H60Q56 90 53 86Z" fill={PAL.sky} />
      <path d="M36 52L60 86H81L103 95L103 98L80 90H60Q56 90 53 86L31 48Z" fill={PAL.skyShade} />
      {/* The patient lies back, the mouth open */}
      <Pose who="henk" x={68} y={75} lean={-38} tilt={8} s={0.98} expr="joy" gaze={[0.4, -1]} thighFront
        clothes={[PAL.clay, PAL.clayShade, PAL.clay, PAL.clayShade, PAL.steelDark, PAL.slate]}
        near={[[20, 1], [36, 13]]} far={[[19, 0], [34, 12]]}
        nearArm={[[-4, -13], [7, -7]]} farArm={[[-3, -14], [9, -8]]} />
      {/* The dentist stands at the chair's head end, the mirror to his teeth */}
      <Figure who="amina" x={17} y={106} s={1.04} step={0.1} expr="pleased" gaze={[1, 0.6]}
        clothes={[JAS[0], JAS[1], JAS[0], JAS[1], PAL.skyShade, PAL.blue]}
        near={[[10, -56], [17.6, -55]]}>
        <path d="M18 -55.6L30.6 -58.6" stroke={PAL.steelDark} strokeWidth="1.8" />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
