import type { JSX } from 'react';
import { Motion, PAL, Shade, Shine, Move } from '../kit';
import { Bust } from '../bust';

export default {
  // "snappen": to get it — Amina, pleased, with a lit light bulb above her head and short rays round
  // it: the idea comes, she understands.
  // On the intro card the light goes on (one fade): she gets it.
  'w.snappen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="amina" x={60} y={126} scale={0.78} expr="pleased" />
      <Move kind="show" once><g transform="translate(13 1) scale(0.78)">
        {/* The rays of the lit bulb */}
        <Motion x={60} y={28} dir={-90} spread={180} n={5} len={6} gap={19} color={PAL.yellowShade} width={3.4} />
        {/* The bulb: glass, then the screw base */}
        <Shade color={PAL.yellowShade} opacity={1} at={[74, 26, 8, 20]}>
          <path d="M60 12C68 12 74 18 74 26C74 31.6 70.6 34.4 68.8 37.6C68 39 67.6 40.4 67.6 42H52.4C52.4 40.4 52 39 51.2 37.6C49.4 34.4 46 31.6 46 26C46 18 52 12 60 12Z" fill={PAL.yellow} />
        </Shade>
        <rect x="52.4" y="42" width="15.2" height="7" rx="1.4" fill={PAL.mist} />
        <path d="M52.4 45.4H67.6" stroke={PAL.steel} strokeWidth="1.4" />
        <rect x="55.6" y="48.6" width="8.8" height="3.6" rx="1.4" fill={PAL.slate} />
        <path d="M56.6 41V34L60 30.6L63.4 34V41" fill="none" stroke={PAL.yellowShade} strokeWidth="1.8" />
        <Shine d="M50.6 24Q51.4 18.4 56.6 16.4" color={PAL.yellowShine} width={3} opacity={0.85} />
      </g></Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
