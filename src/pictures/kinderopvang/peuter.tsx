import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shade, Shine } from '../kit';
import { Child, ChildHead } from '../child';
import { VerreArm } from './verrearm';

/** The toddler's place and size, and how much shorter its body is drawn than the kit's toddler. */
const X = 58;
const Y = 105;
const S = 1.66;
const SHORT = 0.84;
/** The neck base of the kit's standing toddler, in its own units. */
const NECK = -34.4;

export default {
  // "de peuter": the toddler (a child of two or three) — one small child standing (the style-B child of
  // child.tsx), in blue dungarees over a yellow T-shirt, a red ball in its arms. Toddler proportions: the
  // body is drawn a little shorter (short legs, a short round trunk) and the head again a size bigger
  // and lower over it, so the head is about a third of the child and sits on the shoulders with
  // hardly any neck: a toddler, not a school child.
  'w.peuter': () => {
    const neck = Y + NECK * S * SHORT;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={106} rx={26} ry={4} />
        <g transform={`translate(0 ${Y}) scale(1 ${SHORT}) translate(0 ${-Y})`}>
          <Child
            x={X} y={Y} s={S} age="toddler" skin={SKIN.bram} hair="none"
            top={[PAL.yellow, PAL.yellowShade]} sleeves="short" legs={[PAL.blue, PAL.blueShade]} dungarees shoes={PAL.red}
            expr="joy"
            far={[[-10.4, -21.4], [-5.4, -15.6]]}
            near={[[12.4, -21.4], [8.4, -15.4]]}
          >
            {/* The ball in its arms */}
            <Shade color={PAL.redShade} opacity={1} at={[9.6, -14, 3.6, 10]}>
              <circle cx="1.6" cy="-17.4" r="7" fill={PAL.red} />
            </Shade>
            <path d="M-4.9 -19.2Q1.6 -14.8 8.1 -19.2" fill="none" stroke={PAL.white} strokeWidth="1.5" />
            <Shine d="M-3.4 -22.6Q-2 -24.6 0.6 -25" width={1.6} opacity={0.8} />
            <VerreArm arm={[[-10.4, -21.4], [-5.4, -15.6]]} kleur={SKIN.bram[0]} skin={SKIN.bram} />
          </Child>
        </g>
        {/* The bigger toddler head, low on the shoulders */}
        <ChildHead x={X} y={neck + 2} s={0.38 * S * 1.04} age="toddler" skin={SKIN.bram} hair="short" tone="light" expr="joy" bold neck={false} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
