import { Vuilnisauto } from '../echt/voertuigen';
import type { JSX } from 'react';
import { Bust } from '../bust';

export default {
  // "de aanwijzer": the banksman (the person who guides the driver) — a bin lorry seen from the side,
  // reversing to the right (its red rear light and amber beacon on), and Bram in his hi-vis vest behind
  // it, both hands raised with open palms to the lorry: come on back, stop there.
  // On the intro card his near hand waves to and fro: he keeps guiding (the owner, 30 November 2026).
  'w.aanwijzer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Vuilnisauto x={38} y={96} s={0.66} spiegel />
      {/* Bram, guiding: both arms up from his shoulders, open hands to the lorry */}
      <Bust who="bram" x={88} y={124} scale={0.56} expr="neutral" reach={[
        { side: 'r', pose: 'open', x: 111, y: 78, rotate: 6, scale: 0.46, elbow: [114, 101] },
        { side: 'l', pose: 'open', x: 65, y: 78, rotate: -6, scale: 0.46, mirror: true, elbow: [62, 101], move: { kind: 'wave', turn: -18 } },
      ]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
