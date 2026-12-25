import { sensorBand, sensorDoos, sensorKop, sensorLicht } from '../echt/fabriek';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de sensor": the sensor (round 8, 5 December 2026) — at the side of a conveyor belt a small yellow
  // sensor head on a steel post looks across the belt with its dark lens; waves go out from it to the
  // cardboard box riding past, and its green light is on: it sees the box. Before, a big threaded
  // barrel with a beam of light: it read as a lamp.
  // On the intro card the box rides in along the belt, then the waves and the green light show.
  'w.sensor': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {sensorBand()}
      <Move kind="from" dx={-30}>{sensorDoos()}</Move>
      {sensorKop()}
      <Move kind="show">{sensorLicht()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
