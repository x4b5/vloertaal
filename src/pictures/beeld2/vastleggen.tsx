import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shine } from '../kit';

/** The photo of "een foto maken" (dec4/fotomaken.tsx) printed out: the box with its dented
 *  corner on a light ground, in a white border. Its box 44 x 38 from (x, y). */
function Photo({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="1.6" y="2.4" width="44" height="38" rx="1.4" fill={PAL.steel} opacity=".5" />
      <rect x="0" y="0" width="44" height="38" rx="1.4" fill={PAL.white} />
      <rect x="3" y="3" width="38" height="32" rx="1" fill="#e3f5ff" />
      <rect x="3" y="26" width="38" height="9" fill={PAL.mist} />
      {/* The box with the dent */}
      <path d="M11 13L16 9H31L26 13Z" fill={PAL.cardLight} />
      <path d="M26 13L31 9V27L26 31Z" fill={PAL.cardShade} />
      <path d="M11 13H26V31H11Z" fill={PAL.card} />
      <path d="M20 13H26V19L22 17.4Z" fill={PAL.cardDark} />
      <path d="M26 13L31 9V14.6L26 19Z" fill={PAL.cardDark} />
    </g>
  );
}

export default {
  // "vastleggen": to record (in a photo or in writing, so it is not forgotten) — a clipboard: the
  // clip holds the printed photo of the damaged box down, and under it a hand writes what happened.
  // Both ways of recording, held fast on one board. A memory picture ('hook'): een foto maken and
  // de beschadiging are words of the same lesson.
  'w.vastleggen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The clipboard */}
      <rect x="20" y="16" width="70" height="94" rx="3" fill={PAL.woodShade} transform="translate(2 3)" />
      <rect x="20" y="16" width="70" height="94" rx="3" fill={PAL.wood} />
      <rect x="25" y="22" width="60" height="84" rx="1.4" fill={PAL.white} />
      <rect x="25" y="22" width="60" height="84" rx="1.4" fill={PAL.paperShade} opacity=".35" transform="translate(1.6 1.6)" />
      <rect x="25" y="22" width="60" height="84" rx="1.4" fill={PAL.white} />
      {/* The photo, under the clip */}
      <g transform="rotate(-3 55 40)">
        <Photo x={33} y={20} />
      </g>
      {/* The clip, holding the photo fast */}
      <rect x="40" y="10" width="30" height="12" rx="2" fill={PAL.steelDark} transform="translate(0 2)" />
      <rect x="40" y="10" width="30" height="12" rx="2" fill={PAL.steel} />
      <rect x="49" y="6" width="12" height="7" rx="2" fill={PAL.steelDark} />
      <Shine d="M43 13H56" width={2.2} opacity={0.6} />
      {/* The written lines under the photo */}
      <path d="M32 72Q35 69 38 72T44 72T50 72T56 72T62 72T68 72M32 84Q35 81 38 84T44 84T50 84T56 84M32 96H62" fill="none" stroke={PAL.navy} strokeWidth="2.4" />
      {/* The pen in the hand, its tip at the end of the second line */}
      <g transform="translate(58 85) rotate(38.8)">
        <path d="M0 0L9 -4V4Z" fill={PAL.paperShade} />
        <path d="M0 0L3 -1.4V1.4Z" fill={PAL.ink} />
        <rect x="9" y="-4" width="44" height="8" rx="1.5" fill={PAL.blue} />
        <rect x="9" y="1" width="44" height="3" fill={PAL.blueShade} />
        <rect x="51" y="-4" width="7" height="8" rx="1.6" fill={PAL.slate} />
      </g>
      <Hand pose="pinch" x={106} y={95.4} rotate={-78} scale={0.86} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={30} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
