import { useId, type ReactNode } from 'react';
import type { CharacterId } from '../components/Characters';
import { Kop, type Gevoel } from './leven/kop';
import { Bust } from './bust';
import { toward } from './licht';
import { Ground, PAL, r1, SKIN, Shine } from './kit';

/** What someone wears in bed: [colour, shade]. Never their work clothes (24 December 2026). */
export const PYJAMA: [string, string] = [PAL.mist, PAL.line];

/** The blanket: the turned-over sheet, the colour, its shade. */
const BLUE: [string, string, string] = [PAL.white, PAL.blueLight, PAL.blue];

/**
 * A bed from the side with someone lying in it (24 December 2026, the owner: "bij een bed, als hij in
 * slapen is, dat ziet er ook een beetje vreemd uit"). The head board on the left, a mattress on a frame
 * with legs, a pillow, and on it the `head`, turned on its side and given about (0, 0) in card units with
 * its top up. The blanket goes from the chin over a low shoulder, along the body to the feet: no upright
 * shoulder and no clothes above it. The space above y 48 is free for the moon, a clock or a window.
 */
export function SideBed({ head, blanket = BLUE, child = false, adem = 0, children }: {
  head: ReactNode; blanket?: [string, string, string];
  /** A shorter body: the feet end halfway the bed. */
  child?: boolean;
  /** Breathing in: 0 to 1. */
  adem?: number;
  /** Something lying on the blanket. */
  children?: ReactNode;
}) {
  const top = child
    ? 'Q50 60.6 58 60C68 59.6 74 64 82 64.4Q86 62.4 90 65C94 70 100 74 110 75'
    : 'Q50 58 59 57C71 55.8 82 61.4 93 62.4Q99 58.6 104.4 61.4Q110 64 110 72';
  const id = `sb-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const dek = `M47 95V69${top}V95.6C106 97.6 102 94.4 97 96C91 97.8 87 94 81 95.8C75 97.6 71 94.2 65 95.8C59 97.4 53 94.6 47 95Z`;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cy={107} rx={54} ry={3.5} />
      {/* The boards, which are the legs as well, and the frame */}
      <rect x="108" y="66" width="7" height="41" rx="1.6" fill={PAL.woodShade} />
      <rect x="8" y="91" width="104" height="9" rx="1.4" fill={PAL.wood} />
      <rect x="8" y="97" width="104" height="3" fill={PAL.woodShade} />
      <rect x="5" y="48" width="7" height="59" rx="1.6" fill={PAL.wood} />
      <path d="M9.6 48H10.4Q12 48 12 49.6V105.4Q12 107 10.4 107H9.6Z" fill={PAL.woodShade} />
      {/* The mattress, and the pillow that gives way under the head */}
      <rect x="12" y="79" width="97" height="13" rx="2.4" fill={PAL.paperShade} />
      <path d="M14.4 79H106.6Q109 79 109 81.4V84H12V81.4Q12 79 14.4 79Z" fill={PAL.paper} />
      <path d="M13 78Q11.6 68 17 65.6Q32 69.6 47 66Q53 68 51.6 78Q50.6 81.6 46 81.4H18Q13.8 81.4 13 78Z" fill={PAL.paperShade} />
      <path d="M13 75Q12 67.6 17 65.6Q32 69.6 47 66Q52.4 67.8 51.8 75Q50 77.8 46 77.6H18Q14.4 77.6 13 75Z" fill={PAL.white} />
      <g transform="translate(31 60.6) rotate(-80)">{head}</g>
      {/* The blanket: soft over the body, over the edge of the mattress, and hanging down in folds */}
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={toward(blanket[1], [255, 255, 255], 0.22)} /><stop offset=".45" stopColor={blanket[1]} /><stop offset="1" stopColor={toward(blanket[2], blanket[1] === blanket[2] ? [0, 0, 0] : [30, 40, 60], 0.12)} /></linearGradient>
        <clipPath id={`${id}c`}><path d={dek} /></clipPath>
      </defs>
      <g transform={adem ? `translate(0 ${r1(-3.6 * adem)}) scale(1 ${(1 + 0.038 * adem).toFixed(3)})` : undefined}>
      <path d={dek} fill={`url(#${id})`} />
      <g clipPath={`url(#${id}c)`}>
        <path d={child ? 'M90 65C94 70 100 74 110 75V99H92Q95 78 90 65Z' : 'M95 62C99 58.6 107 60 110 72V99H97Q99.4 76 95 62Z'} fill={blanket[2]} opacity=".45" />
        {/* Where it turns over the edge, and the folds below it */}
        <path d="M56 80.4C66 78.6 78 80.6 90 79.4C98 78.8 105 80 111 79V83C104 84.4 98 83 90 84C78 85 66 83.4 56 85Z" fill={blanket[2]} opacity=".3" />
        <path d="M64 82.6C66 87 65.6 92 63.6 97H69C69.6 92 68.6 87 64 82.6ZM80.6 82C81.6 87 80.6 92 79.6 97H85.4C86.4 91 85 86 80.6 82ZM98 82.4C99.6 87 98.6 92 98 97H103C103.4 91 102 86 98 82.4Z" fill={blanket[2]} opacity=".6" />
        <path d="M74 82.8C75 87.4 74.4 92 73 96.6M92.4 82.6C93.2 87 92.8 91.6 91.8 96.6" fill="none" stroke={toward(blanket[1], [255, 255, 255], 0.4)} strokeWidth="1.4" opacity=".4" />
        {/* The creases over the shoulder, the hip and the knees */}
        <path className="pic-fine" d="M60.6 66C65.4 69.4 71.6 71.2 77 70.4M62.4 73.6C67 75.8 72.6 76.4 77.6 75M80 66.4C82.4 69.8 86 72 90.4 72.4M84.6 75.6C88.6 76.8 92.6 76.6 96 75M70 62.4C72.6 64.6 75.4 65.8 78.4 66" fill="none" stroke={blanket[2]} strokeWidth="1" opacity=".75" />
      </g>
      <path d={child ? 'M46.6 94.4C46 86 46.4 77 47 69Q50 60.6 58 60Q55.6 68 57 94.6C53.6 95.8 50 93.6 46.6 94.4Z' : 'M46.6 94.4C46 86 46.4 77 47 69Q50 58 59 57Q55.6 66 57 94.6C53.6 95.8 50 93.6 46.6 94.4Z'} fill={blanket[0]} />
      <path d="M54.4 64Q52.4 74 53.4 94.6L57 94.6Q55.6 68 58 60ZM49.4 71C49 78 49.6 86 49 93.8L50.6 94C51 86 50.4 78 49.4 71Z" fill={PAL.paperShade} opacity=".8" />
      <Shine d={child ? 'M63 63Q69 63.4 74 65.4' : 'M65 60.4Q74 61 82 63.8'} width={2.2} opacity={0.4} />
      </g>
      {children}
    </g>
  );
}

