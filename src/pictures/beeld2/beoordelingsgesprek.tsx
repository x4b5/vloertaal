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

export default {
  // "het beoordelingsgesprek": the appraisal — the template of "het functioneringsgesprek" (Jada and
  // Henk at the table, a sheet standing between them); here Henk gives his judgement: the sheet shows
  // a score of stars (two of three yellow), and Jada listens. Only the sheet changes between the two.
  'w.beoordelingsgesprek': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="jada" x={33} y={98} scale={0.5} expr="neutral" bold />
      <Bust who="henk" x={87} y={98} scale={0.5} expr="pleased" talk bold flip />
      {/* The table */}
      <rect x="14" y="94" width="7" height="14" rx="2" fill={PAL.cardDark} />
      <rect x="99" y="94" width="7" height="14" rx="2" fill={PAL.cardDark} />
      <rect x="6" y="88" width="108" height="10" rx="3" fill={PAL.wood} />
      <rect x="6" y="88" width="108" height="3.5" rx="1.75" fill={PAL.card} />
      {/* The sheet, standing up between them: the score of stars, lines under it */}
      <g transform="rotate(-4 60 64)">
        <rect x="41" y="38" width="38" height="52" rx="3.5" fill={PAL.paperShade} />
        <rect x="39" y="35" width="38" height="52" rx="3.5" fill={PAL.white} />
        <path d={star(47, 50, 6.4)} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.6" />
        <path d={star(58, 50, 6.4)} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="1.6" />
        <path d={star(69, 50, 6.4)} fill={PAL.mist} stroke={PAL.mist} strokeWidth="1.6" />
        <path d="M45 66H71M45 74H64" stroke={PAL.line} strokeWidth="3" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
