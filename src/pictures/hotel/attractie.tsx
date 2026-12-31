import { ChildBust } from '../child';
import { achtbaanVoor } from '../echt/zorgding';
import { achtbaanKar } from '../echt/zorgding';
import { achtbaan } from '../echt/zorgding';
import { KindArm } from '../kindarm';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';

export default {
  // "de attractie": the ride, an attraction in a theme park — a roller coaster: a blue track that
  // runs into a big loop on steel supports, and on it the red ride car (the car of "de beugel")
  // with two riders, their arms up.
  'w.attractie': () => (
    <g>
      {achtbaan()}
      {achtbaanKar()}
      {([[43.500, SKIN.jada, 'curls', 'dark', [PAL.yellow, PAL.yellowShade]], [76.500, SKIN.bram, 'short', 'brown', [PAL.green, PAL.greenShade]]] as const).map(([x, skin, hair, tone, shirt], i) => (
        <g key={x}>
          <KindArm van={[x - 9, 82]} elleboog={[x - 15, 71]} pols={[x - 12, 58]} w={7} shirt={[...shirt]} skin={skin} open />
          <KindArm van={[x + 9, 82]} elleboog={[x + 15, 71]} pols={[x + 12, 58]} w={7} shirt={[...shirt]} skin={skin} open spiegel />
          <ChildBust x={x} y={96} scale={0.46} age="child" hair={hair} tone={tone} skin={skin} shirt={[...shirt]} expr="joy" turn={i ? 'l' : 'r'} bold />
        </g>
      ))}
      {achtbaanVoor()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
