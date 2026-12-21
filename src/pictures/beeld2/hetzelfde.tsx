import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

/** A plain blue work mug, empty, its base at (cx, base). */
function Mug({ cx, base }: { cx: number; base: number }) {
  const w = 30;
  const h = 42;
  const x = cx - w / 2;
  const y = base - h;
  return (
    <g>
      <path d={`M${x + w - 2} ${y + 10}Q${x + w + 15} ${y + 10} ${x + w + 13} ${y + 22}Q${x + w + 11} ${y + 32} ${x + w - 2} ${y + 31}`} fill="none" stroke={PAL.skyShade} strokeWidth="5.4" strokeLinecap="round" />
      <Shade color={PAL.skyShade} opacity={1} at={[x + w + 6, y + h / 2, 10, h + 8]}>
        <path d={`M${x} ${y}H${x + w}V${base - 6}Q${x + w} ${base} ${x + w - 6} ${base}H${x + 6}Q${x} ${base} ${x} ${base - 6}Z`} fill={PAL.sky} />
      </Shade>
      <ellipse cx={cx} cy={y} rx={w / 2} ry={4.6} fill={PAL.skyShade} />
      <ellipse cx={cx} cy={y + 0.8} rx={w / 2 - 3} ry={3} fill={PAL.navy} />
      <Shine d={`M${x + 6} ${y + 10}V${base - 10}`} width={3} opacity={0.55} />
    </g>
  );
}

export default {
  // "hetzelfde": the same ("het is mij hetzelfde": it is all the same to me) — two identical blue
  // mugs side by side, both in the same soft glow (neither is the one meant), and a small dashed
  // link between them: this one or that one, it is the same. A memory picture ('hook').
  'w.hetzelfde': () => (
    <g>
      <ellipse cx={30} cy={80} rx={26} ry={32} fill={PAL.yellowLight} opacity=".6" />
      <ellipse cx={90} cy={80} rx={26} ry={32} fill={PAL.yellowLight} opacity=".6" />
      <Ground cx={60} cy={104} rx={54} ry={3.6} />
      <Mug cx={26} base={102} />
      <Mug cx={86} base={102} />
      <path d="M26 48Q56 16 86 48" fill="none" stroke={PAL.steel} strokeWidth="3" strokeDasharray="5 3.6" strokeLinecap="round" />
      <circle cx={26} cy={48} r={3.6} fill={PAL.steel} />
      <circle cx={86} cy={48} r={3.6} fill={PAL.steel} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
