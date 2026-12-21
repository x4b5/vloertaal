import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';
import group10 from '../group10';

/** A month sheet (as "de maand", group27; the helper of beeld2/permaand.tsx): red top, two rings, 5 weeks of 7 days, from (x, y). */
function MonthSheet({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const cw = (w - 12) / 7;
  const ch = (h - 22) / 5;
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx="4" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="4" fill={PAL.white} />
      <path d={`M${x} ${y + 4}A4 4 0 0 1 ${x + 4} ${y}H${x + w - 4}A4 4 0 0 1 ${x + w} ${y + 4}V${y + 12}H${x}Z`} fill={PAL.red} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 4}A4 4 0 0 1 ${x + w} ${y + 4}V${y + 12}H${x + w * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
      <rect x={x + w * 0.24} y={y - 6} width="5" height="12" rx="1.5" fill={PAL.slate} />
      <rect x={x + w * 0.76 - 5} y={y - 6} width="5" height="12" rx="1.5" fill={PAL.slate} />
      {Array.from({ length: 35 }, (_, i) => (
        <rect key={i} x={x + 6 + (i % 7) * cw + 1} y={y + 17 + Math.floor(i / 7) * ch} width={cw - 2} height={ch - 2.4} rx="0.8" fill={PAL.mist} />
      ))}
    </g>
  );
}

/** A clipboard (as Henk's of "de ploegbaas"): a brown board, a sheet with lines, a steel clip. */
function Clipboard({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="1.6" fill={PAL.woodShade} />
      <rect x={x + 2} y={y + 4} width={w - 4} height={h - 6} rx="1" fill={PAL.white} />
      <path d={`M${x + 4.4} ${y + 10}H${x + w - 4.4}M${x + 4.4} ${y + 15}H${x + w - 6}M${x + 4.4} ${y + 20}H${x + w - 4.4}`} stroke={PAL.line} strokeWidth="1.6" />
      <rect x={x + w / 2 - 4} y={y - 1.6} width="8" height="4.4" rx="1" fill={PAL.steel} />
    </g>
  );
}

export default {
  // "de proeftijd": the trial period — the signed contract of "het contract", and over its corner
  // the first month of it, a month sheet in the yellow glow (what is meant: the first weeks); Henk,
  // calm, with his clipboard, looks on: in these weeks you both see whether the job fits. No tick
  // or cross: nothing is decided yet. A memory picture ('hook').
  'w.proeftijd': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(-4 28) scale(0.66)">{group10['w.contract']()}</g>
      <ellipse cx="74" cy="38" rx="36" ry="32" fill={PAL.yellowLight} opacity=".85" />
      <MonthSheet x={48} y={16} w={52} h={46} />
      <Bust who="henk" x={92} y={126} scale={0.44} expr="pleased" flip reach={[{ side: 'l', pose: 'hold', x: 73, y: 118, rotate: -4, scale: 0.34, mirror: true, elbow: [80, 132], hold: (
        <Clipboard x={62} y={94} w={18} h={24} />
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
