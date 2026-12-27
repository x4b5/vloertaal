import { achterwiel, crank, fietsRood, pedaal, voorwiel } from '../echt/fietszij';
import type { JSX } from 'react';
import { Ground, Move, r1, type Pt } from '../kit';
import { PoseFrame, poseParts } from '../poses';

/** Amina on the saddle: the hip at HIP, the figure's units at scale S (./poses.tsx). */
const HIP: Pt = [48, 56];
const S = 0.88;
const u = (p: Pt): Pt => [r1((p[0] - HIP[0]) / S), r1((p[1] - HIP[1]) / S)];

export default {
  // "de fietser": the cyclist — Amina riding a red city bike to the right, seen from the side: leaning a
  // little forward, her hands on the handlebar, one foot down on the pedal, the other knee up (the posed
  // figure of ./poses.tsx: the cast's own head and clothes).
  // Moves: she rides in from the left and stops where she is drawn, the wheels turning (once).
  'w.fietser': () => {
    const p = poseParts({
      who: 'amina', x: HIP[0], y: HIP[1], s: S, lean: 22, expr: 'pleased', gaze: [1, 0],
      near: [u([63, 68.6]), u([60.6, 86.4])],
      far: [u([58, 71.4]), u([47, 83.6])],
      nearFoot: 14, farFoot: 26,
      nearArm: [u([70.4, 47.6]), u([78.6, 44.2])],
      farArm: [u([67.4, 44.6]), u([76.4, 42.4])],
    });
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={106} rx={50} ry={4} />
        <Move kind="from" dx={-40} once>
          <Move kind="turn" turn={-135} at={[28, 86.5]}>{achterwiel()}</Move>
          <Move kind="turn" turn={-135} at={[92, 86.5]}>{voorwiel()}</Move>
          {/* The far leg and arm, behind the frame */}
          <PoseFrame x={HIP[0]} y={HIP[1]} s={S}>
            {p.legRim}
            {p.farArm}
            {p.farThigh}
            {p.farShoe}
          </PoseFrame>
          {fietsRood()}{crank()}{pedaal()}
          {/* Amina: the body, the near leg on the pedal, the near arm to the handlebar */}
          <PoseFrame x={HIP[0]} y={HIP[1]} s={S}>
            {p.body}
            {p.nearThigh}
            {p.nearShoe}
            {p.nearArm}
          </PoseFrame>
        </Move>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
