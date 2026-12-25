import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Bust } from '../bust';
import { Hall, LearnerBadge, PlaceBadge } from './praktijkopleider';
import { Coin } from './lening';

export default {
  // "de stagevergoeding": the placement allowance — the badge with the company hall of "de praktijkopleider"
  // (where you do your placement), a green arrow from it to a coin on Jada's open hand; Jada wears the green
  // learner badge of "de stage". A memory picture ('hook').
  'w.stagevergoeding': () => (
    <g>
      <PlaceBadge cx={26} cy={28} r={21}>
        <g>
          <Ground cx={60} cy={105} rx={50} ry={4} />
          <Hall fine={false} />
        </g>
      </PlaceBadge>
      <Bust
        who="jada"
        x={80}
        y={124}
        scale={0.62}
        expr="pleased"
        bold
        flip
        reach={[{ side: 'l', pose: 'side', x: 50, y: 98, rotate: -80, scale: 0.5, elbow: [59, 118] }]}
      />
      <LearnerBadge cx={80 + (60 - 49) * 0.62} cy={124 + (104 - 134) * 0.62} w={11} />
      <Coin cx={42} cy={84} r={10} />
      <CurveArrow from={[48, 30]} to={[48, 68]} bend={-12} color={PAL.green} width={4.4} head={8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
