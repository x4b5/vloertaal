import type { JSX } from 'react';
import { Ground, Hand, Move, PAL, SKIN, Shade, limb } from '../kit';
import { Bust } from '../bust';

export default {
  // "de aanwijzer": the banksman (the person who guides the driver) — a bin lorry seen from the side,
  // reversing to the right (its red rear light and amber beacon on), and Bram in his hi-vis vest behind
  // it, both hands raised with open palms to the lorry: come on back, stop there.
  // On the intro card his near hand waves to and fro: he keeps guiding (the owner, 30 November 2026).
  'w.aanwijzer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={32} cy={104} rx={30} ry={4} />
      {/* The lorry: the cab on the left, the green body, the slanted rear hopper on the right */}
      <path d="M6 58Q6 52 12 52H22V96H6Z" fill={PAL.mist} />
      <path d="M9 56H19V70H9Z" fill={PAL.sky} opacity=".75" />
      <rect x="4" y="88" width="56" height="8" rx="1.5" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" paintOrder="stroke" />
      <Shade color={PAL.greenShade} opacity={1} at={[52, 70, 8, 40]}>
        <path d="M21 34H50L56 46V90H21Z" fill={PAL.green} />
      </Shade>
      <path d="M50 34L58 50V90H54V52Z" fill={PAL.greenShade} />
      <path d="M26 44H46" stroke={PAL.greenShade} strokeWidth="2" />
      {/* Rear light (red) and the amber beacon on the cab */}
      <rect x="54" y="72" width="5" height="9" rx="1" fill={PAL.red} />
      <rect x="11" y="46" width="7" height="6" rx="1.5" fill={PAL.orange} />
      <path d="M8 42L5 39M21 42L24 39M14.5 40V36" stroke={PAL.orange} strokeWidth="2" />
      {/* The wheels */}
      <circle cx="16" cy="96" r="8" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="1.4" paintOrder="stroke" />
      <circle cx="16" cy="96" r="3" fill={PAL.steel} />
      <circle cx="44" cy="96" r="8" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="1.4" paintOrder="stroke" />
      <circle cx="44" cy="96" r="3" fill={PAL.steel} />
      {/* Bram, guiding: both forearms up, open hands to the lorry */}
      <Bust who="bram" x={86} y={124} scale={0.56} expr="neutral" />
      <path d={limb([102, 108], [106, 80], 8.4, 6.8)} fill={PAL.blue} />
      <Hand pose="open" x={106} y={80} rotate={8} scale={0.5} skin={SKIN.bram} />
      <path d={limb([70, 108], [64, 78], 8.4, 6.8)} fill={PAL.blue} />
      <Move kind="wave" turn={-18} at={[64, 78]}>
        <Hand pose="open" x={64} y={78} rotate={-14} scale={0.56} skin={SKIN.bram} mirror />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
