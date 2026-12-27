import { likeje } from '../echt/negenentwintigste';
import type { JSX } from 'react';
import type { CharacterId } from '../../components/Characters';
import { PAL } from '../kit';
import { Bust } from '../bust';

const SCREEN = '#e3f5ff';

/** A round profile photo of a cast member, as in "de groepsapp". */
function Avatar({ cx, cy, r, who, bg, id }: { cx: number; cy: number; r: number; who: CharacterId; bg: string; id: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy + 1.6} r={r} fill={PAL.steel} />
      <circle cx={cx} cy={cy} r={r} fill={bg} />
      <clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <Bust who={who} x={cx} y={cy + r * 1.5} scale={r * 0.021} expr="pleased" />
      </g>
    </g>
  );
}

export default {
  // "de sociale media": social media — a phone with a feed (a post: a photo with likes) in the middle,
  // and round it the people who see it and react, each joined to the phone by a line: a network.
  'w.socialemedia': () => (
    <g>
      <path d="M24 26L60 60M96 24L60 60M20 92L60 60M100 92L60 60" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
      <rect x={38.5} y={23} width={44} height={74} rx="7" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
      <rect x={36} y={20} width={44} height={74} rx="7" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
      <rect x={40} y={26} width={36} height={62} rx="3.5" fill={SCREEN} />
      {/* The post: who posted it, the photo, the likes */}
      <circle cx={46} cy={33} r={3.6} fill={PAL.orange} />
      <path d="M52 33H66" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
      <rect x={42} y={40} width={32} height={26} rx="2" fill={PAL.ice} />
      <circle cx={66} cy={46} r={3.6} fill={PAL.yellow} />
      <path d="M42 60Q52 50 60 58Q66 54 74 57V64Q74 66 72 66H44Q42 66 42 64Z" fill={PAL.green} />
      <g transform="translate(47 74) scale(0.44)">{likeje()}</g>
      <path d="M55 74H68M44 82H62" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
      <Avatar cx={20} cy={24} r={11} who="jada" bg={PAL.yellowLight} id="sm-a1" />
      <Avatar cx={100} cy={22} r={11} who="henk" bg={PAL.blueLight} id="sm-a2" />
      <Avatar cx={18} cy={92} r={11} who="amina" bg={PAL.purpleLight} id="sm-a3" />
      <Avatar cx={102} cy={92} r={11} who="bram" bg={PAL.orangeLight} id="sm-a4" />
      <g transform="translate(30 12) scale(0.49)">{likeje()}</g>
      <g transform="translate(112 78) scale(0.49)">{likeje()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
