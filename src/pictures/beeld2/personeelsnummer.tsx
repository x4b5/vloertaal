import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { CastHead } from '../../components/Characters';

/** The number as a short barcode (no digits: docs/tekenstijl.md "No text in pictures"), from (x, y), h tall. */
function Code({ x, y, h, k = 1 }: { x: number; y: number; h: number; k?: number }) {
  const bars: [number, number][] = [[0, 3], [5, 1.8], [9, 3], [14, 1.8], [18, 1.8], [22, 3], [27, 1.8]];
  return (
    <g>
      {bars.map(([dx, w]) => (
        <rect key={dx} x={x + dx * k} y={y} width={w * k} height={h} fill={PAL.slate} />
      ))}
    </g>
  );
}

/** The yellow glow of "what is meant" (groupAbstract), behind (cx, cy). */
const glow = (cx: number, cy: number, rx: number, ry: number) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={PAL.yellowLight} opacity=".85" />;

export default {
  // "het personeelsnummer": the staff number (your number at the company) — Bram's staff card of
  // "het pasje" (orange top, his photo) in front of his payslip; the same short code stands on both,
  // each in the yellow glow of "what is meant": your number, on your card and on your payslip.
  'w.personeelsnummer': () => (
    <g>
      {/* The payslip, behind */}
      <g transform="rotate(-5 44 46)">
        <rect x="14" y="14" width="60" height="80" rx="4" fill={PAL.mist} transform="translate(0 4)" />
        <Shade color={PAL.paperShade} opacity={1} at={[78, 54, 12, 80]}>
          <rect x="14" y="14" width="60" height="80" rx="4" fill={PAL.paper} />
        </Shade>
        {glow(36, 28, 18, 10)}
        <Code x={23} y={21} h={14} k={0.9} />
        <path d="M22 46H40M50 46H64M22 56H36M50 56H64M22 66H42M52 66H64" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* The staff card, in front */}
      <g transform="rotate(4 76 84)">
        <rect x="42" y="60" width="66" height="46" rx="4" fill={PAL.paperShade} transform="translate(0 3)" />
        <rect x="42" y="60" width="66" height="46" rx="4" fill={PAL.white} />
        <path d="M42 64A4 4 0 0 1 46 60H104A4 4 0 0 1 108 64V71H42Z" fill={PAL.orange} />
        <rect x="47" y="75" width="25" height="27" rx="2.5" fill="#e3f5ff" />
        <g transform={`translate(47 75) scale(${25 / 106}) translate(-7 2)`}>
          <CastHead who="bram" expr="pleased" />
        </g>
        {glow(90, 88, 16, 12.5)}
        <Code x={78} y={79} h={18} k={0.86} />
        <Shine d="M46 66Q50 63 58 63" opacity={0.5} width={2.2} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
