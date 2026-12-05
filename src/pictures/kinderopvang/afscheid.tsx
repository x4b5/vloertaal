import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { Ground, Hand, Move, PAL, SKIN, limb } from '../kit';
import { Child } from '../child';

export default {
  // "het afscheid": the goodbye — at the open door of the group, the parent (Henk) goes and waves; the
  // toddler in the room (the style-B child of child.tsx) waves back with its hand up high.
  // On the intro card both hands wave to and fro (the owner, 30 November 2026).
  'w.afscheid': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {/* The door frame, the opening and the open door */}
      <rect x="10" y="14" width="46" height="91" rx="3" fill={PAL.mist} />
      <rect x="15" y="19" width="36" height="86" fill="#e3f5ff" />
      <path d="M51 19L64 24V100L51 105Z" fill={PAL.card} />
      <path d="M60 22.5L64 24V100L60 101.6Z" fill={PAL.cardShade} />
      {/* The parent (Henk) in the doorway, waving: his navy coat with its lighter rim, his sleeve and open hand */}
      <path d="M21.6 72Q21.8 66.2 27.4 65.8H38.6Q44.2 66.2 44.4 72L45.2 105H20.8Z" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="1.6" />
      <path d="M39.6 66Q44.2 66.6 44.4 72L45.2 105H40.6Z" fill={PAL.navyShade} />
      <path d="M33 72V105" stroke={PAL.navyShade} strokeWidth="1.3" />
      <Move kind="wave" turn={-18} at={[25, 71]}>
        <path d={limb([25, 71], [19.4, 57], 6.4, 5.4)} fill={PAL.navyLight} />
        <Hand pose="open" x={19} y={56} rotate={-16} scale={0.3} skin={SKIN.henk} />
      </Move>
      <g transform="translate(33 66) scale(0.42) translate(-60 -96)">
        <CastHead who="henk" expr="pleased" gaze={[0, 0]} />
      </g>
      {/* The toddler (child.tsx), turned to the door, waving back with its hand up high */}
      <Child
        x={88} y={104} s={1.22} age="toddler" left skin={SKIN.amina} hair="curls" tone="dark"
        top={[PAL.purple, PAL.purpleShade]} legs={[PAL.slate, PAL.slateDark]} expr="joy"
        near={[[11.4, -36.4], [11, -44.6]]} nearHand="open"
        wrapNear={(arm) => <Move kind="wave" turn={18} at={[6.2, -30.2]}>{arm}</Move>}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
