import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust, ChildHead, type ChildLook } from '../child';

/**
 * A toddler sitting cross-legged on the floor (ChildBust with `lap`), its head drawn again a size
 * bigger and a little lower over the bust's own: a big round head on small shoulders, hardly any neck.
 */
function Toddler({ x, y, s, shirt, lap, ...look }: ChildLook & { x: number; y: number; s: number; shirt: [string, string]; lap: [string, string] }) {
  const neck = y - 38 * s;
  return (
    <g>
      <ChildBust x={x} y={y} scale={s} age="toddler" shirt={shirt} lap={lap} {...look} hair="none" />
      <ChildHead x={x} y={neck + 7.4 * s} s={s * 1.3} age="toddler" bold neck={false} {...look} />
    </g>
  );
}

export default {
  // "de groep": the group (the children who are together every day) — three toddlers (the style-B
  // children of child.tsx, with big round toddler heads) sitting cross-legged side by side on one
  // plain green mat, the one in the middle a little further back.
  'w.groep': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The mat */}
      <ellipse cx="60" cy="96" rx="54" ry="12" fill={PAL.greenShade} />
      <ellipse cx="60" cy="94" rx="54" ry="11" fill={PAL.green} />
      <Toddler x={60} y={88} s={0.56} skin={SKIN.henk} hair="tails" tone="blond" lash shirt={[PAL.purple, PAL.purpleShade]} lap={[PAL.navyLight, PAL.navy]} />
      <Toddler x={27} y={100} s={0.58} skin={SKIN.jada} hair="curls" tone="dark" shirt={[PAL.red, PAL.redShade]} lap={[PAL.blue, PAL.blueShade]} />
      <Toddler x={93} y={100} s={0.58} skin={SKIN.bram} hair="short" tone="red" shirt={[PAL.yellow, PAL.yellowShade]} lap={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
