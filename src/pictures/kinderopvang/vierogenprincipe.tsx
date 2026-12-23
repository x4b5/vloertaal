import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust } from '../child';
import { Bust } from '../bust';

/** A pair of eyes on a navy badge, centred on (x, y): "two eyes" of the four. */
const eyes = (x: number, y: number) => (
  <g>
    <rect x={x - 15} y={y - 8} width="30" height="16" rx="8" fill={PAL.navy} />
    {[-6.6, 6.6].map((d) => (
      <g key={d}>
        <path d={`M${x + d - 5.4} ${y}Q${x + d} ${y - 5.6} ${x + d + 5.4} ${y}Q${x + d} ${y + 5.6} ${x + d - 5.4} ${y}Z`} fill={PAL.white} />
        <circle cx={x + d} cy={y} r="2.4" fill={PAL.navy} />
      </g>
    ))}
  </g>
);

export default {
  // "het vierogenprincipe": the four-eyes rule (never alone with a child: a second worker can always see) —
  // Amina and Jada together with one toddler between them, and above each of them a pair of eyes: two adults,
  // four eyes.
  'w.vierogenprincipe': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="amina" x={20.96} y={120.04} scale={0.68} expr="pleased" bold />
      <Bust who="jada" x={99.04} y={120.04} scale={0.68} expr="pleased" flip bold />
      <ChildBust x={60} y={124.92} scale={0.56} age="toddler" skin={SKIN.jada} hair="curls" tone="dark" expr="joy" shirt={[PAL.red, PAL.redShade]} />
      <g transform="translate(0 -3)">
        {eyes(28, 22)}
        {eyes(92, 22)}
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
