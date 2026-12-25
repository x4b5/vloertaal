import type { JSX } from 'react';
import { PAL } from '../kit';
import { Figure } from '../bust';
import group25 from '../group25';

/** A string of small flags (bunting) from p to q, sagging a little. */
function Bunting({ from: [x1, y1], to: [x2, y2], n = 6, sag = 6 }: { from: [number, number]; to: [number, number]; n?: number; sag?: number }) {
  const colors = [PAL.red, PAL.yellow, PAL.sky, PAL.leaf];
  const pt = (t: number): [number, number] => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + sag * 4 * t * (1 - t)];
  return (
    <g strokeLinejoin="round">
      <path d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}`} fill="none" stroke={PAL.steelDark} strokeWidth="1.3" />
      {Array.from({ length: n }, (_, i) => {
        const [ax, ay] = pt((i + 0.15) / n);
        const [bx, by] = pt((i + 0.85) / n);
        const mx = (ax + bx) / 2;
        const my = (ay + by) / 2 + 10;
        return <path key={i} d={`M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}L${mx.toFixed(1)} ${my.toFixed(1)}Z`} fill={colors[i % colors.length]} stroke={colors[i % colors.length]} strokeWidth="1" />;
      })}
    </g>
  );
}

export default {
  // "de open dag": the open day (you can visit a school) — the school of "de school" with its door
  // wide open and flags over the front; Jada walks up to it to have a look. A memory picture
  // ('hook'): "aanmelden" of the same lesson is the same school with a form going to it.
  'w.opendag': () => (
    <g>
      <g transform="translate(32 26) scale(0.7)">
        {group25['w.school']()}
        {/* The door wide open: the dark hall behind it, the door leaf swung out */}
        <path d="M38.4 76.4L47.6 78.700V98.400L38.4 96.200Z" fill={PAL.slateDark} />
        <path d="M38.4 96.200L47.6 98.400L45 92L40.6 91Z" fill="#c9a56b" />
        <path d="M38.4 76.4L32.6 79.6V101L38.4 96.200Z" fill="#2f7a4c" />
        <path d="M47.6 78.700L52.4 83.600V105L47.6 98.400Z" fill="#26653f" />
        <Bunting from={[30, 50]} to={[4, 62]} n={3} sag={4} />
        <Bunting from={[63, 51]} to={[116, 68]} n={5} sag={5} />
      </g>
      <Figure who="jada" x={25} y={106} s={0.66} step={0.6} gaze={[1, -0.1]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
