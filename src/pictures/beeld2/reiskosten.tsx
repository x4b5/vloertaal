import type { JSX } from 'react';
import { CurveArrow, Hand, PAL, Shade, Shine, SKIN } from '../kit';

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
  // "de reiskostenvergoeding": the travel allowance — the train ticket of "het kaartje", and a green arrow
  // round from it to a coin that comes back into an open hand: you get the money for the trip back. A memory picture ('hook').
  'w.reiskosten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(-2 -6) scale(0.62)">
        <g transform="rotate(-10 60 58)">
          <path d="M12 34Q12 30 16 30H104Q108 30 108 34V52A6 6 0 0 0 108 64V82Q108 86 104 86H16Q12 86 12 82V64A6 6 0 0 0 12 52Z" fill={PAL.paperShade} transform="translate(0 5)" />
          <path d="M12 34Q12 30 16 30H104Q108 30 108 34V52A6 6 0 0 0 108 64V82Q108 86 104 86H16Q12 86 12 82V64A6 6 0 0 0 12 52Z" fill={PAL.white} />
          <path d="M12 34Q12 30 16 30H80V86H16Q12 86 12 82V64A6 6 0 0 0 12 52Z" fill={PAL.yellow} />
          <path d="M22 72V50Q22 44 28 44H38Q44 44 44 50V72Z" fill={PAL.slate} />
          <rect x="25" y="48" width="16" height="9" rx="2" fill={PAL.ice} />
          <circle cx="27" cy="66" r="2.2" fill={PAL.yellowLight} />
          <circle cx="39" cy="66" r="2.2" fill={PAL.yellowLight} />
          <path d="M25 72L21 78M41 72L45 78" stroke={PAL.slate} strokeWidth="3" />
          <path d="M52 46H72M52 56H68M52 66H74" stroke={PAL.yellowShade} strokeWidth="3.4" />
          <path d="M80 34V82" stroke={PAL.line} strokeWidth="2.2" strokeDasharray="1 5" />
          <rect x="86" y="44" width="16" height="16" rx="2" fill={PAL.slate} />
          <rect x="89" y="47" width="5" height="5" fill={PAL.white} />
          <rect x="95" y="53" width="4" height="4" fill={PAL.white} />
          <path d="M87 70H101M87 76H97" stroke={PAL.line} strokeWidth="2.4" />
          <Shine d="M18 38H40" color={PAL.yellowShine} width={3} opacity={0.8} />
        </g>
      </g>
      <CurveArrow from={[78, 26]} to={[96, 62]} bend={-16} color={PAL.green} width={5} head={9} />
      <Hand pose="side" x={114} y={114} rotate={-72} scale={1} skin={SKIN.jada} sleeve={[PAL.blue, PAL.blueShade]} arm={30} />
      <Coin cx={86} cy={80} r={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
