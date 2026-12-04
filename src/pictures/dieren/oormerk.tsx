import { useId, type JSX } from 'react';
import { PAL, Shade } from '../kit';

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
  // "het oormerk": the ear tag — the head of the cow of "de koe", close: in her ear the yellow ear
  // tag, a round stud through the ear and the flat tag hanging from it, with a row of dots (no
  // digits).
  'w.oormerk': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The neck, off to the bottom right */}
      <Shade color={PAL.steel} opacity={0.3} at={[100, 110, 30, 20]}>
        <path d="M60 30Q90 34 116 62L118 120H56Q64 96 54 74Z" fill={COW.white} />
      </Shade>
      <path d="M86 40Q84 58 98 66Q110 70 118 64V56Q104 42 86 40Z" fill={COW.patch} stroke={COW.rim} strokeWidth="2.6" paintOrder="stroke" />
      <g transform="translate(-14 -40) scale(2.3)">
        <CowHead eye={2.4} />
      </g>
      {/* The tag: the stud through the ear, the flat tag hanging from it */}
      <path d="M86 32H104L106 60Q106 64 102 64H90Q86 64 86 60Z" fill={PAL.yellow} transform="rotate(-8 95 32)" />
      <path d="M100 32H104L106 60Q106 64 102 64H100Z" fill={PAL.yellowShade} transform="rotate(-8 95 32)" />
      <circle cx="95" cy="30" r="4.4" fill={PAL.yellowShade} />
      <circle cx="95" cy="30" r="2.2" fill={PAL.yellow} />
      <g transform="rotate(-8 95 32)">
        <circle cx="90.6" cy="50" r="1.8" fill={PAL.ink} />
        <circle cx="95.6" cy="50" r="1.8" fill={PAL.ink} />
        <circle cx="100.6" cy="50" r="1.8" fill={PAL.ink} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
