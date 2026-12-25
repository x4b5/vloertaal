import type { JSX } from 'react';
import { Box, Bubble, Clock, Halo, HardHat, Motion, QuestionMark, Sparkle, Ground, Hand, PAL, SKIN } from './kit';
import { Kop } from '../components/Kop';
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
  // Asking for help: a raised hand and a question bubble.
  'u.help': () => (
    <g>
      <Halo />
      <Bubble x={58} y={12} w={48} h={40} tail="left">
        <QuestionMark x={82} y={32} size={28} color={PAL.sky} />
      </Bubble>
      <Hand pose="open" x={42} y={84} rotate={-8} scale={1.05} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),
  // Safety first: the yellow hard hat.
  'u.safety': () => (
    <g>
      <Halo />
      <Ground cy={94} rx={44} ry={5} />
      <HardHat x={60} y={72} s={0.95} />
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
      <Clock cx={60} cy={62} r={34} hour={7} minute={0} bells rim={PAL.yellow} rimShade={PAL.yellowShade} />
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
