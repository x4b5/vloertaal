import { useId, type JSX, type ReactNode } from 'react';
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
 * the udder out (the calf). Here also `children`: drawn after the body and before the near legs, in the
 * cow's units (the milking cluster, so her near hind leg stands in front of it).
 */
function Cow({ patch = COW.patch, rim = COW.rim, eye = 2.5, head = 1, lift = 0, udder = true, children }: {
  patch?: string; rim?: string; eye?: number; head?: number; lift?: number; udder?: boolean; children?: ReactNode;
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
      {children}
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

/** A teat cup on a teat (in the cow's units): a steel shell with its shade side, the dark rim of its
 *  rubber liner at the top. (x, y) is the top of the cup; `far` draws it a step darker (the far pair). */
const cup = (x: number, y: number, far = false) => (
  <g>
    <path d={`M${x - 4.6} ${y}H${x + 4.6}L${x + 3.4} ${y + 14.4}Q${x + 3.2} ${y + 16} ${x + 1.4} ${y + 16}H${x - 1.4}Q${x - 3.2} ${y + 16} ${x - 3.4} ${y + 14.4}Z`} fill={far ? PAL.steelDark : PAL.steel} />
    <path d={`M${x + 1.1} ${y}H${x + 4.6}L${x + 3.4} ${y + 14.4}Q${x + 3.2} ${y + 16} ${x + 1.4} ${y + 16}Z`} fill={far ? PAL.slate : PAL.steelDark} />
    <rect x={x - 5.2} y={y - 1.7} width="10.4" height="3.6" rx="1.2" fill={PAL.slateDark} />
  </g>
);

export default {
  // "melken": to milk — the cow of "de koe", whole, from the side, a little taller on her legs: on her
  // udder the milking cluster (four steel teat cups, their short tubes to the claw under them), and
  // from the claw a thick black milk hose, behind her hind leg, to a steel milk churn behind her.
  'w.melken': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={52} ry={3.6} />
      {/* The milk churn: a steel can, its shoulder, neck and lid, two bands */}
      <path d="M91 104V87Q91 83 94.4 81L97 79.4V75H105V79.4L107.6 81Q111 83 111 87V104Z" fill={PAL.silver} />
      <path d="M103.4 104V87Q103.4 83 102.6 81L101.8 79.4V75H105V79.4L107.6 81Q111 83 111 87V104Z" fill={PAL.silverShade} />
      <rect x="95" y="71.4" width="12" height="4.4" rx="1.4" fill={PAL.steelDark} />
      <path d="M91 91H111M91 99H111" stroke={PAL.steel} strokeWidth="1.8" />
      <g transform="translate(-3 16.6) scale(0.84)">
        <Cow lift={6}>
          {/* The thick milk hose from the claw, low along the floor, up into the churn's lid; a lighter rim
              under it, so it also reads on the dark card */}
          <path d="M86 101Q100 106 106 100Q110 95 110.4 80Q111 68 118.4 67.4" fill="none" stroke={PAL.steelDark} strokeWidth="8" />
          <path d="M86 101Q100 106 106 100Q110 95 110.4 80Q111 68 118.4 67.4" fill="none" stroke={PAL.slateDark} strokeWidth="5.2" />
          {/* The far pair of cups, the short tubes to the claw, the near pair */}
          {cup(79.6, 78, true)}
          {cup(90.4, 78, true)}
          <path d="M74 95Q74.4 97.6 77 99M84.6 95Q84.2 97.6 82 99M79.4 94.6V98M90 94.6Q89.6 98 85.4 99.2" fill="none" stroke={PAL.slateDark} strokeWidth="2.2" />
          {cup(73.4, 80)}
          {cup(85, 80)}
          {/* The claw: a steel bowl with a clear top, under the cups */}
          <path d="M70.4 99H89L87.4 103.4Q86.8 104.6 85.2 104.6H74.2Q72.6 104.6 72 103.4Z" fill={PAL.silver} />
          <path d="M83 99H89L87.4 103.4Q86.8 104.6 85.2 104.6H82Z" fill={PAL.silverShade} />
          <path d="M71.4 99.2Q71.4 95.4 79.7 95.4Q88 95.4 88 99.2Z" fill={PAL.ice} />
        </Cow>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
