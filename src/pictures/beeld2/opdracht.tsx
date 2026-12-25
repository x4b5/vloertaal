import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL, Shade, r1 } from '../kit';
import { HardHat } from '../kitMeer';
import { Figure } from '../bust';
import { Hall } from './praktijkopleider';

/** A job card of "het uitzendbureau" (group10's JobCard with the hard hat): top-left (x, y), 28 x 32. */
function JobCard({ x, y }: { x: number; y: number }) {
  const w = 28;
  const h = 32;
  return (
    <g>
      <rect x={x} y={y + 3} width={w} height={h} rx="4" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[x + w + 4, y + h / 2, 10, h]}>
        <rect x={x} y={y} width={w} height={h} rx="4" fill={PAL.paper} />
      </Shade>
      <HardHat x={x + 14} y={y + 16} s={0.22} />
      <path d={[0, 1].map((i) => `M${x + 6} ${r1(y + 23 + i * 5)}h${i ? 11 : 16}`).join('')} stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "de opdracht": the assignment (the job at a company, via an agency) — Bram walks to the company
  // hall (of "het leerbedrijf") with a job card of "het uitzendbureau" held up in his hand, an arrow
  // from him to the hall: the agency sends him to work there for a while. Not "de uitzendkracht"
  // (Bram under an arrow from one factory to the next). A memory picture ('hook').
  'w.opdracht': () => (
    <g strokeLinejoin="round">
      <Ground cx={62} cy={105} rx={54} ry={4} />
      <g transform="translate(50 104) scale(0.64) translate(-12 -104)">
        <Hall fine={false} />
      </g>
      <CurveArrow from={[50, 20]} to={[84, 40]} bend={12} color={PAL.orange} width={5} head={10} />
      <Figure who="bram" x={28} y={104} s={0.92} step={0.7} expr="pleased" near={[[16, -58], [22, -70]]}>
        <JobCard x={12} y={-98} />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
