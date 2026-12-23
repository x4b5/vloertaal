import { Fingers } from '../samen';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { SKIN, PAL } from '../kit';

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
      {/* The light ring behind Henk: he is the one */}
      <circle cx="74" cy="72" r="40" fill={PAL.yellowLight} opacity={0.4} />
      {/* Henk, his arm round Bram: behind his back, his fingers on the far shoulder */}
      <Bust who="henk" x={76} y={124} scale={0.68} expr="pleased" bold flip reach={[{ side: 'l', pose: 'side', x: 26, y: 112, scale: 0.4, mirror: true, elbow: [42, 114] }]} />
      {/* Bram, the new one, smaller */}
      <Bust who="bram" x={30} y={124} scale={0.5} expr="pleased" bold />
      <Fingers x={15.5} y={111} turn={-24} s={0.7} skin={SKIN.henk} />
      <StarBadge x={88} y={106} r={7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
