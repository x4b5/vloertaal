import { Film } from '../film';
import { loop, pose } from '../gang';
import { PolitiePet } from '../echt/streng';
import { straat } from '../echt/werktuig';
import type { JSX } from 'react';
import { politie } from '../echt/voertuigen';
import { JAS } from '../leven/vreemde';
import { Figure, type FigureArm } from '../bust';
import { Ground, Hand, SKIN } from '../kit';
import { Kop } from '../leven/kop';

export default {
  // "aanhouden": to hold someone (until the police come) — Henk, the guard in his navy uniform (right),
  // holds a man in a dark jumper (left; the stranger, StrangerBust) firmly by the upper arm; a blue police light
  // (top left) says the police are on their way.
  // On the intro card Henk's hand comes to the person's arm and takes hold. Once (it happens once).
  'w.aanhouden': () => (
    <g strokeLinejoin="round">
      {/* The police are coming */}
      <g transform="translate(0 7)">{straat()}</g>
      <g transform="translate(4 2) scale(.5)">{politie()}</g>
      <Ground cx={74} cy={113} rx={42} ry={4} />
      {/* The person he holds: a stranger, not one of the cast */}
      <Figure who="stranger" x={56} y={113} s={0.9} step={0.35} left emotion="worried" trui={JAS} />
      {/* Henk, the guard, one step behind: his fist round the person's upper arm */}
      <Film ms={2000} draw={(t) => {
        const arm = pose(t, [0.45, { near: [[12, -58], [15, -46]] }], [0.9, { near: [[17, -58.500], [25, -62]] }]) as { near: FigureArm };
        return (
          <>
            <Figure who="henk" y={113} s={0.9} step={0.5} left expr="neutral" {...loop(Math.min(1, t / 0.7), { x: 92, s: 0.9, step: 0.5, n: 2, left: true })} near={arm.near} hand={t < 0.9} head={<><Kop who="henk" expr="neutral" /><g transform="translate(120 0) scale(-1 1)"><PolitiePet x={60} y={134} scale={1} links /></g></>} />
            {/* His hand round the arm: the fingers over the front of the sleeve */}
            {t >= 0.9 && <Hand pose="rand" x={73.500} y={57.200} rotate={-84} scale={0.3} skin={SKIN.henk} />}
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
