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
      <g transform="translate(50 105) scale(0.9)">
        {/* It stands on its forelegs; the far one a step darker */}
        <path d={limb([-12, -36], [-7, -3], 9, 6.4)} fill={HORSE.shade} />
        {hoof(-7, 0)}
        {/* The rump goes up and both hind legs kick out backwards */}
        <g transform="rotate(-20 -21 -38)">
        <path d={limb([16, -40], [34, -26], 17, 8.4)} fill={HORSE.shade} />
        <path d={limb([34, -26], [56, -29], 7.8, 6)} fill={HORSE.shade} />
        {hoof(60, -29.6, -98)}
        {/* The tail, flung up behind */}
        <path d="M22 -54Q30 -72 46 -70Q56 -68 58 -60Q48 -63 42 -58Q36 -53 28 -47Z" fill={HORSE.mane} stroke={HORSE.rim} strokeWidth="2.4" paintOrder="stroke" />
        <path d={limb([17, -44], [37, -38], 20, 9.6)} fill={HORSE.coat} />
        <path d={limb([37, -38], [59, -44], 9, 6.6)} fill={HORSE.coat} />
        {hoof(63, -45, -106)}
        {/* The body: the barrel, the round rump, the chest */}
        <Shade color={HORSE.shade} opacity={0.8} at={[2, -24, 34, 8]}>
          <path d="M-20 -56H12Q28 -56 29 -44Q29 -32 18 -31H-16Q-27 -32 -27 -43Q-27 -56 -20 -56Z" fill={HORSE.coat} />
        </Shade>
        </g>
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
        <Motion x={62} y={-60} dir={-20} spread={80} n={3} len={7} gap={6} color={PAL.red} width={3.4} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
