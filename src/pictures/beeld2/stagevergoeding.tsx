import type { JSX } from 'react';
import { CurveArrow, Ground, PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';
import { Hall, LearnerBadge, PlaceBadge } from './praktijkopleider';

const r1 = (n: number) => Math.round(n * 10) / 10;

function EuroSign({ cx, cy, s, color, width }: { cx: number; cy: number; s: number; color: string; width?: number }) {
  const w = width ?? Math.max(2.4, s * 0.32);
  const ox = cx + s * 0.2;
  const a = (55 * Math.PI) / 180;
  const sx = r1(ox + Math.cos(a) * s);
  const sy = Math.sin(a) * s;
  return (
    <path
      d={`M${sx} ${r1(cy - sy)}A${s} ${s} 0 1 0 ${sx} ${r1(cy + sy)}M${r1(ox - s * 1.35)} ${r1(cy - s * 0.24)}H${r1(ox + s * 0.15)}M${r1(ox - s * 1.35)} ${r1(cy + s * 0.24)}H${r1(ox + s * 0.05)}`}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
    />
  );
}

/** A gold euro coin seen from the front, centred on (cx, cy) (the coin of "de huur", group34). */
function Coin({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.14} r={r} fill={PAL.yellowShade} />
      <Shade color={PAL.yellowShade} opacity={0.8} at={[cx + r * 1.15, cy, r * 0.5, r * 1.3]}>
        <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
      </Shade>
      <EuroSign cx={cx} cy={cy} s={r * 0.44} color={PAL.yellowShade} />
      <Shine d={`M${r1(cx - r * 0.62)} ${r1(cy - r * 0.18)}A${r * 0.66} ${r * 0.66} 0 0 1 ${r1(cx - r * 0.18)} ${r1(cy - r * 0.62)}`} color={PAL.yellowShine} width={Math.max(2.4, r * 0.14)} opacity={0.9} />
    </g>
  );
}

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
        reach={[{ side: 'l', pose: 'side', x: 50, y: 98, rotate: -80, scale: 0.5, elbow: [50, 124] }]}
      />
      <LearnerBadge cx={80 + (60 - 49) * 0.62} cy={124 + (104 - 134) * 0.62} w={11} />
      <Coin cx={42} cy={84} r={10} />
      <CurveArrow from={[48, 30]} to={[48, 68]} bend={-12} color={PAL.green} width={4.4} head={8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
