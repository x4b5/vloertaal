import { halBlauw } from '../echt/panden';
import { useId, type JSX, type ReactNode } from 'react';
import { Ground, PAL } from '../kit';
import { Bust } from '../bust';
import type { CharacterId } from '../../components/Characters';

/**
 * The placement family (l.placement): de praktijkopleider, de stagebegeleider, het leerbedrijf.
 * One template for the two guides: Jada, the student of "de stage" with her green learner badge, on
 * the left; her guide on the right in the yellow glow (who is meant); above the guide a round badge
 * with where the guide comes from: the company hall (praktijkopleider) or the school of "de school"
 * (stagebegeleider). The hall is also "het leerbedrijf", with the learner badge on its wall.
 */

/** The learner badge of "de stage": a white mortarboard on safety green, centred on (cx, cy). */
export function LearnerBadge({ cx, cy, w = 15 }: { cx: number; cy: number; w?: number }) {
  const k = w / 15;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k}) translate(-36.5 -104.5)`}>
      <rect x="29" y="99" width="15" height="11" rx="1.4" fill={PAL.okShade} transform="translate(0 1.5)" />
      <rect x="29" y="99" width="15" height="11" rx="1.4" fill={PAL.ok} />
      <path d="M31 103.6L36.5 101L42 103.6L36.5 106.2Z" fill={PAL.white} />
      <path d="M33.6 105V107.6Q36.5 109 39.4 107.6V105" fill={PAL.white} />
    </g>
  );
}

/**
 * The company: a work hall with a sawtooth roof (its glass sides lit), blue cladding, a big roller
 * door and a small front door; `sign` puts the learner badge on the wall above the front door. Drawn
 * in the 120 box (ground at y 104); place it smaller with a transform.
 */
export function Hall({ sign = false }: { sign?: boolean }) {
  return (
    <g strokeLinejoin="round">
      {halBlauw()}
      {sign && <LearnerBadge cx={64} cy={76} w={27} />}
    </g>
  );
}

/** A round badge with a light face and a depth edge; `children` drawn in the 120 box, fitted in. */
export function PlaceBadge({ cx, cy, r, children }: { cx: number; cy: number; r: number; children: ReactNode }) {
  const id = `pb-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const k = (r * 1.62) / 110;
  return (
    <g>
      <defs>
        <clipPath id={id}><circle cx={cx} cy={cy} r={r - 1.5} /></clipPath>
      </defs>
      <circle cx={cx} cy={cy + 3} r={r} fill={PAL.silverShade} />
      <circle cx={cx} cy={cy} r={r} fill={PAL.white} />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${cx} ${cy + 1}) scale(${k}) translate(-60 -64)`}>{children}</g>
      </g>
    </g>
  );
}

/** The template of the two guides: Jada the student left, her guide right in the yellow glow, the badge above the guide. */
export function Guide({ who, place }: { who: CharacterId; place: ReactNode }) {
  // Jada's bust: x 28, bottom 124, scale 0.56; her learner badge on her chest (box (49, 104)).
  const jx = 28;
  const jk = 0.56;
  return (
    <g>
      <ellipse cx={84} cy={92} rx={31} ry={36} fill={PAL.yellowLight} opacity=".85" />
      <Bust who="jada" x={jx} y={124} scale={jk} expr="pleased" bold />
      <LearnerBadge cx={jx + (49 - 60) * jk} cy={124 + (104 - 134) * jk} w={11} />
      <Bust who={who} x={84} y={128} scale={0.6} expr="pleased" talk bold flip />
      <PlaceBadge cx={84} cy={27} r={24}>{place}</PlaceBadge>
    </g>
  );
}

export default {
  // "de praktijkopleider": the workplace trainer (your guide at the company) — the template of the
  // guides: Henk, her mentor at the company as in "de stage", in the glow, talking to Jada the student;
  // above him the badge with the company hall. A memory picture ('hook'): "de stagebegeleider" is the
  // same picture with the school in the badge.
  'w.praktijkopleider': () => (
    <Guide who="henk" place={(
      <g>
        <Ground cx={60} cy={105} rx={50} ry={4} />
        <Hall />
      </g>
    )} />
  ),
} as Record<string, () => JSX.Element>;

