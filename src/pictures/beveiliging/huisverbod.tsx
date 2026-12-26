import { winkelpui } from '../echt/werkdingen';
import { verbodenBord } from '../veilig2/verbodentoegang';
import type { JSX } from 'react';
import { Capuchon } from '../leven/vreemde';
import { Figure } from '../bust';
import { Ground, PAL } from '../kit';

export default {
  // "het huisverbod": the ban (you may not come in here any more) — a shop's glass entrance door with a
  // big red no-entry sign on it, and a person in a grey hood, turned away, sent off from it.
  'w.huisverbod': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      {/* The door */}
      <g transform="translate(-4 0)">{winkelpui()}</g>
      {/* The no-entry sign */}
      <g transform="translate(5 42) scale(.38)">{verbodenBord()}</g>
      {/* The banned person walks off */}
      <Figure who="stranger" x={93} y={104} s={0.76} step={0.8} clothes={['#8a96a1', '#5d6a76', '#8a96a1', '#5d6a76', PAL.slate, PAL.slateDark]} headSize={0.34}
        head={<Capuchon c={['#8a96a1', '#5d6a76']} emotion="sad" />}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