/** A cast member's head for `SideBed`: without the helmet or the glasses; `over` lies on it (a sleep mask), in the character box. */
export function LyingHead({ who, emotion, over }: { who: CharacterId; emotion: Gevoel; over?: ReactNode }) {
  const id = `lh-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g transform="scale(0.58) translate(-60 -58)">
      {/* The end of the scarf and the neck stay under the blanket */}
      <clipPath id={id}><path d="M20 10H100V84L72 92H20Z" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <Kop who={who} bare emotion={emotion} gaze={[0, 0]} />
        {over}
      </g>
    </g>
  );
}

/** The open collar and the buttons of pyjamas, in the bust's box. */
const collar = (who: CharacterId) => (
  <>
    <path d="M50 92H71L61 108Z" fill={SKIN[who][0]} />
    <path d="M50 91L61 108L54 113L44.6 95ZM71 91L61 108L68 113L77 95Z" fill={PAL.white} />
    <path d="M61 108V134" stroke={PYJAMA[1]} strokeWidth="1.8" />
    <circle cx="64.6" cy="117" r="1.8" fill={PYJAMA[1]} />
    <circle cx="64.6" cy="127" r="1.8" fill={PYJAMA[1]} />
  </>
);

/** A cast member sitting up in bed, as a `Bust` in pyjamas: no helmet, no glasses, no work clothes. */
export function BedBust(props: Omit<Parameters<typeof Bust>[0], 'bare' | 'trui' | 'wear'>) {
  return <Bust {...props} bare trui={PYJAMA} wear={collar(props.who)} />;
}

/** The head end of a bed seen from the foot end, `w` wide from x: the board between two posts and the pillow. */
export function BedHead({ x, w }: { x: number; w: number }) {
  const r = x + w;
  const m = x + w / 2;
  return (
    <g strokeLinejoin="round">
      <Ground cx={m} cy={111} rx={w / 2 + 2} ry={3.6} />
      <path d={`M${x + 4} 96V46Q${m} 30 ${r - 4} 46V96Z`} fill={PAL.wood} />
      <path d={`M${r - 22} 40Q${r - 12} 42.4 ${r - 4} 46V96H${r - 22}Z`} fill={PAL.woodShade} opacity=".45" />
      <rect x={x} y="40" width="8" height="71" rx="1.8" fill={PAL.woodShade} />
      <rect x={r - 8} y="40" width="8" height="71" rx="1.8" fill={PAL.woodShade} />
      {/* The pillow, upright behind the back */}
      <path d={`M${x + 13} 58Q${m} 53 ${r - 13} 58Q${r - 9} 72 ${r - 12} 86H${x + 12}Q${x + 9} 72 ${x + 13} 58Z`} fill={PAL.paperShade} />
      <path d={`M${x + 13} 58Q${m} 53 ${r - 13} 58Q${r - 11} 70 ${r - 15} 82H${x + 12}Q${x + 9} 72 ${x + 13} 58Z`} fill={PAL.white} />
    </g>
  );
}

/** The blanket of `BedHead` over the lap and the knees, which come towards us, with the sheet turned over it. */
export function Lap({ x, w }: { x: number; w: number }) {
  const id = `lp-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  // Drawn 80 wide, from 0 to 80
  return (
    <g strokeLinejoin="round" strokeLinecap="round" transform={`translate(${x + 5} 0) scale(${(w - 10) / 80} 1)`}>
      <defs><linearGradient id={id} x1="0" y1="0" x2=".2" y2="1"><stop stopColor="#a9d0ef" /><stop offset=".5" stopColor={PAL.blueLight} /><stop offset="1" stopColor={PAL.blue} /></linearGradient></defs>
      <path d="M-1 88C10 82.6 24 80.6 40 80.6S70 82.6 81 88C82.6 94 81.4 101 82 107.6C77 110.4 72 107.4 66.6 109C60 110.8 54 107.6 47.6 109.2C41 110.8 35 107.8 28.6 109.2C22 110.6 16.6 107.6 10.6 109C6 110 2 108.4 -2 108C-1.4 101 -2.6 94 -1 88Z" fill={`url(#${id})`} />
      {/* The two knees, lit from the left, and the hollow between them */}
      <path d="M11 95C15 88.4 27 87.6 32.6 93C35.6 97 34.6 103.6 34 108.4C28 109.6 24 110 19 108.4C13 107.6 8.6 101 11 95ZM45.6 95C50 88.4 61 87.6 66.4 93C69.4 97 69 103.6 68.6 108.6C62 110.6 56 108 50 108.6C45.6 107 43.6 100.4 45.6 95Z" fill="#cfe6f7" opacity=".17" />
      <path d="M39.6 92C36.4 97 36.6 103.4 37.6 108.8L43.4 109.8C44.6 104 44 97.4 39.6 92ZM70 91.4C74 96.6 73.4 103 72 107.8L82 107.6C81.4 101 82.6 94 81 88Z" fill={PAL.blue} opacity=".55" />
      <path className="pic-fine" d="M7 92C5 97 5 102.4 6.6 107.6M23 97.4C22 101 22.4 104.6 23.6 108.4M57.6 97.4C56.6 101 57 104.4 58 107.8M33 95.6C31 98 28.6 99.4 25.8 99.8M46.4 96C49 98.4 51.6 99.4 54.6 99.6" fill="none" stroke={PAL.blueShade} strokeWidth="1" opacity=".55" />
      <path d="M-1.4 87.6C10 81.6 24 79.4 40 79.4S70 81.6 81.4 87.6C82 89.8 82 91.8 81.6 94C72 88.4 56 86 40.6 86C24 86 9 88.4 -1.6 94C-2 91.8 -2 89.8 -1.4 87.6Z" fill={PAL.white} />
      <path d="M-1.6 91.8C9 86.4 24 84 40.6 84C56 84 72 86.4 81.8 91.8L81.6 94C72 88.4 56 86 40.6 86C24 86 9 88.4 -1.6 94ZM18 83C19.4 84.4 20.4 85.6 21 87.4L22.8 87C22 85 20.4 83.6 18 83ZM59 81.4C58 83 57.6 84.6 57.8 86.8L59.6 87.2C59 85 59.2 83 59 81.4Z" fill={PAL.paperShade} />
    </g>
  );
}
