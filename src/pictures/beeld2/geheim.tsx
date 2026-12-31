import { Padlock } from '../gedeeld';
import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';

export default {
  // "geheim": secret — Amina with a finger on her lips (I say nothing), next to a closed file folder
  // with the padlock of "het wachtwoord" on it: what is in it stays between you and the client.
  // A memory picture ('hook').
  'w.geheim': () => (
    <g strokeLinejoin="round">
      {/* The folder: the back cover with its tab, a sheet sticking out, the front cover with the padlock */}
      <path d="M68 46Q68 43 71 43H84L88 48H108Q111 48 111 51V100Q111 103 108 103H71Q68 103 68 100Z" fill={PAL.blueShade} />
      <path d="M72 50H106V62H72Z" fill={PAL.white} transform="rotate(-3 89 56)" />
      <path d="M66 58Q66 55 69 55H107Q110 55 110 58L108 101Q108 104 105 104H71Q68 104 68 101Z" fill={PAL.navy} transform="translate(1.4 2.4)" />
      <Shade color={PAL.blueShade} opacity={1} at={[116, 80, 10, 40]}>
        <path d="M66 58Q66 55 69 55H107Q110 55 110 58L108 101Q108 104 105 104H71Q68 104 68 101Z" fill={PAL.blue} />
      </Shade>
      <Padlock x={88.5} y={92} w={26} />
      <Shine d="M71 62V72" width={2.6} opacity={0.5} />
      {/* Amina, a finger on her lips */}
      <Bust who="amina" x={38} y={124} scale={0.66} bold expr="neutral" reach={[{ side: 'r', pose: 'press', x: 45, y: 104, rotate: -6, scale: 0.44, elbow: [60, 128] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
