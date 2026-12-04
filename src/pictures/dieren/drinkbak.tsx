import { useId, type JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */

/** The white of the cow and its shade side; the black patches and their lighter rim for the dark card. */
const COW = { white: PAL.paper, shade: PAL.paperShade, far: PAL.mist, patch: PAL.ink, rim: PAL.steelDark, pink: PAL.redLight, pinkShade: '#d99a90' };

const HEAD = 'M28 25Q35.4 25 36.4 32.4L35.4 42Q33.4 50 26.4 56L21.4 61Q16.4 64.4 12 61.4Q8.6 58.6 10.2 53.4L15.8 40Q20.6 27.6 28 25Z';

/** The cow's head (in the cow's own units: the poll at (28, 25), the muzzle at (12, 58)), its ear and eye;
 *  a black patch over the poll behind the eye, so the white head does not carry its outline alone. */
function CowHead({ patch = COW.patch, rim = COW.rim, eye = 2.5 }: { patch?: string; rim?: string; eye?: number }) {
  const id = `cowhead-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <clipPath id={id}><path d={HEAD} /></clipPath>
      </defs>
      {/* The head, its cheek and jaw in shade, a patch over the poll behind the eye with its rim */}
      <Shade color={PAL.steel} opacity={0.3} at={[40, 56, 13, 13]}>
        <path d={HEAD} fill={COW.white} />
      </Shade>
      <path d="M24 20Q28 30 33 34Q37 40 35 48L42 46V20Z" fill={patch} clipPath={`url(#${id})`} />
      {/* The muzzle, nostril and mouth */}
      <path d="M11.6 49Q17.6 47 22.6 52.6Q24 58.6 21.4 61Q16.4 64.4 12 61.4Q8.6 58.6 10.2 53.4Z" fill={COW.pink} />
      <path d="M12.6 53Q14.6 51.6 16.2 53.6" fill="none" stroke={COW.pinkShade} strokeWidth="1.8" />
      <path d="M13.4 59.6Q16.6 60.8 19.8 58.8" fill="none" stroke={COW.pinkShade} strokeWidth="1.4" />
      {/* The ear sticks out sideways behind the eye */}
      <path d="M33 31Q41 24.4 50 27Q46.6 35 36 36.4Z" fill={patch} stroke={rim} strokeWidth="2.6" paintOrder="stroke" />
      <path d="M37 32.4Q42 29 46.6 29.4" fill="none" stroke={rim} strokeWidth="1.4" />
      {/* A big, friendly eye with a glint, and a lid line */}
      <circle cx="27" cy="36.6" r={eye} fill={PAL.ink} />
      <circle cx={27 - eye * 0.34} cy={36.6 - eye * 0.34} r={eye * 0.36} fill={PAL.white} />
      <path d={`M${27 - eye - 0.8} ${36.6 - eye * 0.6}Q27 ${36.6 - eye - 2.2} ${27 + eye + 0.6} ${36.6 - eye * 0.8}`} fill="none" stroke={COW.shade} strokeWidth="1.3" />
    </g>
  );
}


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
        <CowHead />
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
