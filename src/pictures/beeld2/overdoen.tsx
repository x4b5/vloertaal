import type { JSX } from 'react';
import { PAL, Shine, r1 } from '../kit';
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

export default {
  // "overdoen": to do again — Jada looks at the checklist of "de checklist": one job has a red
  // cross (not good), and a big blue round arrow round it says: once more, from the start. The
  // template of "vergeten" (the same Jada and list). A memory picture ('hook').
  'w.overdoen': () => (
    <g>
      <Bust who="jada" x={34} y={134} scale={0.76} bold expr="thinking" />
      <List mid="cross" />
      <Again cx={70} cy={66} r={16} width={5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
