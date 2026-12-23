import type { JSX } from 'react';
import { Figure } from '../bust';
import { Arrow, Ground, Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "begeleiden": to take someone somewhere — Bram (the host, in his blue work shirt) walks with the
  // visitor (Amina, with her orange visitor pass) at his side and shows her the way with his open hand;
  // a blue arrow on the floor points where they go.
  // On the intro card the two walk in together from the left. Once and slowly (they go there once).
  'w.begeleiden': () => (
    <g strokeLinejoin="round">
      <Ground cx={54} cy={105} rx={46} ry={4} />
      <Arrow from={[80, 100]} to={[112, 100]} color={PAL.sky} width={7} head={12} />
      <Move kind="from" dx={-30} once>
        {/* The visitor (Amina), a step behind, in her purple jacket */}
        <Figure who="amina" x={34} y={104} s={0.94} step={0.7} clothes={[PAL.purple, PAL.purpleShade, PAL.purple, PAL.purpleShade, PAL.steelDark, PAL.slate]}
          wear={<><rect x="-6" y="-68" width="8" height="10" rx="1.6" fill={PAL.white} /><rect x="-6" y="-68" width="8" height="4" rx="1.6" fill={PAL.orange} /></>} />
        {/* The host (Bram), his hand out in front to show the way */}
        <Figure who="bram" x={66} y={104} s={1} step={0.8} clothes={[PAL.blue, PAL.blueShade, PAL.blue, PAL.blueShade, PAL.navy, PAL.navyShade]} near={[[17, -58], [28, -58]]}>
          {/* His open hand, palm up: "this way" (pose "side") */}
          <Hand pose="side" x={27.4} y={-57.6} rotate={84} scale={0.27} skin={SKIN.bram} mirror />
        </Figure>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
