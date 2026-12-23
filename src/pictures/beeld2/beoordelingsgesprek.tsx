import type { JSX } from 'react';
import { Bust } from '../bust';
import { PAL } from '../kit';

/** A five-pointed star centred on (cx, cy), outer radius r. */
function star(cx: number, cy: number, r: number) {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const k = i % 2 ? r * 0.46 : r;
    p.push(`${(cx + Math.cos(a) * k).toFixed(1)} ${(cy + Math.sin(a) * k).toFixed(1)}`);
  }
  return `M${p.join('L')}Z`;
}

/** The score sheet Henk holds up: three stars (two yellow) and lines under them. */
const SHEET = (
  <g strokeLinecap="round" strokeLinejoin="round" transform="rotate(-6 58 52)">
    <rect x="40" y="26" width="38" height="46" rx="2" fill={PAL.paperShade} transform="translate(2 2)" />
    <rect x="40" y="26" width="38" height="46" rx="2" fill={PAL.white} />
    <path d={star(48, 39, 6)} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.6" />
    <path d={star(59, 39, 6)} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.6" />
    <path d={star(70, 39, 6)} fill={PAL.mist} stroke={PAL.mist} strokeWidth="1.6" />
    <path d="M46 54H72M46 62H65" stroke={PAL.line} strokeWidth="3" />
  </g>
);

export default {
  // "het beoordelingsgesprek": the appraisal — drawing review 20 December 2026: before, the same table and
  // standing sheet as "het functioneringsgesprek", only the marks on the sheet differed. Now Henk gives his
  // judgement: he holds up the score sheet (stars, two of three yellow) towards Jada, and Jada listens
  // (no bubbles: one person judges, the other hears it). In "het functioneringsgesprek" both talk.
  'w.beoordelingsgesprek': () => (
    <g strokeLinecap="round" strokeLinejoin="round" transform="translate(-13.2 -23.76) scale(1.22)">
      <Bust who="jada" x={29} y={104} scale={0.52} expr="neutral" bold />
      <Bust who="henk" x={91} y={104} scale={0.52} expr="neutral" talk bold flip reach={[
        { side: 'l', pose: 'hold', x: 70, y: 82, rotate: -10, scale: 0.44, mirror: true, elbow: [84, 96], keep: true, hold: SHEET },
      ]} />
      {/* The table */}
      <rect x="14" y="100" width="7" height="10" rx="2" fill={PAL.cardDark} />
      <rect x="99" y="100" width="7" height="10" rx="2" fill={PAL.cardDark} />
      <rect x="6" y="96" width="108" height="8" rx="3" fill={PAL.wood} />
      <rect x="6" y="96" width="108" height="3" rx="1.5" fill={PAL.card} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
