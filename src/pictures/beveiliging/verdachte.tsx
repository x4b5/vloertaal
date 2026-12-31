import type { JSX } from 'react';
import { Capuchon } from '../leven/vreemde';
import { Figure } from '../bust';
import { Arrow } from '../kitMeer';
import { Ground, PAL } from '../kit';

export default {
  // "de verdachte": the suspect — a plain person in a
  // dark grey hoodie with the hood up, hands in the front pocket, with a black backpack on; a big red
  // arrow from the top right points at him: that is the one they are looking for.
  'w.verdachte': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={50} cy={105} rx={26} ry={4} />
      {/* The backpack behind him */}
      <rect x="29" y="33" width="14" height="28" rx="5" fill={PAL.slateDark} />
      {/* His body in proportion, the hands in the front pocket, the hood up */}
      <Figure who="stranger" x={50} y={104} s={1} step={0.2} clothes={[PAL.slate, PAL.slateDark, PAL.slate, PAL.slateDark, PAL.navyLight, PAL.navy]}
        near={[[15, -59.6], [7.4, -52.6]]} far={[[-15, -59.6], [-9, -53]]} headSize={0.35}
        head={<Capuchon c={[PAL.slate, PAL.slateDark]} emotion="worried" />}
      >
        <path d="M-3 -74L-2.6 -66M3 -74L2.6 -66" stroke={PAL.mist} strokeWidth="1.5" />
      </Figure>
      {/* The front pocket over his hands */}
      <path d="M43.4 47H56.6L59 58H41Z" fill={PAL.slateDark} />
      {/* The arrow at him */}
      <Arrow from={[108, 20]} to={[74, 44]} color={PAL.red} width={9} head={16} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
