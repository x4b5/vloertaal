import { sifon, lekdruppels } from '../echt/tiende';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de lekkage": the leak — under a sink: water drips from the nut of the trap into a red bucket, and
  // there is water on the floor. The drops keep falling.
  'w.lekkage': () => (
    <g strokeLinejoin="round">
      {sifon()}
      {/* The drops: on the intro card they fall from the coupling */}
      <Move kind="drop" dy={-24}>
        {lekdruppels()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
