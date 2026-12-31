import { Armen, Plaats } from '../echt/tafelmens';
import { kleedvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "wachten": to wait — a guest sits at the laid table with an empty plate and waits for the food;
  // the clock above: time goes by ("Tafel zes wacht op het eten").
  'w.wachten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="amina" x={52} k={0.62} y={82}>
        <Bust who="amina" x={52} y={82} scale={0.62} expr="neutral" bold />
      </Plaats>
      {kleedvlak()}
      <Armen who="amina" x={52} y={82} k={0.62} dy={-5} sleeve={[PAL.green, PAL.greenShade]} />
      {/* An empty plate, the fork and the knife beside it, a glass of water */}
      <ellipse cx="53" cy="108" rx="20" ry="7.400" fill={PAL.brown} opacity=".25" />
      <ellipse cx="52" cy="107.500" rx="19" ry="7" fill={PAL.mist} />
      <ellipse cx="52" cy="106.700" rx="19" ry="7" fill={PAL.white} />
      <ellipse cx="52" cy="107" rx="12.500" ry="4.300" fill={PAL.paperShade} />
      <path d="M27 111L31 99M29 99.500L33.500 100.500M30 96L29.500 99.500M32 96L31.500 100M34 96.500L33.500 100.500" fill="none" stroke={PAL.steelDark} strokeWidth="1.500" />
      <path d="M76 111L74 104L71.500 96.500Q75.500 97 76.500 104Z" fill={PAL.steel} stroke={PAL.steelDark} strokeWidth=".900" />
      <path d="M92 84H105L103.500 101Q98.500 103 93.500 101Z" fill={PAL.ice} opacity=".8" /><path d="M92.800 90H104.200L103.300 100.500Q98.500 102.300 93.700 100.500Z" fill={PAL.sky} opacity=".7" />
      <Clock cx={95} cy={27} r={18} hour={1} minute={35} face={<path d="M95 27V11.3A15.7 15.7 0 0 1 104.2 39.7Z" fill={PAL.blueLight} opacity=".55" />} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
