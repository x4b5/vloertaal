import { Kop } from './leven/kop';
import type { JSX, ReactNode } from 'react';
import { Box, Bubble, Clock, ExclaimMark, Ground, PAL, QuestionMark, Shade, Shine, Tick, r1 } from './kit';
import { Bust, Figure } from './bust';

/**
 * Memory pictures (Word.picture 'hook'), batch C of 12 December 2026: words that were abstract
 * (picture: false) but have one plain scene from working life to hang the word on (the owner: "maak
 * zelf de afweging"). See docs/tekenstijl.md "Geheugenplaatjes" and group34.tsx.
 */

/** The brick wall of "de ladder" (group14.tsx), on the right of the card. */
function Wall() {
  return (
    <g>
      <rect x="92" y="8" width="18" height="98" rx="2" fill={PAL.clay} />
      <rect x="104" y="8" width="6" height="98" fill={PAL.clayShade} />
      <path d="M92 26H110M92 46H110M92 66H110M92 86H110M100 8V26M100 46V66M104 26V46M104 66V86" stroke={PAL.clayShade} strokeWidth="1.6" />
    </g>
  );
}

/**
 * The orange ladder of "de ladder" (group14.tsx), a little shorter: the near rail from its foot
 * (x, y) up 76 and 30 to the right, the far rail 22 to the right of it, six rungs, black rubber feet.
 */
function Ladder({ x, y }: { x: number; y: number }) {
  const dx = 30;
  const dy = 76;
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => {
        const t = (i + 0.7) / 5.4;
        const ax = x + dx * t;
        const ay = y - dy * t;
        return <path key={i} d={`M${r1(ax)} ${r1(ay)}H${r1(ax + 22)}`} stroke={PAL.steel} strokeWidth="5" strokeLinecap="round" />;
      })}
      <path d={`M${x} ${y}L${x + dx} ${y - dy}`} stroke={PAL.orange} strokeWidth="7" strokeLinecap="round" />
      <path d={`M${x + 22} ${y}L${x + 22 + dx} ${y - dy}`} stroke={PAL.orangeShade} strokeWidth="7" strokeLinecap="round" />
      <rect x={x - 6} y={y - 3} width="12" height="7" rx="2" fill={PAL.ink} />
      <rect x={x + 16} y={y - 3} width="12" height="7" rx="2" fill={PAL.ink} />
    </g>
  );
}

const SCREEN = '#e3f5ff';

/** A smartphone seen from the front, as in group11; the screen is x+4..x+w-4, y+7..y+h-7. */
function Phone({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x + 2.5} y={y + 3} width={w} height={h} rx="8" fill={PAL.slateDark} />
      <rect x={x} y={y} width={w} height={h} rx="8" fill={PAL.slate} />
      <rect x={x + 4} y={y + 7} width={w - 8} height={h - 14} rx="4" fill={SCREEN} />
      <rect x={x + w / 2 - 5} y={y + 2.4} width="10" height="2.4" rx="1.2" fill={PAL.slateDark} />
      {children}
    </g>
  );
}

