import type { JSX } from 'react';
import { rups, rupsblad } from '../echt/groei';
import { Move } from '../kit';

export default {
  // "de rups": the caterpillar — a fat lime-green caterpillar of round segments with a small head,
  // crawling over a dark-green leaf that has a round bite out of its top edge.
  // On the intro card the caterpillar crawls up the leaf to the bite and stops. Once and slowly (an animal walks: once).
  'w.rups': () => (
    <g>
      {rupsblad()}
      <Move kind="from" dx={-24} dy={14} once>{rups()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
