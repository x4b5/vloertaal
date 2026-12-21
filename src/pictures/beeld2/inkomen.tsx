import type { JSX } from 'react';
import { CurveArrow, HardHat, PAL, Shade, Shine } from '../kit';

const r1 = (n: number) => Math.round(n * 10) / 10;

function EuroSign({ cx, cy, s, color, width }: { cx: number; cy: number; s: number; color: string; width?: number }) {
  const w = width ?? Math.max(2.4, s * 0.32);
  const ox = cx + s * 0.2;
  const a = (55 * Math.PI) / 180;
  const sx = r1(ox + Math.cos(a) * s);
  const sy = Math.sin(a) * s;
  return (
    <path
      d={`M${sx} ${r1(cy - sy)}A${s} ${s} 0 1 0 ${sx} ${r1(cy + sy)}M${r1(ox - s * 1.35)} ${r1(cy - s * 0.24)}H${r1(ox + s * 0.15)}M${r1(ox - s * 1.35)} ${r1(cy + s * 0.24)}H${r1(ox + s * 0.05)}`}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
    />
  );
}

/** A gold euro coin seen from the front, centred on (cx, cy) (the coin of "de huur", group34). */
function Coin({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.14} r={r} fill={PAL.yellowShade} />
      <Shade color={PAL.yellowShade} opacity={0.8} at={[cx + r * 1.15, cy, r * 0.5, r * 1.3]}>
        <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
      </Shade>
      <EuroSign cx={cx} cy={cy} s={r * 0.44} color={PAL.yellowShade} />
      <Shine d={`M${r1(cx - r * 0.62)} ${r1(cy - r * 0.18)}A${r * 0.66} ${r * 0.66} 0 0 1 ${r1(cx - r * 0.18)} ${r1(cy - r * 0.62)}`} color={PAL.yellowShine} width={Math.max(2.4, r * 0.14)} opacity={0.9} />
    </g>
  );
}

export default {
  // "het inkomen": the income — the hard hat of work, a green arrow from it to a coin that drops into an
  // open wallet: the money that comes in. A memory picture ('hook').
  'w.inkomen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <HardHat x={28} y={32} s={0.5} />
      <CurveArrow from={[30, 44]} to={[62, 50]} bend={-12} color={PAL.green} width={5} head={9} />
      {/* The wallet of "de portemonnee", open: the back half, a coin going in, the front half */}
      <path d="M30 64Q30 60 34 60H104Q108 60 108 64V76H30Z" fill={PAL.brown} />
      <Coin cx={80} cy={46} r={14} />
      <path d="M28 72Q28 68 32 68H106Q110 68 110 72V104Q110 108 106 108H32Q28 108 28 104Z" fill={PAL.cardShade} transform="translate(0 3)" />
      <Shade color={PAL.brown} opacity={0.45} at={[116, 100, 30, 20]}>
        <path d="M28 72Q28 68 32 68H106Q110 68 110 72V104Q110 108 106 108H32Q28 108 28 104Z" fill={PAL.cardDark} />
      </Shade>
      <path d="M32 73H106" stroke={PAL.card} strokeWidth="1.8" opacity=".8" />
      <path d="M84 68H110V92H92Q84 92 84 84Z" fill={PAL.brown} />
      <circle cx="94" cy="80" r="3.6" fill={PAL.brass} />
      <Shine d="M33 80V100" width={2.6} color={PAL.card} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
