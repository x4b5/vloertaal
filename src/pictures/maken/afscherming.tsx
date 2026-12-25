import { RADAS, kooiAchter, kooiRad, kooiVoor } from '../echt/restjes';
import { type JSX } from 'react';
import { Move } from '../kit';


export default {
  // "de afscherming": the machine guard — a big yellow box cover bolted down on a thin blue machine
  // base, a big steel gear with sharp teeth inside it, seen only through the thick bars of its front.
  // On the intro card the gear turns behind the bars: the moving part the guard keeps you from.
  'w.afscherming': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {kooiAchter()}
      <Move kind="turn" turn={-90} at={RADAS}>{kooiRad()}</Move>
      {kooiVoor()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
