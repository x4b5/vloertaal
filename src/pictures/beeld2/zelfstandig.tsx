import { zelfstandig } from '../echt/zesde';
import type { JSX } from 'react';
import { PAL } from '../kit';

/** A person who is not there: the outline of a bust (head and shoulders), dashed (the families'
 *  code for "not there", docs/tekenstijl.md), placed like `Bust`. */
function Empty({ x, y, scale }: { x: number; y: number; scale: number }) {
  const w = 3 / scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-60 -134)`} fill={PAL.line} fillOpacity={0.16} stroke={PAL.line} strokeWidth={w} strokeDasharray={`${6 / scale} ${5 / scale}`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 134L15.5 117Q17.5 104 31 100L50 94H70L89 100Q102.5 104 104.5 117L106 134" />
      <path d="M42 58C42 42 49 34 60 34C71 34 78 42 78 58V66C78 77 70 85 60 87C50 85 42 77 42 66Z" />
    </g>
  );
}

export default {
  // "zelfstandig": on your own (without help) — the scene of "de begeleider", without the guide:
  // Jada starts the machine herself, her finger on the green button, pleased; where Henk stood,
  // only a dashed outline (not there). A memory picture ('hook'): the same template as de
  // begeleider, only the guide is gone.
  'w.zelfstandig': () => zelfstandig(<Empty x={21} y={111} scale={0.4} />),
} as Record<string, () => JSX.Element>;
