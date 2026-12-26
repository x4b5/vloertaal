import { deurMetSlot, sleutelInSlot } from '../echt/ambacht';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "afsluiten": to lock up — a hand turns a brass key in the lock of a wooden door (the key's bow lies
  // flat, turned), next to the door handle; a curved blue arrow shows the turn.
  // Once: the key turns a quarter in the lock, from upright to flat (the door is locked once).
  'w.afsluiten': () => (
    <g strokeLinejoin="round">
      {deurMetSlot()}
      {/* The key and the hand turn together */}
      <Move kind="turn" turn={90} at={[74, 72]} once>
        <g transform="translate(74 72) scale(.72) translate(-74 -72)">{sleutelInSlot()}</g>
        {/* The bow between finger and thumb (5 December 2026, pose "pinch") */}
        <Hand pose="pinch" x={42} y={94.6} scale={0.62} skin={SKIN.henk} sleeve={['#3d5a80', PAL.navyShade]} />
      </Move>
      <CurveArrow from={[64, 44]} to={[22, 52]} bend={10} color={PAL.sky} width={6} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
