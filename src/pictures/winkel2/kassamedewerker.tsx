import { bandspul, kassameubel, literpak } from '../echt/figspul4';
import type { JSX } from 'react';
import { Bust } from '../bust';

export default {
  // "de kassamedewerker": the cashier — Amina behind the checkout, her chest and arms in view: one
  // hand takes the milk over the scanner. Shopping waits on the belt, the till stands on her other
  // side. Everything in one scale (25 December 2026, the owner: "die verhoudingen kloppen niet"): a
  // litre of milk is as tall as her face without the forehead. A person: it stays still.
  'w.kassamedewerker': () => (
    <Bust who="amina" x={64} y={87} scale={0.68} look="l" expr="pleased" reach={[
      { side: 'l', pose: 'pinch', mirror: true, x: 47, y: 77, rotate: 78, scale: 0.46, elbow: [33, 82], keep: true, hold: literpak(), under: <>{kassameubel()}{bandspul()}</> },
    ]} />
  ),
} as Record<string, () => JSX.Element>;
