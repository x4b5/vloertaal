import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shine } from '../kit';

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
    <path d="M75 66H57" stroke={PAL.steelDark} strokeWidth="6" strokeLinecap="round" />
    <path d="M75 65H57" stroke={PAL.mist} strokeWidth="4.4" strokeLinecap="round" />
  </g>
);

export default {
  // "aankloppen": to knock on the door — the hotel-room door (peephole, card lock); a fist knocks on it,
  // with small knock arcs at the knuckles.
  'w.aankloppen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <RoomDoor led={PAL.red} />
      {/* The fist, knuckles to the door */}
      <Hand pose="fist" x={46} y={88} rotate={-8} scale={0.92} skin={SKIN.bram} sleeve={[PAL.purple, PAL.purpleShade]} />
      {/* The knock */}
      <g fill="none" stroke={PAL.slateDark} strokeWidth="3.4">
        <path d="M30 52Q24 62 30 72" />
        <path d="M23 46Q14 62 23 78" />
        <path d="M62 44Q70 52 68 62" />
        <path d="M68 36Q80 48 76 64" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
