import type { JSX } from 'react';
import { Box, Ground, PAL } from '../kit';
import { Bust, Figure } from '../bust';

/** A five-pointed star centred on (cx, cy), outer radius r (as in "het beoordelingsgesprek"). */
function star(cx: number, cy: number, r: number) {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const k = i % 2 ? r * 0.46 : r;
    p.push(`${(cx + Math.cos(a) * k).toFixed(1)} ${(cy + Math.sin(a) * k).toFixed(1)}`);
  }
  return `M${p.join('L')}Z`;
}

/** Henk's clipboard: a dark board with a clip, the sheet with three stars (two yellow) and a line. */
const CLIPBOARD = (
  <g strokeLinecap="round" strokeLinejoin="round" transform="translate(-7 6) rotate(-8 72 66)">
    <rect x="58" y="46" width="30" height="40" rx="2.5" fill={PAL.slateDark} transform="translate(1.5 2)" />
    <rect x="58" y="46" width="30" height="40" rx="2.5" fill={PAL.slate} />
    <rect x="61" y="50" width="24" height="33" rx="1" fill={PAL.white} />
    <rect x="67" y="43" width="12" height="6" rx="1.5" fill={PAL.steel} />
    <path d={star(66, 59, 4.4)} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.2" />
    <path d={star(73, 59, 4.4)} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.2" />
    <path d={star(80, 59, 4.4)} fill={PAL.mist} stroke={PAL.mist} strokeWidth="1.2" />
    <path d="M65 70H81M65 76H76" stroke={PAL.line} strokeWidth="2.4" />
  </g>
);

export default {
  // "de beoordeling": the assessment (how well you do it) — Jada at work, carrying a box; Henk
  // stands by and watches, his clipboard with the stars of "het beoordelingsgesprek" in his hand.
  // Not that table: here he watches her work, the talk comes later. A memory picture ('hook').
  'w.beoordeling': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={34} cy={105} rx={26} ry={3.5} />
      <Figure who="jada" x={26} y={104} s={0.86} step={0.5} expr="pleased" gaze={[1, 0.1]}
        near={[[7, -58], [15.4, -48.6]]} far={[[5, -57], [13, -50]]}>
        <Box x={5} y={-68} w={26} h={22} depth={8} />
      </Figure>
      <Bust who="henk" x={95} y={122} scale={0.62} expr="thinking" flip bold reach={[
        { side: 'l', pose: 'hold', x: 60, y: 104, rotate: -10, scale: 0.46, mirror: true, elbow: [76, 118], keep: true, hold: <g transform="translate(-5 6)">{CLIPBOARD}</g> },
      ]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
