import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

/** A steel chafing dish seen from the front: the dish in its frame with two side handles and a domed lid with a knob. */
const chafer = (cx: number, base: number, s = 1.3) => (
  <g transform={`translate(${cx} ${base}) scale(${s}) translate(${-cx} ${-base})`}>
    {/* Side handles */}
    <rect x={cx - 18} y={base - 10} width="5" height="4" rx="1" fill={PAL.steelDark} />
    <rect x={cx + 13} y={base - 10} width="5" height="4" rx="1" fill={PAL.steelDark} />
    {/* The dish in its frame, on two short feet */}
    <rect x={cx - 14} y={base - 12} width="28" height="9" rx="1" fill={PAL.steel} />
    <rect x={cx + 6} y={base - 12} width="8" height="9" rx="1" fill={PAL.steelDark} opacity=".5" />
    <rect x={cx - 12} y={base - 4} width="4" height="4" rx=".8" fill={PAL.steelDark} />
    <rect x={cx + 8} y={base - 4} width="4" height="4" rx=".8" fill={PAL.steelDark} />
    {/* The domed lid */}
    <Shade color={PAL.steel} opacity={1} at={[cx + 16, base - 22, 9, 16]}>
      <path d={`M${cx - 15} ${base - 12}Q${cx - 15} ${base - 31} ${cx} ${base - 31}Q${cx + 15} ${base - 31} ${cx + 15} ${base - 12}Z`} fill={PAL.mist} />
    </Shade>
    <rect x={cx - 3.5} y={base - 36} width="7" height="5" rx="1.2" fill={PAL.slate} />
    <Shine d={`M${cx - 10} ${base - 16}Q${cx - 10} ${base - 25} ${cx - 4} ${base - 27}`} width={2.6} opacity={0.9} />
  </g>
);

export default {
  // "het buffet": the breakfast buffet — a long table with a white cloth; on it two steel chafing dishes
  // with domed lids, a glass jug of orange juice and a basket of bread rolls.
  'w.buffet': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={54} ry={3.4} />
      {/* The table: the cloth's top seen a little from above, then its long skirt with a few folds */}
      <path d="M14 56H106L112 80H8Z" fill={PAL.paper} />
      <Shade color={PAL.mist} opacity={1} at={[116, 92, 16, 24]}>
        <path d="M8 80H112V100Q104 103 96 100Q88 103 80 100Q72 103 64 100Q56 103 48 100Q40 103 32 100Q24 103 16 100Q12 102 8 100Z" fill={PAL.paperShade} />
      </Shade>
      <path d="M26 85V97M48 85V97M72 85V97M94 85V97" stroke={PAL.mist} strokeWidth="1.8" />
      <path d="M9 80.6H111" stroke={PAL.mist} strokeWidth="1.6" />
      {/* Two chafing dishes at the back */}
      {chafer(31, 66, 1.18)}
      {chafer(70, 66, 1.18)}
      {/* The juice jug: glass, orange juice, a spout on the left, the handle on the right */}
      <path d="M100 38H105Q109 38 109 42V56Q109 60 105 60H101" fill="none" stroke={PAL.ice} strokeWidth="3.4" />
      <path d="M89 28H104L105 64Q105 69 100 69H91Q86 69 86 64L87 33L84 28Z" fill={PAL.ice} opacity=".8" />
      <path d="M87.3 40H104.4L105 64Q105 69 100 69H91Q86 69 86 64Z" fill={PAL.orange} />
      <path d="M98 40H104.4L105 64Q105 69 100 69H98Z" fill={PAL.orangeShade} />
      <path d="M90 44V62" stroke={PAL.orangeLight} strokeWidth="2.2" />
      {/* The bread basket with rolls, at the front */}
      <ellipse cx="57" cy="68" rx="8" ry="6" fill={PAL.card} />
      <ellipse cx="44" cy="69" rx="8" ry="6" fill={PAL.cardLight} />
      <ellipse cx="50" cy="66" rx="7" ry="5.4" fill={PAL.cardLight} />
      <path d="M41 67L46 71M47.6 63.6L52.4 67.6M54.6 66L59.4 70" stroke={PAL.cardShade} strokeWidth="1.6" />
      <path d="M34 70H66L62 81H38Z" fill={PAL.wood} />
      <path d="M56 70H66L62 81H55Z" fill={PAL.woodShade} />
      <path d="M36 75H64" stroke={PAL.woodShade} strokeWidth="1.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
