import { kabelbundel, tiestaart } from '../echt/drieendertigste';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de tie-wrap": the cable tie — a black cable tie pulled tight round three cables (green, blue, red) with bare
  // copper ends; its square head sits on top and the ridged tail sticks out to the top right.
  // On the intro card the tail is pulled out of the head. Once and slowly: it is pulled tight once.
  'w.tiewrap': () => (
    <g>
      <Move kind="from" dx={-14} dy={11} once>{tiestaart()}</Move>
      {kabelbundel()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
