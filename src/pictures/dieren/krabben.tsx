import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shade, Shine, limb } from '../kit';

/** The grey tabby cat of these pictures (./kat.tsx): fur, shade, light, stripes. */
const CAT = { fur: PAL.steel, shade: PAL.steelDark, light: PAL.paper, stripe: PAL.slate };

export default {
  // "krabben": to scratch (round 7, 5 December 2026) — the grey tabby cat of ./kat.tsx, its head and
  // shoulders in at the top right (ears flat, eyes narrow: cross), swipes one foreleg down onto a
  // forearm that comes in from the left in Amina's green fleece sleeve; its curved claws end on
  // three fresh red scratches across her arm. Before, the cat's leg alone, which read as a robot's
  // claw in a grey sleeve.
  'w.krabben': () => {
    const [skin, skinShade] = SKIN.amina;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* The forearm in its sleeve from the left, and the flat hand seen from the side */}
        <path d={limb([8, 90], [70, 88], 20, 12)} fill={skin} />
        <path d="M30 98.6L68 93.6" stroke={skinShade} strokeWidth="2.6" />
        <Hand pose="side" x={69} y={88} rotate={88} scale={0.76} skin={SKIN.amina} />
        <path d={limb([-4, 90.4], [24, 90], 24, 23)} fill={PAL.green} />
        <path d={limb([19, 90], [26, 90], 23.4, 23)} fill={PAL.greenShade} />
        {/* Three fresh scratches across the forearm */}
        <path d="M34 81L29 97M43 80.4L38 96.6M52 80L47 95.6" stroke={PAL.red} strokeWidth="3" />
        {/* The cat's back and shoulders, in from the top right */}
        <Shade color={CAT.shade} opacity={0.7} at={[124, 54, 12, 40]}>
          <path d="M90 40Q102 26 122 26V80Q108 76 100 66Q90 56 90 40Z" fill={CAT.fur} />
        </Shade>
        <path d="M110 30L106 42M118 32L114 46" stroke={CAT.stripe} strokeWidth="2.4" />
        {/* The foreleg swiping down to the arm, its tabby bands */}
        <path d={limb([98, 58], [55, 72], 15, 11)} fill={CAT.fur} />
        <path d="M84 56L86 66M72 60L74 69" stroke={CAT.stripe} strokeWidth="2.4" />
        {/* The paw, the claws out and curved down onto the scratches */}
        <path d="M41 72Q36 74 34.6 80M48.6 74Q44 76 43.6 79.6M56.4 74Q52.6 76 52.6 79.2" fill="none" stroke={PAL.white} strokeWidth="2.4" />
        <ellipse cx="50" cy="70" rx="13" ry="8" fill={CAT.fur} transform="rotate(-8 50 70)" />
        <path d="M38.6 70Q40 64 46 63M47.6 68Q49 62.4 55 62" fill="none" stroke={CAT.shade} strokeWidth="1.4" />
        {/* The head: ears laid back, narrow eyes, the light muzzle, whiskers */}
        <g transform="translate(84 84)">
          <path d="M-17 -48L-25 -62L-7 -60Z" fill={CAT.fur} />
          <path d="M17 -50L27 -61L9 -61Z" fill={CAT.shade} />
          <path d="M-15.4 -51L-20 -59L-10 -58Z" fill={PAL.redLight} />
          <Shade color={CAT.shade} opacity={0.6} at={[20, -50, 7, 14]}>
            <path d="M-17 -49Q-17 -63 0 -63Q17 -63 17 -49Q17 -38 0 -36.6Q-17 -38 -17 -49Z" fill={CAT.fur} />
          </Shade>
          <path d="M-4.4 -62L-3.6 -56.4M0 -63V-56M4.4 -62L3.6 -56.4" stroke={CAT.stripe} strokeWidth="1.8" />
          <path d="M-7 -44.6Q0 -38 7 -44.6Q6 -38.6 0 -38.2Q-6 -38.6 -7 -44.6Z" fill={CAT.light} />
          <path d="M-10 -52.6L-3 -50.4L-9.4 -48.4ZM10 -52.6L3 -50.4L9.4 -48.4Z" fill={PAL.lime} />
          <path d="M-6.6 -51.6V-49.2M6.6 -51.6V-49.2" stroke={PAL.ink} strokeWidth="1.6" />
          <path d="M-2.2 -45.4H2.2L0 -43Z" fill={PAL.blush} />
          <path d="M-3 -40.4Q0 -42.6 3 -40.4" fill="none" stroke={PAL.ink} strokeWidth="1.2" />
          <path d="M-9 -43.6L-22 -46M-9 -41.4L-21.6 -40M9 -43.6L22 -46M9 -41.4L21.6 -40" stroke={PAL.steelDark} strokeWidth="1.2" />
          <Shine d="M-12 -57Q-9 -61 -4 -62" color={PAL.paper} width={2} opacity={0.7} />
        </g>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
