import { kasdoek, kasplooien, kasruimte } from '../echt/zestiende';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "het kasscherm": the greenhouse screen — a bay of a glass greenhouse with rows of plants; under the roof a
  // silver cloth, folded up at the left post and drawn out half across the bay, an arrow showing that it
  // closes on to the right.
  // On the intro card it plays once and slowly (it happens once: the screen runs out of its pleats).
  'w.kasscherm': () => (
    <g>
      {kasruimte()}
      <Move kind="grow" grow={0.06} once>
        {kasdoek()}
      </Move>
      {kasplooien()}
      <Arrow from={[66, 61]} to={[91, 60]} color={PAL.sky} width={5.6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
