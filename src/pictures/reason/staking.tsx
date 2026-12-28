import { fabriek } from '../echt/plekken';
import { fabriekshek } from '../echt/figspul4';
import type { JSX } from 'react';
import { PAL, r1 } from '../kit';
import { Bust } from '../bust';
import { Film } from '../film';

/** A picket sign on a stick, no text: a white board with a red edge and grey lines; the stick's foot at (x, y). */
const sign = (x: number, y: number, tilt: number) => (
  <g transform={`rotate(${tilt} ${x} ${y})`}>
    <path d={`M${x} ${y}V${y - 34}`} stroke={PAL.woodShade} strokeWidth="3.4" strokeLinecap="round" />
    <rect x={x - 16} y={y - 52} width="32" height="20" rx="1.4" fill={PAL.red} />
    <rect x={x - 13} y={y - 49} width="26" height="14" rx="1" fill={PAL.white} />
    <path d={`M${x - 9} ${y - 44}H${x + 9}M${x - 9} ${y - 39}H${x + 4}`} stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
  </g>
);

export default {
  // "de staking": the strike (round 8, 5 December 2026) — the factory behind is shut: its steel gate is
  // closed and chained with a padlock; in front of it Henk, Amina and Jada stand together, each holding
  // up a picket sign (no text: red-edged boards with grey lines). Before, one figure beside a bus with a
  // red cross: it read as "no bus".
  'w.staking': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The factory and its closed gate */}
      <g transform="translate(8 -7) scale(.92)">{fabriek()}</g>
      {fabriekshek()}
      {/* The strikers with their signs, which go up and down in turn */}
      <Film ms={4200} draw={(t) => {
        const [h, a] = [0, Math.PI * 0.5].map((f) => r1(t >= 1 ? 0 : -6 * Math.sin(t * Math.PI * 4 + f) ** 2 * Math.min(1, t * 10, (1 - t) * 10)));
        return (
          <>
            {sign(39, 98 + h, -4)}
            {sign(81, 98 + a, 4)}
            <Bust who="jada" x={60} y={122} scale={0.5} expr="neutral" />
            {/* Henk and Amina each have a fist round the stick */}
            <Bust who="henk" x={17} y={124} scale={0.52} expr="neutral" reach={[{ side: 'r', pose: 'grip', x: 38.7, y: 92.3 + h, rotate: -6, scale: 0.42, elbow: [43, 112 + h * 0.6] }]} />
            <Bust who="amina" x={103} y={124} scale={0.52} expr="neutral" flip reach={[{ side: 'l', pose: 'grip', x: 81.3, y: 92.3 + a, rotate: 6, scale: 0.42, elbow: [77, 112 + a * 0.6], mirror: true }]} />
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
