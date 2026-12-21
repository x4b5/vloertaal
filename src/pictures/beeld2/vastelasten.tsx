import type { JSX } from 'react';
import { PAL, Shade } from '../kit';
import { Coin, MonthSheet } from './lening';

/** A small house (the house of "de huur", group34), its base centred on (x, y): `s` = 1 is 42 wide. */
function House({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shade color={PAL.paperShade} opacity={1} at={[30, -18, 14, 30]}>
        <rect x="-21" y="-32" width="42" height="32" rx="2" fill={PAL.paper} />
      </Shade>
      <path d="M-27 -29L0 -54L27 -29Z" fill={PAL.clay} stroke={PAL.clay} strokeWidth="4" strokeLinejoin="round" />
      <path d="M0 -54L27 -29H0Z" fill={PAL.clayShade} stroke={PAL.clayShade} strokeWidth="4" strokeLinejoin="round" />
      <rect x="-6" y="-19" width="12" height="19" rx="2" fill={PAL.wood} />
      <rect x="-17" y="-24" width="9" height="9" rx="1.5" fill={PAL.sky} />
      <rect x="9" y="-24" width="9" height="9" rx="1.5" fill={PAL.sky} />
    </g>
  );
}

/** A white tile on the month sheet that a cost sits on, (x, y) its top left. */
const Tile = ({ x, y }: { x: number; y: number }) => (
  <g>
    <rect x={x} y={y + 2} width="26" height="58" rx="3" fill={PAL.paperShade} />
    <rect x={x} y={y} width="26" height="58" rx="3" fill={PAL.white} />
  </g>
);

export default {
  // "de vaste lasten": the fixed costs — one month sheet of "per maand" with three costs on it, each on
  // its own tile with a coin under it: the house of "de huur" (rent), a phone, a blue shield (the
  // insurance). They come back every month. A memory picture ('hook').
  'w.vastelasten': () => (
    <g strokeLinejoin="round">
      <MonthSheet x={10} y={20} w={100} h={84} />
      <Tile x={17} y={38} />
      <Tile x={47} y={38} />
      <Tile x={77} y={38} />
      <House x={30} y={64} s={0.44} />
      {/* The phone */}
      <rect x="53" y="42" width="14" height="23" rx="2.5" fill={PAL.slate} />
      <rect x="55" y="45.5" width="10" height="16" rx="1" fill={PAL.ice} />
      {/* The shield of the insurance */}
      <path d="M90 42L100 45.5V53Q100 61 90 65Q80 61 80 53V45.5Z" fill={PAL.blue} />
      <path d="M90 42L100 45.5V53Q100 61 90 65Z" fill={PAL.blueShade} />
      <Coin cx={30} cy={83} r={9} />
      <Coin cx={60} cy={83} r={9} />
      <Coin cx={90} cy={83} r={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
