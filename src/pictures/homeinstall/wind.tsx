import type { JSX } from 'react';
import { Ground, PAL, r1 } from '../kit';
import { Kruin } from '../echt/groen';
import { Film } from '../film';

/** A leaf blowing along, at (x, y), turned `a` degrees. */
const Leaf = ({ x, y, a }: { x: number; y: number; a: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M-5 0Q0 -4.4 5 0Q0 4.4 -5 0Z" fill={PAL.leaf} />
    <path d="M-5 0H4" stroke={PAL.leafShade} strokeWidth="1.2" />
  </g>
);

const MS = 4200;

export default {
  // "de wind": the wind — curling wind lines blow from the left over a flag on its pole (stretched out
  // and waving) and a small tree bent over to the right, leaves flying off it.
  // On the intro card the wind blows, three times.
  'w.wind': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={64} cy={105} rx={46} ry={4} />
      {/* The flag on its pole */}
      <rect x="18" y="12" width="4" height="94" rx="1" fill={PAL.steel} />
      <Film ms={MS} draw={(t) => {
        // A wave runs through the cloth, bigger towards its loose end
        const g = (x: number) => (t >= 1 ? 0 : ((x - 22) / 42) * 6 * Math.sin((x - 22) / 9 - t * Math.PI * 12) * Math.min(1, (1 - t) * 6));
        const [a, m, c, e] = [g(33), g(44), g(54), g(64)];
        const doek = (y: number, k: 1 | -1) => (k > 0 ? `M22 ${y}Q34 ${r1(y - 6 + a)} 44 ${r1(y + m)}Q54 ${r1(y + 6 + c)} 64 ${r1(y + e)}` : `V${r1(y + e)}Q54 ${r1(y + 6 + c)} 44 ${r1(y + m)}Q34 ${r1(y - 6 + a)} 22 ${y}Z`);
        return (
          <>
            <path d={doek(16, 1) + doek(40, -1)} fill={PAL.orange} />
            <path d={`M44 ${r1(16 + m)}Q54 ${r1(22 + c)} 64 ${r1(16 + e)}V${r1(40 + e)}Q54 ${r1(46 + c)} 44 ${r1(40 + m)}Z`} fill={PAL.orangeShade} />
          </>
        );
      }} />
      {/* The tree, bent over to the right */}
      <Film ms={MS} draw={(t) => (
        <g transform={`translate(0 106) skewX(${r1(t < 1 ? -4 * Math.sin(t * Math.PI * 6) * Math.sin(t * Math.PI) : 0)}) translate(0 -106)`}>
          <path d="M82 106Q84 86 96 72L101 75Q92 88 92 106Z" fill={PAL.wood} />
          <Kruin bollen={[[100, 56, 11], [106, 64, 10], [93, 66, 10], [104, 74, 9]]} />
        </g>
      )} />
      {/* The wind lines */}
      <Film ms={MS} draw={(t) => (
      <g fill="none" stroke={PAL.sky} strokeWidth="3.4" strokeDasharray={t < 1 ? '40 95' : undefined} strokeDashoffset={t < 1 ? r1(40 - ((t * 3) % 1) * 95) : undefined}>
        <path d="M8 56H48Q58 56 58 48Q58 42 52 42" />
        <path d="M28 70H70" />
        <path d="M10 84H58Q68 84 68 92Q68 98 62 98" />
      </g>
      )} />
      <Film ms={MS} draw={(t) => (
        <>
          {[[80, 50, 30, 0], [74, 80, -20, 0.35], [112, 92, 60, 0.7]].map(([x, y, a, f]) => {
            // Each leaf flies past, twice, and the last time stays where it is drawn
            const q = 1 - Math.min(1, (t * 2.7 + f) % (t > 0.6 ? 9 : 1.35));
            const w = t >= 1 ? 0 : t > 0.74 ? Math.max(0, (1 - t) / 0.26) : q;
            return <Leaf key={x} x={r1(x - 60 * w)} y={r1(y - 9 * Math.sin(w * Math.PI * 2))} a={r1(a - 200 * w)} />;
          })}
        </>
      )} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
