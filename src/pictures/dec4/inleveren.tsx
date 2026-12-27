import { Blad } from '../zitten';
import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN, Shine, Move } from '../kit';

export default {
  // "inleveren": to hand in — a counter with a blue tray on it; a hand from above lowers the staff
  // card into the tray, where the keys already lie. The card's lower half is already inside the tray.
  // On the intro card the hand lowers the card into the tray.
  'w.inleveren': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={54} ry={3.4} />
      {/* The counter: its front and the wooden top with a darker edge */}
      <rect x="6" y="86" width="108" height="20" rx="1.2" fill={PAL.mist} />
      <rect x="92" y="86" width="22" height="20" rx="1.2" fill={PAL.steel} opacity=".55" />
      <Blad x0={4} x1={116} y={79} h={5} />
      {/* The tray: the inside seen from above, then the keys in it */}
      <path d="M38 48H98L104 63H32Z" fill={PAL.skyShade} />
      <path d="M41 52H95L99 63H37Z" fill={PAL.blueShade} />
      {/* The keys on their ring, lying in the tray */}
      <circle cx="80" cy="57" r="4.6" fill="none" stroke={PAL.steel} strokeWidth="2.2" />
      <path d="M84 56.4L96 54.6" stroke={PAL.brass} strokeWidth="3.6" />
      <circle cx="84.6" cy="56.4" r="3.6" fill={PAL.brass} />
      <path d="M92.6 55.1L93.2 58.4M95 54.7L95.6 58" stroke={PAL.brass} strokeWidth="2" />
      <path d="M76.6 60.4L68 62" stroke={PAL.steel} strokeWidth="3.4" />
      <circle cx="76.4" cy="60.4" r="3.4" fill={PAL.steelDark} />
      {/* The staff card going in: a blue band with the slot, a photo, two lines */}
      <Move kind="from" dy={-26} once>
      <g transform="translate(0 6) rotate(-7 56 50)">
        <rect x="44" y="27.5" width="25" height="38" rx="1.6" fill={PAL.paperShade} />
        <rect x="43" y="25" width="25" height="38" rx="1.6" fill={PAL.white} />
        <path d="M44.6 25H66.4Q68 25 68 26.6V33H43V26.6Q43 25 44.6 25Z" fill={PAL.blue} />
        <rect x="51.5" y="27.6" width="8" height="2.6" rx=".8" fill={PAL.blueShade} />
        <rect x="47" y="37" width="11" height="12" rx="1" fill={PAL.mist} />
        <circle cx="52.5" cy="41.4" r="2.8" fill={PAL.steel} />
        <path d="M47.6 49Q52.5 43.8 57.4 49Z" fill={PAL.steel} />
        <path d="M47 54H64M47 58H59" stroke={PAL.line} strokeWidth="1.8" />
      </g>
      {/* The hand from above, the top of the card between finger and thumb (the kit's "pinch", 5
          December 2026) */}
      <Hand pose="pinch" x={55.8} y={6} rotate={173} scale={0.74} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
      </Move>
      {/* The front of the tray, over the card's lower half */}
      <path d="M32 63H104L100 80H36Z" fill={PAL.sky} />
      <path d="M88 63H104L100 80H86Z" fill={PAL.skyShade} />
      <path d="M33.4 63.6H102.6" stroke={PAL.ice} strokeWidth="2" />
      <Shine d="M38 69H58" width={2} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
