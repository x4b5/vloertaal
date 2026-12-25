import { papierenTasAchter, papierenTasVoor } from '../echt/bijmensen';
import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de personeelsaankoop": the staff purchase (what you buy in your own shop) — Jada in her work shirt
  // with the shop's name badge on her chest (a blue staff badge with lines), next to her own orange
  // shopping bag with a long receipt and a green tick (paid). The badge says: she works here, and she
  // buys here. A person and her bag: it stays still.
  'w.personeelsaankoop': () => (
    <g strokeLinejoin="round">
      <Bust who="jada" x={47.9} y={118} scale={0.8} expr="pleased" reach={[{ side: 'r', pose: 'grip', x: 86, y: 63, rotate: 4, scale: 0.54, elbow: [84, 108], under: (
        <>
      {/* The bag with the receipt */}
      {papierenTasAchter()}
      <rect x="92" y="46" width="12" height="28" rx="1.4" fill={PAL.white} transform="rotate(8 98 60)" />
      <path d="M95 52H101M95 57H101M95 62H99" stroke={PAL.line} strokeWidth="1.6" strokeLinecap="round" transform="rotate(8 98 60)" />
        </>
      ), over: (
        <>
      {papierenTasVoor()}
        </>
      ) }]} />
      {/* The staff badge on her chest */}
      <rect x="44" y="94" width="18" height="12" rx="2" fill={PAL.blueShade} />
      <rect x="44" y="92" width="18" height="12" rx="2" fill={PAL.blue} />
      <circle cx="49" cy="98" r="2.6" fill={PAL.white} />
      <path d="M54 96.5H59M54 100H58" stroke={PAL.white} strokeWidth="1.6" strokeLinecap="round" />
      <Tick x={100} y={36} r={11} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
