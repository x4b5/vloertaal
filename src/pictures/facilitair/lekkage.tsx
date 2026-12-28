import { sifon, lekdruppels } from '../echt/tiende';
import type { JSX } from 'react';
import { Valt } from '../stroomt';

export default {
  // "de lekkage": the leak — under a sink: water drips from the nut of the trap into a red bucket, and
  // there is water on the floor. The drops keep falling.
  'w.lekkage': () => (
    <g strokeLinejoin="round">
      {sifon()}
      {/* The drops: on the intro card they fall from the coupling */}
      <Valt h={27} n={5} ms={3400} vak={[48, 52, 20, 31]}>
        {lekdruppels()}
      </Valt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
