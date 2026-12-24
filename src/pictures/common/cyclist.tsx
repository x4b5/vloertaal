import { Bust } from '../bust';
import { Ground, PAL, limb } from '../kit';

/** "fietsen": Jada on a bike, seen from the side. */
export const dorpFietser = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <Ground cx={60} cy={108} rx={50} ry={3.6} />
    {[28, 92].map((x) => <g key={x}><circle cx={x} cy="86" r="19" fill="none" stroke={PAL.tyre} strokeWidth="5" /><circle cx={x} cy="86" r="3" fill={PAL.steel} /><path d={`M${x - 16} 86H${x + 16}M${x} 70V102`} stroke={PAL.line} strokeWidth="1.4" /></g>)}
    <path d="M28 86H56L46 62ZM56 86L82 58L92 86M46 62L82 60" fill="none" stroke={PAL.red} strokeWidth="5" />
    <path d="M40 60H53" stroke={PAL.slateDark} strokeWidth="6" /><path d="M82 60L80 48H90" fill="none" stroke={PAL.steelDark} strokeWidth="4.4" />
    <path d={limb([48, 56], [66, 72], 13, 10)} fill={PAL.blue} /><path d={limb([66, 72], [58, 92], 10, 8)} fill={PAL.blueShade} /><path d="M54 90H68V97H54Z" fill={PAL.slate} />
    <Bust who="jada" x={52} y={62} scale={0.44} expr="pleased" bold />
    <path d={limb([56, 48], [84, 48], 8, 6)} fill={PAL.yellow} /><circle cx="86" cy="48" r="4.6" fill="#8a5a3c" />
    <path d="M4 60H16M2 72H10" stroke={PAL.line} strokeWidth="3.4" />
  </g>
);
