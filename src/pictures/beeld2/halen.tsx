import type { JSX } from 'react';
import { Sparkle, PAL, Shade } from '../kit';
import { Bust } from '../bust';

/** The certificate as a sheet held up (portrait): a gold inner border, a navy title bar, two lines,
 *  and the red rosette with its ribbons at the bottom right (the seal of "het certificaat"). */
function Certificate({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const sx = x + w * 0.7;
  const sy = y + h * 0.72;
  const rosette = Array.from({ length: 12 }, (_, k) => {
    const a = (k * Math.PI) / 6;
    const r = k % 2 ? 7.6 : 9;
    return `${k ? 'L' : 'M'}${(sx + Math.cos(a) * r).toFixed(1)} ${(sy + Math.sin(a) * r).toFixed(1)}`;
  }).join('') + 'Z';
  return (
    <g strokeLinecap="round">
      <rect x={x + 2.4} y={y + 3} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <Shade color={PAL.paperShade} opacity={1} at={[x + w + 4, y + h / 2, w * 0.18, h]}>
        <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      </Shade>
      <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx="1.4" fill="none" stroke={PAL.yellowShade} strokeWidth="2" />
      <path d={`M${x + 11} ${y + 13}H${x + w - 11}`} stroke={PAL.navy} strokeWidth="4.4" />
      <path d={`M${x + 10} ${y + 23}H${x + w - 10}M${x + 10} ${y + 30}H${x + w - 18}`} stroke={PAL.line} strokeWidth="2.4" />
      <path d={`M${sx - 4} ${sy + 4}L${sx - 8} ${sy + 17}L${sx - 3} ${sy + 14}L${sx} ${sy + 18}L${sx + 1} ${sy + 5}Z`} fill={PAL.redShade} />
      <path d={`M${sx + 4} ${sy + 4}L${sx + 8} ${sy + 17}L${sx + 3} ${sy + 14}L${sx} ${sy + 18}L${sx - 1} ${sy + 5}Z`} fill={PAL.red} />
      <path d={rosette} fill={PAL.red} stroke={PAL.red} strokeWidth="2" strokeLinejoin="round" />
      <circle cx={sx} cy={sy} r={4.6} fill={PAL.yellow} />
    </g>
  );
}

export default {
  // "halen": to get (a certificate) — Bram, pleased, holds up his new certificate (the paper with the
  // gold border and the red seal of "het certificaat"): he has got it. ("Ik wil het graag halen.")
  // A memory picture ('hook'): "het certificaat" is the paper alone; here someone has it in his hand.
  'w.halen': () => (
    <g>
      <Bust
        who="bram"
        x={40}
        y={122}
        scale={0.74}
        expr="pleased"
        bold
        reach={[{ side: 'r', pose: 'hold', x: 80, y: 106, scale: 0.6, elbow: [92, 124], rotate: 0,
          hold: <Certificate x={62} y={30} w={46} h={60} />, keep: true }]}
      />
      <Sparkle x={56} y={26} r={6} />
      <Sparkle x={112} y={22} r={5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
