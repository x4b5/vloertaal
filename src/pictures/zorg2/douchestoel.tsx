import { douchestoel } from '../echt/thuis';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Valt } from '../stroomt';


export default {
  // "de douchestoel": the shower chair — a white plastic seat full of drain holes on four aluminium legs with
  // grey rubber feet, a white back rest and two blue arm rests, in a slanted view; water drops fall on it.
  // On the intro card the drops fall from above (three rounds: water keeps running).
  'w.douchestoel': () => {
    return (
      <g>
        {douchestoel()}
        {/* Water drops falling on it */}
        <Valt h={46} n={4} vak={[20, 0, 84, 56]}>
          {[[40, 22], [62, 12], [84, 20], [52, 36], [76, 32]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 6}Q${x + 4} ${y} ${x + 3.4} ${y + 2.4}A3.4 3.4 0 0 1 ${x - 3.4} ${y + 2.4}Q${x - 4} ${y} ${x} ${y - 6}Z`} fill={PAL.sky} />
          ))}
        </Valt>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
