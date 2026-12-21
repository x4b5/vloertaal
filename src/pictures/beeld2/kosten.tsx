import type { JSX } from 'react';
import { Arrow, Hand, PAL, Shade, Shine, SKIN } from '../kit';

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
  // "de kosten": the costs (what you must pay) — a till receipt with the total in euros, and a coin going
  // out of an open hand to it (a red arrow, as the money that goes off in "netto"): that is what you pay. A memory picture ('hook').
  'w.kosten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(4 86 54)">
        <path d="M66 10H108V92L103 88L98 92L93 88L88 92L83 88L78 92L73 88L66 92Z" fill={PAL.paperShade} transform="translate(2 3)" />
        <path d="M66 10H108V92L103 88L98 92L93 88L88 92L83 88L78 92L73 88L66 92Z" fill={PAL.white} />
        {[22, 31, 40, 49].map((y) => (
          <g key={y}>
            <path d={`M72 ${y}H88`} stroke={PAL.line} strokeWidth="2.6" />
            <path d={`M95 ${y}H102`} stroke={PAL.line} strokeWidth="2.6" />
          </g>
        ))}
        <path d="M72 59H102" stroke={PAL.mist} strokeWidth="1.6" strokeDasharray="3 3" />
        <EuroSign cx={79} cy={72} s={6.4} color={PAL.ink} width={2.8} />
        <path d="M90 72H102" stroke={PAL.ink} strokeWidth="4" />
      </g>
      <Hand pose="side" x={10} y={112} rotate={72} mirror scale={1} skin={SKIN.henk} sleeve={[PAL.orange, PAL.orangeShade]} arm={30} />
      <Coin cx={36} cy={80} r={11} />
      <Arrow from={[36, 60]} to={[60, 44]} color={PAL.red} width={5} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
