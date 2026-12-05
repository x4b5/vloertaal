import type { JSX } from 'react';
import { Ground, Motion, PAL, Shade, limb } from '../kit';

/** A chestnut horse: coat, shade, and the dark mane and tail (with a lighter rim for the dark card). */
const HORSE = { coat: PAL.cardDark, shade: PAL.woodShade, mane: PAL.brown, rim: PAL.woodShade, hoof: PAL.slate };

/** A hoof at the end of a leg: a dark block, its sole along the line from `a` to `b` (the toe at b). */
const hoof = (x: number, y: number, rot = 0) => (
  <rect x={x - 4.6} y={y - 5} width="9.2" height="5" rx="1" fill={HORSE.hoof} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} />
);

export default {
  // "trappen": to kick (an animal kicks) — a chestnut horse from the side, its head down, kicks out
  // backwards with one hind leg; short lines burst from the hoof. Do not stand behind a horse.
  'w.trappen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={48} cy={104} rx={34} ry={4} />
      <g transform="translate(52 104) scale(0.86)">
        {/* The far legs, a step darker: a foreleg and the standing hind leg */}
        <path d={limb([-14, -34], [-12, -3], 9, 6.4)} fill={HORSE.shade} />
        {hoof(-12, 0)}
        <path d={limb([12, -40], [20, -18], 15, 7.6)} fill={HORSE.shade} />
        <path d={limb([20, -18], [16, -3], 7, 6.2)} fill={HORSE.shade} />
        {hoof(16, 0)}
        {/* The tail, flung up behind */}
        <path d="M26 -52Q38 -58 42 -48Q43 -38 38 -30Q36 -40 28 -42Z" fill={HORSE.mane} stroke={HORSE.rim} strokeWidth="2.4" paintOrder="stroke" />
        {/* The kicking hind leg: the thigh, the cannon back and up, the hoof's sole out */}
        <path d={limb([16, -44], [34, -34], 17, 9)} fill={HORSE.coat} />
        <path d={limb([34, -34], [48, -50], 8.4, 6.4)} fill={HORSE.coat} />
        {hoof(51.4, -53.4, -138)}
        {/* The body: the barrel, the round rump, the chest */}
        <Shade color={HORSE.shade} opacity={0.8} at={[2, -24, 34, 8]}>
          <path d="M-20 -56H12Q28 -56 29 -44Q29 -32 18 -31H-16Q-27 -32 -27 -43Q-27 -56 -20 -56Z" fill={HORSE.coat} />
        </Shade>
        {/* The near foreleg */}
        <path d={limb([-21, -36], [-21, -3], 10, 6.8)} fill={HORSE.coat} />
        {hoof(-21, 0)}
        {/* The neck down to the lowered head, the mane along it */}
        <path d="M-12 -56L-32 -64Q-38 -64 -40 -58L-42 -50L-26 -34Z" fill={HORSE.coat} />
        <path d="M-12 -56.6L-32 -64.6Q-38 -65 -40 -59L-36 -59Q-34 -61 -30 -60L-14 -51Z" fill={HORSE.mane} stroke={HORSE.rim} strokeWidth="2.2" paintOrder="stroke" />
        <path d="M-36 -60Q-42 -62 -44 -56L-50 -40Q-52 -34 -46.4 -33.4L-41.6 -34Q-38.6 -36 -37 -42L-32 -52Z" fill={HORSE.coat} />
        <path d="M-39 -62L-38 -70L-33.6 -61Z" fill={HORSE.coat} />
        <circle cx="-39.4" cy="-52" r="1.8" fill={PAL.ink} />
        <path d="M-49 -37L-46.6 -37.4" stroke={PAL.ink} strokeWidth="1.6" />
        {/* The kick: lines bursting from the hoof */}
        <Motion x={54} y={-58} dir={-40} spread={80} n={3} len={7} gap={6} color={PAL.red} width={3.4} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
