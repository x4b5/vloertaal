import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/**
 * The hotel-room door (the same door in "aankloppen" and "niet storen"): a plain wooden door in a
 * light frame, a peephole, and on the right the card lock: a steel plate with the reader (its light
 * `led`) and a lever handle pointing to the hinge side.
 */
const RoomDoor = ({ led }: { led: string }) => (
  <g>
    {/* The frame */}
    <path d="M12 106V8H96V106H88V16H20V106Z" fill={PAL.mist} />
    <path d="M88 16H96V106H88Z" fill={PAL.steel} opacity=".6" />
    {/* The door */}
    <rect x="20" y="16" width="68" height="90" fill={PAL.wood} />
    <rect x="80" y="16" width="8" height="90" fill={PAL.woodShade} />
    <Shine d="M26 22V96" width={2.6} color={PAL.cardLight} opacity={0.8} />
    {/* The peephole */}
    <circle cx="54" cy="36" r="3.4" fill={PAL.steel} />
    <circle cx="54" cy="36" r="1.6" fill={PAL.slateDark} />
    {/* The card lock and the lever */}
    <rect x="70" y="44" width="10" height="34" rx="1.5" fill={PAL.steel} />
    <rect x="71.6" y="47" width="6.8" height="11" rx="1" fill={PAL.slateDark} />
    <circle cx="75" cy="51" r="1.7" fill={led} />
    <circle cx="75" cy="66" r="4.6" fill={PAL.mist} />
  </g>
);

/** The lever of the door, drawn over the sign that hangs on it. */
const lever = (
  <g>
    <path d="M75 66H57" stroke={PAL.steelDark} strokeWidth="6" strokeLinecap="round" />
    <path d="M75 65H57" stroke={PAL.mist} strokeWidth="4.4" strokeLinecap="round" />
  </g>
);

export default {
  // "niet storen": do not disturb — the hotel-room door of "aankloppen"; on its lever hangs a red door
  // sign with a sleeping moon (a crescent with a closed eye) and two small stars. No letters.
  'w.nietstoren': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <RoomDoor led={PAL.red} />
      {/* The door sign: its depth edge, then the sign with the hole round the lever */}
      <path d="M58 60H70Q72 60 72 62V70H82Q84 70 84 72V104Q84 106 82 106H46Q44 106 44 104V72Q44 70 46 70H56V62Q56 60 58 60Z" fill={PAL.redShade} transform="translate(1.6 2.4)" />
      <path d="M58 60H70Q72 60 72 62V70H82Q84 70 84 72V104Q84 106 82 106H46Q44 106 44 104V72Q44 70 46 70H56V62Q56 60 58 60ZM64 61.6A4.4 4.4 0 1 0 64 70.4A4.4 4.4 0 1 0 64 61.6Z" fill={PAL.red} fillRule="evenodd" />
      {/* The sleeping moon and the stars */}
      <path d="M68 76A13 13 0 1 0 74 98A10.5 10.5 0 1 1 68 76Z" fill={PAL.yellowShine} />
      <path d="M58.4 88.6Q61 91 63.6 88.6" fill="none" stroke={PAL.redShade} strokeWidth="1.6" />
      <path d="M76 80L77 82.6L79.6 83.6L77 84.6L76 87.2L75 84.6L72.4 83.6L75 82.6Z" fill={PAL.white} />
      <path d="M79 92L79.7 93.8L81.5 94.5L79.7 95.2L79 97L78.3 95.2L76.5 94.5L78.3 93.8Z" fill={PAL.white} />
      {lever}
    </g>
  ),
} as Record<string, () => JSX.Element>;
