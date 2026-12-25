import { winkeldeur } from '../echt/figspul';
import type { JSX } from 'react';
import { Capuchon } from '../leven/vreemde';
import { Figure } from '../bust';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "het huisverbod": the ban (you may not come in here any more) — a shop's glass entrance door with a
  // big red no-entry sign on it, and a person in a grey hood, turned away, sent off from it.
  'w.huisverbod': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      {/* The door */}
      {winkeldeur()}
      {/* The no-entry sign */}
      <circle cx="40" cy="52" r="20" fill={PAL.redShade} transform="translate(0 2)" />
      <circle cx="40" cy="52" r="20" fill={PAL.red} />
      <rect x="27" y="47" width="26" height="10" rx="2" fill={PAL.white} />
      <Shine d="M25 44Q28 36 35 33" width={2.6} opacity={0.5} />
      {/* The banned person walks off */}
      <Figure who="stranger" x={90} y={104} s={0.92} step={0.8} clothes={['#8a96a1', '#5d6a76', '#8a96a1', '#5d6a76', PAL.slate, PAL.slateDark]} headSize={0.34}
        head={<Capuchon c={['#8a96a1', '#5d6a76']} emotion="sad" />}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
