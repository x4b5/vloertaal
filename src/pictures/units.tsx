import type { JSX } from 'react';
import { Box, Halo, Motion, QuestionMark, Sparkle, Ground, PAL } from './kit';
import { Helm, Kop } from '../components/Kop';
import { BustBody, CAST_SIZE } from './bustBody';

/**
 * Pictures for the coloured unit banners on the learning path. Each sits on its unit colour,
 * so it starts with a light halo and keeps its own main colour away from the banner's.
 */

/** A bust with the calm head of the app (not ./bust.tsx: these pictures are on the first screen). */
const Bust = (p: Omit<Parameters<typeof BustBody>[0], 'kop'>) => (
  <BustBody {...p} kop={(look) => <g transform={look === 'l' ? 'translate(120 0) scale(-1 1)' : undefined}><Kop who={p.who} collar /></g>} />
);
CAST_SIZE.set(Bust, (p) => p.scale ?? 0.7);

const unitPictures: Record<string, () => JSX.Element> = {
  // First day: Bram waves hello.
  'u.firstday': () => (
    <g>
      <Halo />
      {/* His waving hand is his own arm, from the shoulder (the hanging bust, 6 December 2026) */}
      <Bust who="bram" x={50} y={113} scale={0.74} reach={[{ side: 'r', pose: 'open', x: 95, y: 64, rotate: 16, scale: 0.74, fore: 27 }]} />
      <Motion x={98} y={20} dir={-30} spread={70} len={8} gap={6} color={PAL.white} width={3.8} />
    </g>
  ),
  // Asking for help: Amina puts up her finger, as you do in a class or a team, and asks: her question
  // stands over her. Not an open hand: that waves (Xavier, 25 December 2026).
  'u.help': () => (
    <g>
      <Halo />
      <Bust who="amina" x={42} y={113} scale={0.7} reach={[{ side: 'r', pose: 'point', x: 87, y: 73, rotate: 3, scale: 0.66, elbow: [87, 104] }]} />
      {/* A speech bubble: the full one is in ./kitMeer.tsx, which loads later */}
      {[PAL.ice, '#e3f5ff'].map((c, i) => <path key={c} d="M62 3H100Q104 3 104 7V32Q104 36 100 36H74L62.5 45L65 36H62Q58 36 58 32V7Q58 3 62 3Z" fill={c} transform={i ? undefined : 'translate(0 2.4)'} />)}
      <QuestionMark x={81} y={19.6} size={24} color={PAL.sky} />
    </g>
  ),
  // Safety first: the yellow hard hat.
  'u.safety': () => (
    <g>
      <Halo />
      <Ground cy={94} rx={44} ry={5} />
      <g transform="translate(-41 5) scale(1.66)"><Helm /></g>
      <Sparkle x={98} y={24} r={9} color={PAL.white} />
      <Sparkle x={20} y={36} r={6} color={PAL.white} />
    </g>
  ),
  // Warehouse: boxes stacked on a pallet.
  'u.warehouse': () => (
    <g>
      <Halo />
      <Ground cy={104} rx={46} ry={5} />
      <rect x="14" y="88" width="80" height="8" rx="2" fill={PAL.wood} />
      <rect x="18" y="96" width="9" height="7" fill={PAL.cardDark} />
      <rect x="50" y="96" width="9" height="7" fill={PAL.cardDark} />
      <rect x="81" y="96" width="9" height="7" fill={PAL.cardDark} />
      <path d="M94 88L104 82V90L94 96Z" fill={PAL.cardDark} />
      <Box x={16} y={56} w={38} h={32} depth={10} />
      <Box x={54} y={56} w={38} h={32} depth={10} label />
      <Box x={34} y={22} w={40} h={34} depth={11} />
    </g>
  ),
  // Time and schedule: an alarm clock.
  'u.time': () => (
    <g>
      <Halo />
      <Ground cy={104} rx={34} ry={4.5} />
      {/* The feet, the bells, the case, the dial and the hands at seven o'clock */}
      <path d="M41 89L33 99M79 89L87 99" stroke={PAL.yellowShade} strokeWidth="4.4" strokeLinecap="round" />
      <path d="M22 45A14.5 14.5 0 0 1 42 27ZM78 27A14.5 14.5 0 0 1 98 45Z" fill={PAL.yellowShade} />
      <circle cx="60" cy="62" r="34" fill={PAL.yellow} />
      <circle cx="60" cy="62" r="29.5" fill={PAL.white} />
      <path d="M60 39V43M83 62H79M60 85V81M37 62H41" stroke={PAL.steelDark} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M60 62V41M60 62L52.4 75.4" stroke={PAL.ink} strokeWidth="4" strokeLinecap="round" />
      <circle cx="60" cy="62" r="2.6" fill={PAL.red} />
      <Motion x={60} y={62} dir={-145} spread={30} n={2} len={8} gap={52} color={PAL.white} width={3.6} />
      <Motion x={60} y={62} dir={-35} spread={30} n={2} len={8} gap={52} color={PAL.white} width={3.6} />
    </g>
  ),
  // Working together: two colleagues side by side, happy.
  'u.teamwork': () => (
    <g>
      <Halo />
      <Bust who="jada" x={84.2} y={114} scale={0.56} flip />
      <Bust who="amina" x={35.8} y={114} scale={0.56} />
      <Sparkle x={60} y={18} r={9} color={PAL.white} />
      <Sparkle x={16} y={30} r={5} color={PAL.white} />
      <Sparkle x={104} y={30} r={5} color={PAL.white} />
    </g>
  ),
};

export default unitPictures;
