import { deurMetSlot, sleutelInSlot } from '../echt/ambacht';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "afsluiten": to lock up — a hand turns the key in the lock of the shut front door, under the handle, and the
  // bolt stands in the frame; a curved blue arrow shows the turn.
  // Once: the key turns a quarter in the lock, (the door is locked once).
  'w.afsluiten': () => (
    <g strokeLinejoin="round">
      {deurMetSlot()}
      {/* The key and the hand turn together */}
      <Move kind="turn" turn={60} at={[74.75, 72]} once>
        {sleutelInSlot()}
        <Hand pose="pinch" x={49} y={109} scale={0.62} skin={SKIN.henk} sleeve={['#3d5a80', PAL.navyShade]} />
      </Move>
      <CurveArrow from={[64, 52]} to={[34, 68]} bend={10} color={PAL.sky} width={6} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
