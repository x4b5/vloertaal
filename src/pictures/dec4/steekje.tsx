import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { Bust } from '../bust';

/** One row of the checklist at y: the box with a blue tick (or a small red cross), the grey line of the task. */
const row = (y: number, ok: boolean) => (
  <g key={y}>
    <rect x="18" y={y - 6} width="12" height="12" rx="1.5" fill={PAL.white} stroke={PAL.line} strokeWidth="1.6" />
    {ok ? (
      <path d={`M20.5 ${y}L23.5 ${y + 3}L28.5 ${y - 4}`} fill="none" stroke={PAL.blue} strokeWidth="2.6" />
    ) : (
      <path d={`M21 ${y - 3}L27 ${y + 3}M27 ${y - 3}L21 ${y + 3}`} stroke={PAL.red} strokeWidth="2.6" />
    )}
    <path d={`M36 ${y}H62`} stroke={PAL.line} strokeWidth="2.4" />
  </g>
);

export default {
  // "een steekje laten vallen" (to drop a little stitch): to make a small slip — the meaning, not the
  // knitting: Bram's checklist on its clipboard, every task ticked off but one, with a small red cross;
  // Bram beside it, a little put out: one small thing went wrong.
  'w.steekje': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The clipboard and its list */}
      <rect x="12" y="18" width="58" height="84" rx="2" fill={PAL.woodShade} transform="translate(2 3)" />
      <rect x="12" y="18" width="58" height="84" rx="2" fill={PAL.wood} />
      <rect x="16" y="24" width="50" height="74" rx="1" fill={PAL.paper} />
      <rect x="30" y="13" width="22" height="9" rx="1.5" fill={PAL.steel} />
      {row(36, true)}
      {row(52, true)}
      {row(68, false)}
      {row(84, true)}
      <Shine d="M18 28H30" width={2.4} opacity={0.7} />
      {/* Bram, put out */}
      <Bust who="bram" x={88.4} y={126.4} scale={0.67} expr="disappointed" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
