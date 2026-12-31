import { Huis, PANNEN, WIT } from '../echt/huis';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Coin, MonthSheet } from './lening';

/** A small house (the house of "de huur", group34), its base centred on (x, y): `s` = 1 is 42 wide. */
const House = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <Huis x={x} y={y} s={s * 0.88} muur={WIT} dak={PANNEN} deur={PAL.wood} />;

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
