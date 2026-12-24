import type { JSX } from 'react';
import { Arrow, Ground, Hand, PAL, SKIN, Shade, Shine } from '../kit';
import { Bust } from '../bust';

export default {
  // "de transferplank": the transfer board — a smooth wooden board bridges from the seat of a wheelchair (left)
  // to the edge of the bed (right); Henk, the client, sits on it facing us and slides over it to the bed (an
  // arrow to the right); Amina, behind the bed, helps with a hand at his shoulder.
  'w.transferplank': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      {/* Amina behind the bed */}
      <Bust who="amina" x={96} y={72} scale={0.44} expr="pleased" />
      {/* The bed's end */}
      <rect x="76" y="66" width="40" height="14" rx="5" fill={PAL.mist} />
      <rect x="76" y="66" width="40" height="5" rx="2.5" fill={PAL.paper} />
      <rect x="76" y="80" width="40" height="7" rx="3" fill={PAL.slate} />
      <rect x="104" y="87" width="6" height="14" rx="2" fill={PAL.steel} />
      {/* The wheelchair */}
      <path d="M12 30V70H40" fill="none" stroke={PAL.steel} strokeWidth="4" />
      <rect x="8" y="32" width="10" height="38" rx="4" fill={PAL.blue} />
      <rect x="8" y="66" width="34" height="8" rx="4" fill={PAL.blueShade} />
      <circle cx="20" cy="86" r="17" fill={PAL.slate} />
      <circle cx="20" cy="86" r="11" fill="none" stroke={PAL.mist} strokeWidth="2.4" />
      <circle cx="20" cy="86" r="3" fill={PAL.steel} />
      {/* The board */}
      <path d="M24 66L96 68Q100 68 100 71Q100 74 96 74L24 72Q20 72 20 69Q20 66 24 66Z" fill={PAL.cardDark} transform="translate(0 2.4)" />
      <Shade color={PAL.cardShade} opacity={1} at={[100, 70, 8, 8]}>
        <path d="M24 66L96 68Q100 68 100 71Q100 74 96 74L24 72Q20 72 20 69Q20 66 24 66Z" fill={PAL.card} />
      </Shade>
      <Shine d="M28 68L50 68.6" color={PAL.white} width={1.6} opacity={0.6} />
      {/* Henk on the board, facing us: his thighs come towards us, the knees over the board's edge, the shins down */}
      <Bust who="henk" x={56} y={71} scale={0.46} expr="pleased" trui={[PAL.clay, PAL.clayShade]} />
      {([[49, PAL.steelDark, PAL.slate], [63, PAL.slate, PAL.slateDark]] as [number, string, string][]).map(([x, c, d]) => (
        <g key={x}>
          <path d={`M${x - 5.4} 74H${x + 5.4}L${x + 3.8} 98H${x - 3.8}Z`} fill={c} />
          <path d={`M${x + 1} 80L${x + 5} 80L${x + 3.8} 98H${x + 1}Z`} fill={d} />
          <path d={`M${x - 5} 103.4Q${x - 5.4} 96.6 ${x} 96.4Q${x + 5.4} 96.6 ${x + 5} 103.4Z`} fill={PAL.brown} />
          <path d={`M${x - 5.2} 103H${x + 5.2}V105H${x - 5.2}Z`} fill={PAL.slateDark} />
          <path d={`M${x - 6.8} 72Q${x - 6.8} 65 ${x} 65Q${x + 6.8} 65 ${x + 6.8} 72Q${x + 6.6} 80.6 ${x} 80.6Q${x - 6.6} 80.6 ${x - 6.8} 72Z`} fill={c} />
          <path d={`M${x - 4.6} 78Q${x} 82.4 ${x + 4.6} 78`} fill="none" stroke={PAL.slateDark} strokeWidth="1.2" />
        </g>
      ))}
      {/* Amina's hand at his shoulder */}
      <Hand pose="side" x={83} y={59} mirror rotate={-88} scale={0.36} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={18} />
      <Arrow from={[40, 12]} to={[78, 12]} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
