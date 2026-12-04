import { useId, type JSX } from 'react';
import { Ground, PAL, Shade, Shine, limb } from '../kit';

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

const BODY = 'M40 44Q42 37 50 37H86Q90 34 96 35.4Q103 37.6 103 46V62Q103 72 96 75Q86 80 70 80H52Q41 80 38 72Q36 66 36 56Z';
const NECK = 'M50 38L30 27L22 50L42 74Z';
/** The black patches: a saddle over the back, the hip, the shoulder. */
const PATCHES =
  'M54 32Q60 44 56 54Q60 66 71 63Q79 59 77 47Q81 40 79 32Z' +
  'M86 32Q87 44 93 49Q99 55 108 51V32Z' +
  'M42 48Q40 58 47 62Q55 64 57.4 55Q58.6 46 51 43Q45 41 42 48Z';

/**
 * The cow, side view, head to the left, hooves on y 104. `patch` and `rim` colour the patches (the
 * calf's are brown); `head` scales the head about the top of the neck and `eye` is the eye's radius
 * (both bigger on the calf); `lift` raises the body on longer legs (the calf); `udder` false leaves
 * the udder out (the calf).
 */
function Cow({ patch = COW.patch, rim = COW.rim, eye = 2.5, head = 1, lift = 0, udder = true }: {
  patch?: string; rim?: string; eye?: number; head?: number; lift?: number; udder?: boolean;
}) {
  const id = `cow-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const L = lift;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <clipPath id={`${id}-b`}><path d={BODY + NECK} /></clipPath>
        <clipPath id={`${id}-p`}><path d={PATCHES} /></clipPath>
      </defs>
      {/* The far legs and the tail behind the body */}
      <path d={limb([48, 70 - L], [47, 100], 9, 6)} fill={COW.far} />
      <path d={limb([86, 64 - L], [90, 86 - L / 2], 13, 7)} fill={COW.far} />
      <path d={limb([90, 86 - L / 2], [88, 100], 7, 6)} fill={COW.far} />
      <g transform={`translate(0 ${-L})`}>
        <path d="M101.6 42Q106 60 104.6 84" fill="none" stroke={patch} strokeWidth="2.4" />
        <path d="M104.6 82Q107 88 104.4 93Q101.6 88 104.6 82Z" fill={patch} stroke={patch} strokeWidth="2" />
        {/* The lighter rim of the patches where they meet the edge (only there) */}
        <g clipPath={`url(#${id}-p)`}>
          <path d={BODY + NECK} fill="none" stroke={rim} strokeWidth="2.6" />
        </g>
        {/* Neck and body in white with the shade underneath, the patches, the throat in shade */}
        <Shade color={PAL.steel} opacity={0.3} at={[74, 96, 66, 20]}>
          <path d={NECK} fill={COW.white} />
          <path d={BODY} fill={COW.white} />
        </Shade>
        <g clipPath={`url(#${id}-b)`}>
          <path d={PATCHES} fill={patch} />
          <path d="M36 40L24 58L36 70L46 60Z" fill={COW.shade} />
        </g>
        {udder && (
          <>
            {/* The udder between the hind legs, two teats in view */}
            <path d="M72 76Q72 86 80 86.6Q88 87 89 77Z" fill={COW.pink} />
            <path d="M83 77H89Q88.6 86 82 86.6Z" fill={COW.pinkShade} />
            <path d={limb([76, 84], [76, 90.4], 3.6, 2.8)} fill={COW.pink} />
            <path d={limb([85, 84], [85, 90.4], 3.6, 2.8)} fill={COW.pinkShade} />
          </>
        )}
        <g transform={`translate(40 34) scale(${head}) translate(-40 -34)`}>
          <CowHead patch={patch} rim={rim} eye={eye} />
        </g>
        <Shine d="M84 41Q88 39.4 92 39.8" width={2.4} opacity={0.8} />
      </g>
      {/* The near legs: a straight front leg, a hind leg with its hock */}
      <path d={limb([41, 70 - L], [40, 100], 10, 6.4)} fill={COW.white} />
      <path d={`M41.8 ${72 - L}L43.6 99`} stroke={COW.shade} strokeWidth="2" />
      <path d={limb([93, 62 - L], [98, 86 - L / 2], 15, 7.4)} fill={COW.white} />
      <path d={limb([98, 86 - L / 2], [95, 100], 7.4, 6.4)} fill={COW.white} />
      <path d={`M100 ${70 - L}Q101.6 ${80 - L / 2} 99.4 ${88 - L / 2}L97.6 99`} fill="none" stroke={COW.shade} strokeWidth="2" />
      {/* Hooves */}
      <path d="M43.4 99H51.4L52.6 104H42.4Z" fill={PAL.slate} />
      <path d="M36.4 99H44L45.2 104H35.2Z" fill={PAL.slateDark} />
      <path d="M84.4 99H92L93.2 104H83.2Z" fill={PAL.slate} />
      <path d="M91.4 99H99L100.2 104H90.2Z" fill={PAL.slateDark} />
    </g>
  );
}

export default {
  // "de melkrobot": the milking robot — the cow of "de koe" stands in the robot's box (steel tubes
  // round her); from the robot's cabinet at the back a jointed steel arm reaches in under her and
  // holds the teat cups on her udder. A green light on the cabinet.
  'w.melkrobot': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={52} ry={3.6} />
      {/* The far tubes of the box */}
      <path d="M14 40V104M14 40H84M14 64H84" stroke={PAL.steelDark} strokeWidth="3" />
      <g transform="translate(6 35.4) scale(0.66)">
        <Cow />
      </g>
      {/* The robot's cabinet behind the cow */}
      <rect x="86" y="44" width="24" height="60" rx="2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
      <rect x="102" y="44" width="8" height="60" rx="1" fill={PAL.slateDark} />
      <circle cx="94" cy="52" r="3" fill={PAL.leaf} />
      <rect x="89" y="60" width="10" height="7" rx="1" fill={PAL.ice} />
      {/* The arm: shoulder at the cabinet, elbow, wrist under the udder, the cups up on the teats */}
      <path d="M90 78L80 96H64" fill="none" stroke={PAL.silver} strokeWidth="7" />
      <path d="M80 96H64" stroke={PAL.silverShade} strokeWidth="2" transform="translate(0 2.4)" />
      <circle cx="90" cy="78" r="5" fill={PAL.steelDark} />
      <circle cx="80" cy="96" r="4.6" fill={PAL.steelDark} />
      <path d="M50 96H68" stroke={PAL.slate} strokeWidth="5" />
      <path d="M53 93V85M58 93V85M63 93V85M67.6 93V85" stroke={PAL.silver} strokeWidth="3.6" strokeLinecap="butt" />
      {/* The near tubes of the box in front of the cow */}
      <path d="M86 38V104" stroke={PAL.steel} strokeWidth="3.4" />
      <path d="M10 38H88" stroke={PAL.steel} strokeWidth="3.4" />
      <path d="M10 38V104" stroke={PAL.steel} strokeWidth="3.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
