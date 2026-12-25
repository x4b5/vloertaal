import type { JSX } from 'react';
import { Box, Motion, PAL, Shade } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

/** "Writing" in a rounded, joined script: a wavy line from (x, y), `w` long (no letters). As in account.tsx. */
const script = (x: number, y: number, w: number) => {
  const n = Math.max(2, Math.round(w / 7));
  const step = w / n;
  let d = `M${x} ${y}`;
  for (let i = 0; i < n; i++) d += `q${(step / 2).toFixed(1)} ${i % 2 ? 4 : -4} ${step.toFixed(1)} 0`;
  return d;
};

export default {
  // "de verklaring": the statement — Jada tells what happened (her bubble: a box that tipped over)
  // and it is written down: a sheet with lines of handwriting and a pen on it. What you say or
  // write about what happened. A memory picture ('hook').
  'w.verklaring': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The sheet with her statement */}
      <g transform="rotate(4 84 70)">
        <rect x="64" y="38" width="44" height="62" rx="2.4" fill={PAL.paperShade} />
        <Shade color={PAL.paperShade} opacity={1} at={[112, 70, 8, 40]}>
          <rect x="61" y="35" width="44" height="62" rx="2.4" fill={PAL.white} />
        </Shade>
        <path d={script(67, 46, 31)} fill="none" stroke={PAL.navy} strokeWidth="2.4" />
        <path d={script(67, 56, 31)} fill="none" stroke={PAL.navy} strokeWidth="2.4" />
        <path d={script(67, 66, 31)} fill="none" stroke={PAL.navy} strokeWidth="2.4" />
        <path d={script(67, 76, 17)} fill="none" stroke={PAL.navy} strokeWidth="2.4" />
        <path d="M67 89H90" stroke={PAL.line} strokeWidth="2" />
      </g>
      {/* The pen, still on the last line */}
      <g transform="translate(35 32) scale(.6) rotate(38 92 76)">
        <rect x="88" y="50" width="8" height="34" rx="2" fill={PAL.blue} />
        <rect x="94" y="50" width="2.4" height="34" fill={PAL.blueShade} />
        <rect x="88" y="50" width="8" height="5" rx="1.4" fill={PAL.slate} />
        <path d="M88.4 84L92 92L95.6 84Z" fill={PAL.mist} />
        <path d="M91 89.6L92 92L93 89.6Z" fill={PAL.ink} />
      </g>
      {/* Jada tells what happened */}
      <Bust who="jada" x={34} y={124} scale={0.62} talk bold reach={[{ side: 'r', pose: 'pinch', x: 89.1, y: 86.9, rotate: 16, scale: 0.42, elbow: [76, 120], keep: true }]} />
      <Bubble x={6} y={4} w={52} h={34} naar={[45.8, 86.3, 48]} zak={13.5}>
        <g transform="rotate(-24 31 24)">
          <Box x={20} y={16} w={18} h={14} depth={6} tape={false} />
        </g>
        <Motion x={30} y={22} dir={-150} spread={50} n={2} len={5} gap={12} width={2.4} />
        <path d="M14 33H48" stroke={PAL.steel} strokeWidth="2.4" />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
