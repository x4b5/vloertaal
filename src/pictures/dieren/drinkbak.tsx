import { type JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';
import { KoeKop } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */

/** The white of the cow and its shade side; the black patches and their lighter rim for the dark card. */
const COW = { white: PAL.paper, shade: PAL.paperShade, far: PAL.mist, patch: PAL.ink, rim: PAL.steelDark, pink: PAL.redLight, pinkShade: '#d99a90' };


export default {
  // "de drinkbak": the drinking trough — a stainless steel trough fixed on a concrete block, seen a
  // little from above so the water shows inside, the float valve under its cover at the left end
  // with the water pipe coming down into it; the cow of "de koe" puts its head over the rim and
  // drinks (its neck comes in from the top right).
  'w.drinkbak': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={104} rx={48} ry={4} />
      {/* The water pipe down to the valve */}
      <path d="M24 38V18Q24 14 20 14H8" fill="none" stroke={PAL.steelDark} strokeWidth="5" />
      {/* The concrete block it is fixed on */}
      <path d="M18 88H94V104H18Z" fill={PAL.mist} />
      <path d="M80 88H94V104H80Z" fill={PAL.steel} opacity=".6" />
      {/* The inside: the far wall, the water with its ripples */}
      <path d="M8 58L14 46H96L102 58Z" fill={PAL.steel} />
      <path d="M10 57L14.6 50H95.4L100 57Z" fill={PAL.ice} />
      {/* The cow's neck from the top right, its head down to the water */}
      <Shade color={PAL.steel} opacity={0.3} at={[96, 62, 44, 12]}>
        <path d="M54 32Q80 12 122 10V62Q92 62 56 58Z" fill={COW.white} />
      </Shade>
      <path d="M86 15Q90 28 102 28Q114 26 122 18V10Q100 10 86 15Z" fill={COW.patch} stroke={COW.rim} strokeWidth="2.6" paintOrder="stroke" />
      <g transform="translate(28.2 -10.7) scale(1.1) rotate(-20 28 40)">
        <KoeKop />
      </g>
      <path d="M30 54.6H44M68 54.6H82" stroke={PAL.sky} strokeWidth="1.8" />
      <path d="M36 52.4H40" stroke={PAL.white} strokeWidth="1.8" opacity=".9" />
      {/* The front of the trough: rolled rim, the steel bowed a little in, shade on the right */}
      <path d="M8 58H102L97 88Q96 92 92 92H18Q14 92 13 88Z" fill={PAL.silver} />
      <path d="M84 58H102L97 88Q96 92 92 92H82Q88 74 84 58Z" fill={PAL.silverShade} />
      <path d="M8 58H102" stroke={PAL.steel} strokeWidth="3.4" />
      <path d="M14 81H94" stroke={PAL.silverShade} strokeWidth="1.6" />
      <Shine d="M18 66H54" width={3} opacity={0.8} />
      {/* The float valve's cover at the left end */}
      <path d="M12 44Q12 40 16 40H32Q36 40 36 44V54H12Z" fill={PAL.slate} />
      <path d="M28 40H32Q36 40 36 44V54H28Z" fill={PAL.slateDark} />
      <path d="M15 44.6H24" stroke={PAL.steel} strokeWidth="1.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