/** A round call button with a white handset (green: answer; red, turned down: hang up). */
function CallButton({ cx, cy, r, color, down = false }: { cx: number; cy: number; r: number; color: string; down?: boolean }) {
  const s = r / 11;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={color} />
      <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(${down ? 135 : -45})`}>
        <path d="M-6 -3Q0 3 6 -3" fill="none" stroke={PAL.white} strokeWidth="3" strokeLinecap="round" />
        <rect x="-9" y="-6" width="5.4" height="6" rx="2" fill={PAL.white} transform="rotate(30 -6 -3)" />
        <rect x="3.6" y="-6" width="5.4" height="6" rx="2" fill={PAL.white} transform="rotate(-30 6 -3)" />
      </g>
    </g>
  );
}

/** A small house (as in group34), its base centred on (x, y): `s` = 1 is 42 wide. */
function House({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shade color={PAL.paperShade} opacity={1} at={[30, -18, 14, 30]}>
        <rect x="-21" y="-32" width="42" height="32" rx="2" fill={PAL.paper} />
      </Shade>
      <path d="M-27 -29L0 -54L27 -29Z" fill={PAL.clay} stroke={PAL.clay} strokeWidth="4" strokeLinejoin="round" />
      <path d="M0 -54L27 -29H0Z" fill={PAL.clayShade} stroke={PAL.clayShade} strokeWidth="4" strokeLinejoin="round" />
      <rect x="-6" y="-19" width="12" height="19" rx="2" fill={PAL.wood} />
      <rect x="-17" y="-24" width="9" height="9" rx="1.5" fill={PAL.sky} />
      <rect x="9" y="-24" width="9" height="9" rx="1.5" fill={PAL.sky} />
    </g>
  );
}

/** A warehouse with a flat roof and a roller door, its base centred on (x, y). */
function Warehouse({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shade color={PAL.steelDark} opacity={0.5} at={[30, -20, 12, 40]}>
        <rect x="-26" y="-40" width="52" height="40" rx="1.5" fill={PAL.steel} />
      </Shade>
      <rect x="-29" y="-44" width="58" height="6" rx="1.5" fill={PAL.slate} />
      <rect x="-14" y="-24" width="28" height="24" fill={PAL.slateDark} />
      <path d="M-14 -20H14M-14 -15H14M-14 -10H14M-14 -5H14" stroke={PAL.steelDark} strokeWidth="1.4" />
    </g>
  );
}

const pictures: Record<string, () => JSX.Element> = {
  // "onveilig": unsafe — the ladder of "veilig", but its feet stand on a cardboard box: it leans
  // over to one side, one foot in the air, and wobble lines and a red "!" badge say it.
  'w.onveilig': () => (
    <g>
      <Ground cx={52} cy={106} rx={44} ry={4} />
      <Wall />
      <Box x={16} y={82} w={46} h={22} depth={9} tape={false} />
      {/* Tipped round its right foot: the left foot is off the box */}
      <g transform="rotate(-9 54 82)">
        <Ladder x={32} y={82} />
      </g>
      <path d="M46 10Q40 18 42 28M38 12Q32 20 34 30M84 8Q90 16 88 26" fill="none" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      <circle cx="20" cy="42" r="13" fill={PAL.redShade} />
      <circle cx="20" cy="40" r="13" fill={PAL.red} />
      <ExclaimMark x={20} y={40} size={18} color={PAL.white} />
    </g>
  ),

  // "veilig": safe — the same orange ladder against the same wall, standing as it should: both
  // rubber feet on the floor, the top against the wall, and a green tick badge.
  'w.veilig': () => (
    <g>
      <Ground cx={56} cy={106} rx={44} ry={4} />
      <Wall />
      <Ladder x={42} y={102} />
      <Tick x={20} y={40} r={13} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),

  // "er is iets mis": something is wrong — Bram, worried, tells Henk; his bubble holds a red "!"
  // (the conversation of "vragen" and the Gesprek family).
  'w.ietsmis': () => (
    <g>
      <Bust who="henk" x={93} y={134} scale={0.7} flip bold />
      <Bust who="bram" x={27} y={134} scale={0.7} bold emotion="worried" talk />
      <g transform="translate(4 0) scale(0.85)">
        <Bubble x={10} y={6} w={40} h={34} tail="left">
          <ExclaimMark x={30} y={23} size={24} color={PAL.red} />
        </Bubble>
      </g>
    </g>
  ),

  // "onbekend": unknown — the phone rings, and the caller is a grey face with a "?" on it: a number
  // you do not know (no name, no photo).
  'w.onbekend': () => (
    <g>
      <Phone x={32} y={10} w={56} h={96}>
        <circle cx="60" cy="42" r="15" fill={PAL.mist} />
        <QuestionMark x={60} y={42} size={20} color={PAL.steelDark} />
        <path d="M46 64H74" stroke={PAL.mist} strokeWidth="3.4" strokeLinecap="round" />
        <CallButton cx={47} cy={84} r={8} color={PAL.red} down />
        <CallButton cx={73} cy={84} r={8} color={PAL.ok} />
      </Phone>
      <path d="M22 34Q16 46 22 58M14 30Q6 46 14 62M98 34Q104 46 98 58M106 30Q114 46 106 62" fill="none" stroke={PAL.sky} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  ),

  // "wegblijven": to stay away — work starts (the clock on the warehouse, far off), but Bram stays
  // at home: he stands in the door of his own house.
  'w.wegblijven': () => (
    <g>
      <Ground cx={26} cy={56} rx={20} ry={2.5} />
      <Warehouse x={26} y={56} s={0.66} />
      <Clock cx={26} cy={22} r={8} hour={8} minute={0} />
      <Ground cx={80} cy={106} rx={32} ry={4} />
      <House x={80} y={104} s={1.3} />
      <Figure who="bram" x={80} y={108} s={0.5} step={0.1} head={<Kop who="bram" expr="neutral" bare />} clothes={[PAL.red, PAL.redShade, PAL.red, PAL.redShade, PAL.navyLight, PAL.navy]} />
    </g>
  ),

  // "de keuze": the choice — Jada holds an apple in one hand and a pear in the other, and thinks:
  // which one?
  'w.keuze': () => (
    <g>
      <Bust who="jada" x={60} y={126} scale={0.78} expr="thinking" reach={[
        { side: 'l', mirror: true, pose: 'hold', x: 19, y: 86, rotate: -6, scale: 0.66, elbow: [16, 120], hold: (
          <g>
            <circle cx="19" cy="67" r="13" fill={PAL.redShade} />
            <Shade color={PAL.redShade} opacity={1} at={[33, 67, 6, 15]}>
              <circle cx="19" cy="66" r="13" fill={PAL.red} />
            </Shade>
            <path d="M19 54Q20 49 23 47" stroke={PAL.brown} strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <Shine d="M11 62Q12 58 16 57" width={2.6} opacity={0.6} />
          </g>
        ) },
        { side: 'r', pose: 'hold', x: 101, y: 86, rotate: 6, scale: 0.66, elbow: [104, 120], hold: (
          <g>
            <Shade color={PAL.leafShade} opacity={1} at={[116, 68, 6, 20]}>
              <path d="M101 46Q107 46 107 54Q107 58 110 62Q114 69 109 74Q101 79 93 74Q88 69 92 62Q95 58 95 54Q95 46 101 46Z" fill={PAL.leaf} />
            </Shade>
            <path d="M101 46Q100 42 97 40" stroke={PAL.brown} strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </g>
        ) },
      ]} />
      <QuestionMark x={60} y={18} size={20} color={PAL.sky} />
    </g>
  ),
};

export default pictures;
