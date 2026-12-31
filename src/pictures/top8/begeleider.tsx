import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, Hand, SKIN, PAL } from '../kit';

/** A round badge with a five-pointed star, centred on (x, y), radius r: "the one who guides you". */
function StarBadge({ x, y, r }: { x: number; y: number; r: number }) {
  const star = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const k = i % 2 ? r * 0.36 : r * 0.78;
    return `${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k).toFixed(1)}`;
  });
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={PAL.yellow} stroke={PAL.yellowShade} strokeWidth="1.4" />
      <path d={`M${star.join('L')}Z`} fill={PAL.white} />
    </g>
  );
}

export default {
  // "de begeleider": the guide (the colleague who helps you in your first weeks) — 20 December 2026,
  // drawing review: ONE fixed person who stands out: Henk, big, in a light ring, with a yellow star
  // badge on his jacket, his flat hand on the shoulder of Bram, the new worker, who is smaller,
  // beside him. Before, Henk pointed at a machine and Jada watched, which read the same as
  // "meelopen" (one points, the other looks) in the same lesson; that is now two people walking one
  // behind the other.
  'w.begeleider': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={110} rx={48} ry={3.600} />
      {/* Bram, the new one, beside him; Henk points out the way */}
      <Figure who="bram" x={34} y={108} s={0.94} step={0.45} expr="pleased" gaze={[1, 0]} />
      <Figure who="henk" x={70} y={110} s={1.02} step={0.45} expr="pleased" gaze={[1, 0]} near={[[14, -64], [27, -69]]} hand={false}>
        <StarBadge x={-5} y={-62} r={4} />
      </Figure>
      <Hand pose="point" x={97.500} y={39.500} rotate={70} scale={0.27} skin={SKIN.henk} arm={0} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
