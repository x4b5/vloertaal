import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

/** The links of a chain along a quadratic curve, as small gold beads. */
const chain = (a: [number, number], c: [number, number], b: [number, number], n: number) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0];
    const y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1];
    return <circle key={i} cx={Math.round(x * 10) / 10} cy={Math.round(y * 10) / 10} r="1.9" fill={i % 2 ? PAL.yellowShade : PAL.yellow} />;
  });

export default {
  // "het sieraad": a piece of jewellery — on a small purple velvet cushion: a gold ring with a clear
  // stone standing in front, and a thin gold necklace with a red drop pendant lying round it.
  'w.sieraad': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The cushion */}
      <path d="M12 76Q10 66 22 64H98Q110 66 108 76L106 96Q104 104 94 104H26Q16 104 14 96Z" fill={PAL.purpleShade} transform="translate(0 2)" />
      <Shade color={PAL.purpleShade} opacity={1} at={[112, 92, 22, 22]}>
        <path d="M12 76Q10 66 22 64H98Q110 66 108 76L106 96Q104 104 94 104H26Q16 104 14 96Z" fill={PAL.purple} />
      </Shade>
      <path d="M22 70Q60 66 98 70" fill="none" stroke={PAL.purpleLight} strokeWidth="2.4" opacity=".8" />
      {/* The necklace, lying round on the cushion, with its pendant */}
      {chain([16, 72], [30, 98], [62, 96], 16)}
      {chain([62, 96], [94, 98], [104, 72], 16)}
      {chain([16, 72], [60, 60], [104, 72], 22)}
      <path d="M62 96V99" stroke={PAL.yellowShade} strokeWidth="1.6" />
      <path d="M62 99Q68 106 62 110Q56 106 62 99Z" fill={PAL.red} />
      <path d="M62 101Q65 105 62 108Z" fill={PAL.redShade} />
      {/* The ring: the band standing up, the setting and the stone on top */}
      <path d="M60 32A22 22 0 1 1 59.9 32ZM60 39A15 15 0 1 0 60.1 39Z" fill={PAL.yellowShade} fillRule="evenodd" transform="translate(2 0)" />
      <path d="M60 32A22 22 0 1 1 59.9 32ZM60 39A15 15 0 1 0 60.1 39Z" fill={PAL.yellow} fillRule="evenodd" />
      <path d="M76 44A22 22 0 0 1 76 64L72 62A15 15 0 0 0 72 46Z" fill={PAL.yellowShade} />
      <Shine d="M42 46Q44 40 50 37" color={PAL.yellowShine} width={2.8} opacity={0.9} />
      <path d="M52 34L56 26H64L68 34Z" fill={PAL.yellowShade} />
      <path d="M50 22L54 14H66L70 22L60 32Z" fill={PAL.ice} />
      <path d="M60 32L66 14H70L70 22Z" fill={PAL.sky} />
      <path d="M50 22H70" stroke={PAL.white} strokeWidth="1.4" />
      <path d="M55 17L58 15" stroke={PAL.white} strokeWidth="1.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
