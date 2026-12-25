import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { PAL, Shine } from '../kit';
import { Bust } from '../bust';

/** The clipboard of "de checklist", larger: three jobs; the middle one is `mid`. */
function List({ mid }: { mid: 'cross' | 'empty' }) {
  const rows = [34, 58, 82];
  return (
    <g strokeLinejoin="round">
      <rect x="53" y="16" width="56" height="92" rx="5" fill={PAL.slateDark} transform="translate(2.5 2.5)" />
      <rect x="53" y="16" width="56" height="92" rx="5" fill={PAL.slate} />
      <rect x="58" y="22" width="47" height="81" rx="2.5" fill={PAL.paperShade} />
      <rect x="58" y="22" width="45" height="79" rx="2.5" fill={PAL.white} />
      {rows.map((y, i) => (
        <g key={y}>
          <rect x="62" y={y} width="16" height="16" rx="2.5" fill={PAL.white} stroke={PAL.line} strokeWidth="2.4" />
          {i !== 1 && <path d={`M64.5 ${y + 8}L69.5 ${y + 13.5}L80 ${y - 2.5}`} fill="none" stroke={PAL.blue} strokeWidth="4.2" strokeLinecap="round" />}
          {i === 1 && mid === 'cross' && <path d={`M65.5 ${y + 3.5}L74.5 ${y + 12.5}M74.5 ${y + 3.5}L65.5 ${y + 12.5}`} stroke={PAL.red} strokeWidth="4.2" strokeLinecap="round" />}
          <path d={`M84 ${y + 8}H${i === 1 ? 94 : 98}`} stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      ))}
      <rect x="69" y="11" width="24" height="10" rx="3" fill={PAL.steel} />
      <rect x="74" y="14.5" width="14" height="3.4" rx="1.5" fill={PAL.slate} />
      <Shine d="M56 24V42" width={2.2} opacity={0.4} />
    </g>
  );
}

/** Jada's scale, and a point of her bust's box on the card (her middle at x 34). */
const K = 0.76;
const at = (bx: number) => 34 + (bx - 60) * K;

export default {
  // "vergeten": to forget — Jada puts her hand to her forehead: oh no! On the checklist of "de
  // checklist" one job in the middle has no tick: she forgot it. The template of "overdoen" (the
  // same Jada and list). A memory picture ('hook').
  'w.vergeten': () => (
    <g>
      <Bust
        who="jada"
        x={34}
        y={134}
        scale={0.76}
        bold
        emotion="worried"
        reach={[{ side: 'l', pose: 'side', x: at(34), y: 134 - 83 * K, rotate: 72, mirror: true, scale: 0.8 * K, elbow: [at(22), 134 - 30 * K] }]}
      />
      <List mid="empty" />
      <ExclaimMark x={24} y={30} size={24} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
