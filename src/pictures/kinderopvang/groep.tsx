import { Child } from '../child';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';

export default {
  // "de groep": the group (the children who are together every day) — three toddlers (the style-B
  // children of child.tsx, with big round toddler heads) sitting cross-legged side by side on one
  // plain green mat, the one in the middle a little further back.
  'w.groep': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The mat */}
      <ellipse cx="60" cy="96" rx="54" ry="12" fill={PAL.greenShade} />
      <ellipse cx="60" cy="94" rx="54" ry="11" fill={PAL.green} />
      {/* Three toddlers sitting on it, whole, their arms on their legs */}
      <Child x={52} y={92} s={1.02} age="toddler" sit skin={SKIN.henk} hair="tails" tone="blond" lash expr="joy" top={[PAL.purple, PAL.purpleShade]} legs={[PAL.navyLight, PAL.navy]} near={[[10, -14], [15, -8.6]]} far={[[4, -14], [11, -9.6]]} />
      <Child x={20} y={101} s={1.12} age="toddler" sit skin={SKIN.jada} hair="curls" tone="dark" expr="pleased" top={[PAL.red, PAL.redShade]} legs={[PAL.blue, PAL.blueShade]} near={[[10, -14], [15, -8.6]]} far={[[4, -14], [11, -9.6]]} />
      <Child x={100} y={101} s={1.12} left age="toddler" sit skin={SKIN.bram} hair="short" tone="red" expr="pleased" top={[PAL.yellow, PAL.yellowShade]} legs={[PAL.blue, PAL.blueShade]} near={[[10, -14], [15, -8.6]]} far={[[4, -14], [11, -9.6]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
