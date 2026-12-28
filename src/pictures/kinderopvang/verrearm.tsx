import { Handje } from '../leven/lijf';
import { tube } from '../leven/vorm';
import type { Pt } from '../kit';

/**
 * The far forearm of a `Child` once more, in front of its body and of what it holds: the child's own far arm lies
 * behind them, so without this only one hand is on the tummy or the ball. In the child's units; `kleur` is the sleeve's
 * colour, or the skin under a short sleeve.
 */
export const VerreArm = ({ arm: [e, h], kleur, skin }: { arm: [Pt, Pt]; kleur: string; skin: [string, string] }) => (
  <>
    <path d={tube([[e[0] + 0.2, e[1] - 3], e, h], [[0, 5], [0.5, 4.8], [1, 3.6]], { round: true, t0: 0.3 })} fill={kleur} />
    <g transform={`translate(${h[0]} ${h[1]}) scale(.72)`}>
      <Handje at={[0, 0]} dir={(Math.atan2(h[1] - e[1], h[0] - e[0]) * 180) / Math.PI - 90} skin={skin[0]} shade={skin[1]} flip />
    </g>
  </>
);
