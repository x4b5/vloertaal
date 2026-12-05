import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust } from '../child';

export default {
  // "de groep": the group (the children who are together every day) — five toddlers (the style-B
  // children of child.tsx) sitting cross-legged close together in a ring on a round green mat, three
  // at the back and two in front.
  'w.groep': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The round mat */}
      <ellipse cx="60" cy="88" rx="55" ry="22" fill={PAL.greenShade} />
      <ellipse cx="60" cy="86" rx="55" ry="21" fill={PAL.green} />
      <ellipse cx="60" cy="86" rx="38" ry="12" fill={PAL.leaf} opacity=".45" />
      {/* Back row */}
      <ChildBust x={27} y={74} scale={0.44} age="toddler" skin={SKIN.amina} hair="curls" tone="dark" shirt={[PAL.red, PAL.redShade]} lap={[PAL.blue, PAL.blueShade]} />
      <ChildBust x={60} y={70} scale={0.44} age="toddler" skin={SKIN.henk} hair="tails" tone="blond" lash shirt={[PAL.purple, PAL.purpleShade]} lap={[PAL.navyLight, PAL.navy]} />
      <ChildBust x={93} y={74} scale={0.44} age="toddler" skin={SKIN.jada} hair="short" tone="dark" shirt={[PAL.orange, PAL.orangeShade]} lap={[PAL.blue, PAL.blueShade]} />
      {/* Front row */}
      <ChildBust x={42} y={99} scale={0.48} age="toddler" skin={SKIN.bram} hair="short" tone="red" shirt={[PAL.sky, PAL.skyShade]} lap={[PAL.navyLight, PAL.navy]} />
      <ChildBust x={78} y={99} scale={0.48} age="toddler" skin={SKIN.amina} hair="bob" tone="brown" lash shirt={[PAL.yellow, PAL.yellowShade]} lap={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
