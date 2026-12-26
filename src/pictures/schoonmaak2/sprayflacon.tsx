import { sproeifles, sproeimist } from '../echt/veertiende';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de sprayflacon": the spray bottle — a blue plastic bottle with a white trigger head, its nozzle to the
  // right, a dark trigger under it; a fan of fine mist comes out of the nozzle.
  // Three rounds: the mist sprays out of the nozzle (its use).
  'w.sprayflacon': () => (
    <>
      {sproeifles()}
      <Move kind="grow" grow={0.15}>{sproeimist()}</Move>
    </>
  ),
} as Record<string, () => JSX.Element>;
