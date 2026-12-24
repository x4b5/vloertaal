import { useId, type ReactNode } from 'react';
import type { CharacterId } from '../components/Characters';
import { Kop, type Gevoel } from './leven/kop';
import { Bust } from './bust';
import { Ground, PAL, SKIN, Shine } from './kit';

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
export function SideBed({ head, blanket = BLUE, child = false, children }: {
  head: ReactNode; blanket?: [string, string, string];
  /** A shorter body: the feet end halfway the bed. */
  child?: boolean;
  /** Something lying on the blanket. */
  children?: ReactNode;
}) {
  const top = child
    ? 'Q50 60.6 58 60C68 59.6 74 64 82 64.4Q86 62.4 90 65C94 70 100 74 110 75'
    : 'Q50 58 59 57C71 55.8 82 61.4 93 62.4Q99 58.6 104.4 61.4Q110 64 110 72';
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
      {/* The blanket: it hangs over the edge of the mattress */}
      <path d={`M47 93V69${top}V93Z`} fill={blanket[1]} />
      <path d={child ? 'M90 65C94 70 100 74 110 75V93H92Q94 78 90 65Z' : 'M93 62.4Q99 58.6 104.4 61.4Q110 64 110 72V93H95Q97.4 76 93 62.4Z'} fill={blanket[2]} opacity=".4" />
      <path d={child ? 'M47 93V69Q50 60.6 58 60Q55.6 68 57 93Z' : 'M47 93V69Q50 58 59 57Q55.6 66 57 93Z'} fill={blanket[0]} />
      <path d="M54.4 64Q52.4 74 53.4 93H57Q55.6 68 58 60Z" fill={PAL.paperShade} opacity=".8" />
      <path className="pic-fine" d="M66 70Q76 74 84 72.6M70 82Q82 85 90 82" fill="none" stroke={blanket[2]} strokeWidth="1.6" opacity=".55" />
      <Shine d={child ? 'M63 63Q69 63.4 74 65.4' : 'M65 60.4Q74 61 82 63.8'} width={2.2} opacity={0.6} />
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
  const l = x + 5;
  const r = x + w - 5;
  const m = x + w / 2;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${l} 88Q${m} 79 ${r} 88V106Q${r} 109 ${r - 3} 109H${l + 3}Q${l} 109 ${l} 106Z`} fill={PAL.blueLight} />
      <path d={`M${r - 16} 85Q${r - 7} 86 ${r} 88V106Q${r} 109 ${r - 3} 109H${r - 14}Q${r - 11} 98 ${r - 16} 85Z`} fill={PAL.blue} opacity=".4" />
      {/* The folds between the legs under it */}
      <path d={`M${m} 97Q${m + 1.6} 102 ${m} 108M${m - 24} 98Q${m - 27} 103 ${m - 26} 108M${m + 18} 98Q${m + 21} 103 ${m + 20} 108`} fill="none" stroke={PAL.blue} strokeWidth="1.8" opacity=".5" />
      <path d={`M${l} 87Q${m} 78 ${r} 87V93Q${m} 84 ${l} 93Z`} fill={PAL.white} />
      <path d={`M${l} 91.4Q${m} 82.4 ${r} 91.4V93.4Q${m} 84.4 ${l} 93.4Z`} fill={PAL.paperShade} />
    </g>
  );
}
