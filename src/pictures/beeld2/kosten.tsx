import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Hand, PAL, SKIN } from '../kit';
import { Coin, EuroSign } from './lening';

export default {
  // "de kosten": the costs (what you must pay) — a till receipt with the total in euros, and a coin going
  // out of an open hand to it (a red arrow, as the money that goes off in "netto"): that is what you pay. A memory picture ('hook').
  'w.kosten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(4 86 54)">
        <path d="M66 10H108V92L103 88L98 92L93 88L88 92L83 88L78 92L73 88L66 92Z" fill={PAL.paperShade} transform="translate(2 3)" />
        <path d="M66 10H108V92L103 88L98 92L93 88L88 92L83 88L78 92L73 88L66 92Z" fill={PAL.white} />
        {[22, 31, 40, 49].map((y) => (
          <g key={y}>
            <path d={`M72 ${y}H88`} stroke={PAL.line} strokeWidth="2.6" />
            <path d={`M95 ${y}H102`} stroke={PAL.line} strokeWidth="2.6" />
          </g>
        ))}
        <path d="M72 59H102" stroke={PAL.mist} strokeWidth="1.6" strokeDasharray="3 3" />
        <EuroSign cx={79} cy={72} s={6.4} color={PAL.ink} width={2.8} />
        <path d="M90 72H102" stroke={PAL.ink} strokeWidth="4" />
      </g>
      <Hand pose="palm" x={10} y={112} rotate={72} mirror scale={1} skin={SKIN.henk} sleeve={[PAL.orange, PAL.orangeShade]} arm={30} />
      <Coin cx={36} cy={80} r={11} />
      <Arrow from={[36, 60]} to={[60, 44]} color={PAL.red} width={5} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
