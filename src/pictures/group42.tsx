import { laatWerk, nachtWerk, vroegWerk } from './echt/vijftiende';
import type { JSX, ReactNode } from 'react';
import { Bust, Figure } from './bust';
import { PAL } from './kit';
import { Clock } from './kitMeer';

/**
 * Word pictures, group 42 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The sector lessons of 14 November 2026: Productie (u.factory: l.shifts).
 *
 * "Handing over your shift" (l.shifts): the three shifts are one family, a round piece of sky with
 * a clock in front of it, and differ in the colour of the sky, in what stands in it and in the
 * hands of the clock:
 *  - the early shift: a light-blue morning sky, half a sun with rays coming up over green ground,
 *    the clock at six (the hands make one upright line);
 *  - the late shift: an orange evening sky, a round sun without rays sinking behind dark purple
 *    ground, the clock at three (the hands make a corner);
 *  - the night shift: a navy night sky, a crescent moon and stars, no ground, the clock at eleven.
 *  - the team leader: Amina in front in a yellow hi-vis vest with a clipboard, her team (Bram and
 *    Jada, small) behind her. Unlike "de leidinggevende" (Henk alone, white helmet, radio), "de
 *    baas" (Henk in a tie above two workers, pointing) and "de collega" (two people side by side,
 *    the same size).
 * "de overdracht" and "aflossen" have no picture.
 */


/** A shift: the warehouse at that time of the day, Bram who walks to work, and the clock. */
function Dienst({ hour, children }: { hour: number; children: ReactNode }) {
  return (
    <g>
      {children}
      <Figure who="bram" x={32} y={107} s={0.5} step={0.8} />
      <Clock cx={99} cy={94} r={16.5} hour={hour} minute={0} />
    </g>
  );
}

export default {
  // "de vroege dienst": the early shift — the sun comes up behind the warehouse; the clock stands at six.
  'w.vroegedienst': () => <Dienst hour={6}>{vroegWerk()}</Dienst>,

  // "de late dienst": the late shift — evening, the lamps in the warehouse are on; the clock stands at ten.
  'w.latedienst': () => <Dienst hour={10}>{laatWerk()}</Dienst>,

  // "de nachtdienst": the night shift — a dark night with the moon and stars; the clock stands at two.
  'w.nachtdienst': () => <Dienst hour={2}>{nachtWerk()}</Dienst>,

  // "de teamleider": the team leader — Amina in front in a yellow hi-vis vest, a clipboard in her
  // hand; her team (Bram and Jada, small) stands behind her.
  'w.teamleider': () => (
    <g>
      <Bust who="bram" x={12} y={122} scale={0.5} expr="pleased" />
      <Bust who="jada" x={108} y={122} scale={0.5} expr="pleased" flip />
      {/* Hi-vis vest over her fleece, in the bust's own box; her own arm holds the board by its
          edge, between finger and thumb (pose "pinch"), from her shoulder (6 December 2026) */}
      <Bust who="amina" x={58} y={122} scale={0.84} expr="pleased"
        wear={<>
          <path d="M25 134L26.5 112Q29 101 40 97L53 134ZM95 134L93.5 112Q91 101 80 97L67 134Z" fill={PAL.yellow} />
          <path d="M84 100Q91 103 93.5 112L95 134H86Z" fill={PAL.yellowShade} />
          <path d="M27 121H49M71 121H93" stroke={PAL.silver} strokeWidth="6" />
          <path d="M27 123.4H49M71 123.4H93" stroke={PAL.silverShade} strokeWidth="1.4" />
        </>}
        reach={[{ side: 'r', pose: 'vel', x: 69, y: 128, rotate: -4, scale: 0.58, elbow: [92, 138], hold: <g transform="translate(-16 9)">
          <rect x="77" y="73" width="30" height="38" rx="3" fill={PAL.cardDark} />
          <rect x="80" y="77" width="24" height="31" rx="1.6" fill={PAL.white} />
          <rect x="85.5" y="70" width="13" height="7.5" rx="2.4" fill={PAL.steel} />
          <path d="M85 86H99M85 93H99M85 100H94" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
        </g> }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
