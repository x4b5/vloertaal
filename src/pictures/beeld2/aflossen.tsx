import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, Hand, PAL, SKIN } from '../kit';
import { Figure } from '../bust';
import { machine as Machine } from '../echt/apparaten';

export default {
  // "aflossen": to take over from someone — Jada of the next shift stands at the machine and waves;
  // Bram walks away with his bag, his shift is done (the arrow out). A memory picture ('hook').
  'w.aflossen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      <g transform="translate(36 52) scale(0.5)"><Machine /></g>
      <Figure who="jada" x={98} y={104} s={0.8} step={0.2} left near={[[17, -62], [20, -74]]} />
      {/* Her waving hand, open, so the raised arm does not read as a stick */}
      <Hand pose="open" x={82} y={45} rotate={-14} scale={0.17} skin={SKIN.jada} />
      <Figure who="bram" x={30} y={104} s={0.8} step={0.8} left gaze={[-1, 0]} near={[[13.6, -59], [14.2, -46]]}>
        <path d="M13 -46Q15.5 -51.4 18 -46" fill="none" stroke={PAL.brown} strokeWidth="1.8" />
        <path d="M11.4 -46H20.6Q22 -46 22 -44.6V-33.4Q22 -32 20.6 -32H11.4Q10 -32 10 -33.4V-44.6Q10 -46 11.4 -46Z" fill={PAL.brown} />
        <path d="M10 -40.6H22" stroke="#4e2d18" strokeWidth="1.3" />
      </Figure>
      <Arrow from={[42, 11]} to={[12, 11]} color={PAL.sky} width={5.6} head={8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
