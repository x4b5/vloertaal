import { kassascherm } from '../echt/figspul4';
import { Blad } from '../zitten';
import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { Bust } from '../bust';

export default {
  // "de kassamedewerker": the cashier — Amina sitting at the checkout: in front of her the wooden counter
  // with the dark till and its green screen on her left, the scanner's glass window in the counter
  // top, and a little belt with a product coming in on her right. A person: it stays still.
  'w.kassamedewerker': () => (
    <g strokeLinejoin="round">
      <Bust who="amina" x={62} y={112} scale={0.82} expr="pleased" reach={[{ side: 'r', pose: 'pinch', x: 82.4, y: 84.5, rotate: 58, scale: 0.46, elbow: [92, 104], front: (
<>
      {/* The counter */}
      <rect x="4" y="88" width="112" height="26" rx="3" fill={PAL.cardDark} />
      <Blad x0={4} x1={116} y={86} h={5.6} />
      <rect x="44" y="86" width="30" height="5" rx="1.5" fill={PAL.slate} />
      <rect x="46" y="87" width="26" height="3" rx="1" fill={PAL.ice} opacity=".8" />
      {/* The belt with a product */}
      {kassascherm()}
      <Shine d="M10 88H40" width={2.2} opacity={0.35} />
</>
) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
