import { List } from '../gedeeld';
import type { JSX } from 'react';
import { PAL, r1 } from '../kit';
import { Bust } from '../bust';

/** A round "again" arrow: most of a circle round (cx, cy), running clockwise, with its head. */
function Again({ cx, cy, r, width = 4.4 }: { cx: number; cy: number; r: number; width?: number }) {
  const pt = (deg: number): [number, number] => [r1(cx + r * Math.cos((deg * Math.PI) / 180)), r1(cy + r * Math.sin((deg * Math.PI) / 180))];
  const [ax, ay] = pt(-70);
  const [bx, by] = pt(200);
  const h = width * 1.9;
  // The head at the end (200 degrees), pointing along the clockwise tangent (towards 290 degrees).
  const t = ((200 + 90) * Math.PI) / 180;
  const n = (200 * Math.PI) / 180;
  const tip: [number, number] = [r1(bx + Math.cos(t) * h * 1.1), r1(by + Math.sin(t) * h * 1.1)];
  const l: [number, number] = [r1(bx + Math.cos(n) * h * 0.85), r1(by + Math.sin(n) * h * 0.85)];
  const q: [number, number] = [r1(bx - Math.cos(n) * h * 0.85), r1(by - Math.sin(n) * h * 0.85)];
  return (
    <g>
      <path d={`M${ax} ${ay}A${r} ${r} 0 1 1 ${bx} ${by}`} fill="none" stroke={PAL.sky} strokeWidth={width} strokeLinecap="round" />
      <path d={`M${tip.join(' ')}L${l.join(' ')}L${q.join(' ')}Z`} fill={PAL.sky} stroke={PAL.sky} strokeWidth="2" strokeLinejoin="round" />
    </g>
  );
}

export default {
  // "overdoen": to do again — Jada looks at the checklist of "de checklist": one job has a red
  // cross (not good), and a big blue round arrow round it says: once more, from the start. The
  // template of "vergeten" (the same Jada and list). A memory picture ('hook').
  'w.overdoen': () => (
    <g>
      <Bust who="jada" x={34} y={134} scale={0.76} bold expr="thinking" />
      <List mid="cross" />
      <Again cx={70} cy={66} r={12} width={4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
