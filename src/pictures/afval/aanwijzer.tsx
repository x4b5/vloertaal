import { Vuilnisauto } from '../echt/voertuigen';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { Film } from '../film';
import { r1 } from '../kit';

export default {
  // "de aanwijzer": the banksman (the person who guides the driver) — a bin lorry seen from the side,
  // reversing to the right (its red rear light and amber beacon on), and Bram in his hi-vis vest behind
  // it, both hands raised with open palms to the lorry: come on back, stop there.
  // On the intro card his near hand waves to and fro: he keeps guiding (the owner, 30 November 2026).
  'w.aanwijzer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Vuilnisauto x={40} y={96} s={0.66} />
      {/* Bram, guiding: both arms up from his shoulders, open hands to the lorry */}
      <Film ms={3600} draw={(t) => {
        // "Come back": both forearms go towards him and out again, together
        const h = 11 - 11 * Math.cos(t * Math.PI * 6);
        const om = (x: number, y: number, [cx, cy]: [number, number], g: number) => {
          const a = (g * Math.PI) / 180;
          return { x: r1(cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a)), y: r1(cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)) };
        };
        return (
      <Bust flip who="bram" x={85} y={124} scale={0.56} expr="neutral" reach={[
        { side: 'r', pose: 'open', ...om(111.5, 85, [115, 101.5], -h), rotate: 4 - h, scale: 0.46, elbow: [115, 101.5] },
        { side: 'l', pose: 'open', ...om(58.5, 85, [55, 101.5], h), rotate: -4 + h, scale: 0.46, mirror: true, elbow: [55, 101.5] },
      ]} />
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
