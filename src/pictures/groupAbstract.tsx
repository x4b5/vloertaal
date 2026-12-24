import type { JSX, ReactNode } from 'react';
import { Arrow, Box, Bubble, CalPage, Clock, Cross, CurveArrow, Dots, ExclaimMark, PAL, QuestionMark, Shine, Tick } from './kit';
import { Bust } from './bust';
import { Forklift } from './gear';

/**
 * Abstract words in five families (the owner, 9 December 2026: "think about picturing abstract
 * words without it causing confusion"). Each family has one template the learner sees again and
 * again; within a family only one thing changes, and that change is the word:
 *
 * - Wie (ik, jij, wij, ze): Bram talks to Henk; a yellow glow sits behind who is meant.
 * - Borden (moeten, verplicht, ik moet): the round blue work-floor signs, "you must", as on the
 *   signs at work. "mogen" and "ik mag" left the signs (drawing review, 20 December 2026): a green
 *   tick reads as "your answer is right" in the app, so "mogen" is now a moment of permission (see
 *   there) and "ik mag" has the blue tick of the drawing set.
 * - Gesprek (dat klopt, de vraag, onderbreken, uitpraten, doorvragen, het misverstand, de uitleg):
 *   the conversation of the app (Bram left, Henk right, a bubble each, as in "vragen").
 * - Tijd (gisteren, vanochtend, nu, meteen, straks, later, al, nog niet, altijd, nooit): the
 *   calendar of "morgen" and "vandaag" for days, and a time line for the rest: a clock stands on
 *   "now", the past is to the left, what comes is to the right, an orange dot is the thing.
 * - Hoeveelheid (genoeg, te veel, meer, meer dan, alles): a glass with a line on it, and boxes.
 *
 * All are memory pictures (`picture: 'hook'`): the meaning lies in the difference between the
 * pictures of a family, so one alone cannot be the answer of a picture choice. The intro card shows
 * it next to the gloss. Grammar words (dus, want, omdat, niet, geen) and rights stay without.
 */

// ---------------------------------------------------------------------------------- Wie

/** "Who do I mean?": the speaker (left, talking) and the listener (right); a yellow glow behind who is meant. */
function Who({ meant }: { meant: 'me' | 'you' | 'we' | 'they' }) {
  const glow = (cx: number, cy: number, rx: number, ry: number) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={PAL.yellowLight} opacity=".85" />;
  return (
    <g>
      {meant === 'me' && glow(30, 82, 28, 34)}
      {meant === 'you' && glow(88, 82, 28, 34)}
      {meant === 'we' && glow(60, 84, 58, 34)}
      {meant === 'they' && glow(96, 50, 22, 24)}
      {meant === 'they' && (
        <g>
          <Bust who="jada" x={88} y={64} scale={0.26} flip />
          <Bust who="amina" x={104} y={64} scale={0.26} flip />
        </g>
      )}
      <Bust who="henk" x={meant === 'they' ? 64 : 88} y={124} scale={0.5} flip bold />
      <Bust who="bram" x={28} y={124} scale={0.5} talk bold />
      <Bubble x={6} y={6} w={40} h={26} tail="left">
        <Dots cx={26} cy={19} gap={10} r={3.6} />
      </Bubble>
    </g>
  );
}

// ---------------------------------------------------------------------------------- Borden

/** A round work-floor sign: the colour says the rule (blue: you must, green: you may). */
function RoundSign({ cx = 60, cy = 59, r = 48, color, shade, children }: { cx?: number; cy?: number; r?: number; color: string; shade: string; children: ReactNode }) {
  const k = r / 48;
  return (
    <g>
      <circle cx={cx} cy={cy + 4 * k} r={r} fill={shade} />
      <circle cx={cx} cy={cy} r={r} fill={PAL.white} />
      <circle cx={cx} cy={cy} r={r - 3 * k} fill={color} />
      <g transform={`translate(${cx} ${cy}) scale(${k}) translate(-60 -59)`}>{children}</g>
      <Shine d={`M${cx - 36 * k} ${cy - 13 * k}Q${cx - 30 * k} ${cy - 31 * k} ${cx - 12 * k} ${cy - 39 * k}`} width={3.4 * Math.max(k, 0.6)} opacity={0.45} />
    </g>
  );
}

const MUST = (r?: number, cx?: number, cy?: number) => (
  <RoundSign color={PAL.blue} shade={PAL.blueShade} r={r} cx={cx} cy={cy}>
    <ExclaimMark x={60} y={59} size={52} color={PAL.white} />
  </RoundSign>
);

/** "ik moet", "ik mag": the "ik" of Wie (Bram in the glow) with the sign above him. */
function MeAndSign({ sign }: { sign: JSX.Element }) {
  return (
    <g>
      <ellipse cx={40} cy={86} rx={34} ry={36} fill={PAL.yellowLight} opacity=".85" />
      <Bust who="bram" x={40} y={124} scale={0.6} talk bold />
      {sign}
    </g>
  );
}

// ---------------------------------------------------------------------------------- Gesprek

/** Bram (left) and Henk (right), as in "vragen"; the bubbles are the word. */
function Talk({ bram = false, henk = false, children }: { bram?: boolean; henk?: boolean; children: ReactNode }) {
  return (
    <g>
      <Bust who="henk" x={85.6} y={124} scale={0.54} flip bold talk={henk} />
      <Bust who="bram" x={34.4} y={124} scale={0.54} bold talk={bram} />
      {children}
    </g>
  );
}

/** An empty bubble drawn as a dashed line: a turn that has not come yet. */
function WaitBubble({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const tx = x + w * 0.74;
  const d = `M${x + 4} ${y}H${x + w - 4}A4 4 0 0 1 ${x + w} ${y + 4}V${y + h - 4}A4 4 0 0 1 ${x + w - 4} ${y + h}H${tx + 8}L${tx + 9} ${y + h + 13}L${tx - 8} ${y + h}H${x + 4}A4 4 0 0 1 ${x} ${y + h - 4}V${y + 4}A4 4 0 0 1 ${x + 4} ${y}Z`;
  return <path d={d} fill="none" stroke={PAL.line} strokeWidth="3" strokeDasharray="6 5" strokeLinejoin="round" />;
}

// ---------------------------------------------------------------------------------- Tijd

/** The time line: past left, future right; a clock stands on "now" (x 58). */
const NOW = 58;
const LINE = 86;
function TimeLine({ glow = false, children }: { glow?: boolean; children?: ReactNode }) {
  return (
    <g>
      {glow && <rect x={4} y={LINE - 13} width={112} height={26} rx={13} fill={PAL.yellowLight} opacity=".85" />}
      <rect x={8} y={LINE - 4} width={98} height={8} rx={4} fill={PAL.line} />
      <path d={`M100 ${LINE - 12}L116 ${LINE}L100 ${LINE + 12}Z`} fill={PAL.line} stroke={PAL.line} strokeWidth="3" strokeLinejoin="round" />
      <path d={[20, 39, 77, 96].map((x) => `M${x} ${LINE + 8}V${LINE + 14}`).join('')} stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      {/* Now: a clock on a post */}
      <path d={`M${NOW} 56V${LINE}`} stroke={PAL.steelDark} strokeWidth="3.4" strokeLinecap="round" />
      <Clock cx={NOW} cy={38} r={19} hour={10} minute={10} />
      <circle cx={NOW} cy={LINE} r={7} fill={PAL.yellow} stroke={PAL.white} strokeWidth="3" />
      {children}
    </g>
  );
}

/** The thing on the time line: an orange dot; `open` for one that has not happened. */
function Dot({ x, open = false }: { x: number; open?: boolean }) {
  return open ? (
    <circle cx={x} cy={LINE} r={8} fill={PAL.white} stroke={PAL.orange} strokeWidth="3.4" strokeDasharray="5 3.6" />
  ) : (
    <circle cx={x} cy={LINE} r={9} fill={PAL.orange} stroke={PAL.white} strokeWidth="3" />
  );
}

/** A lightning flash, `s` tall, centred on (x, y): "at once". */
function Flash({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s / 104}) translate(-61 -60)`}>
      <path d="M70 8L28 66H56L44 112L94 46H66L80 8Z" fill={PAL.yellow} stroke={PAL.yellowShade} strokeWidth="6" strokeLinejoin="round" />
    </g>
  );
}

/** A small sun with short rays: "still today". */
function SmallSun({ x, y, r }: { x: number; y: number; r: number }) {
  const rays = Array.from({ length: 8 }, (_, k) => {
    const a = (k * Math.PI) / 4;
    return `M${x + Math.cos(a) * (r + 3)} ${y + Math.sin(a) * (r + 3)}L${x + Math.cos(a) * (r + 7)} ${y + Math.sin(a) * (r + 7)}`;
  });
  return (
    <g>
      <path d={rays.join('')} stroke={PAL.orangeLight} strokeWidth="3" strokeLinecap="round" />
      <circle cx={x} cy={y} r={r} fill={PAL.yellow} />
    </g>
  );
}

// ---------------------------------------------------------------------------------- Hoeveelheid

/** A drinking glass, filled to `level` (0 to 1); `mark` draws the line it should be filled to. */
function Glass({ cx, base = 104, w = 44, h = 66, level, mark }: { cx: number; base?: number; w?: number; h?: number; level: number; mark?: number }) {
  const a = w / 2;
  const b = w * 0.36;
  const top = base - h;
  const half = (f: number) => b + (a - b) * f;
  const cup = (f: number) => {
    const y = base - h * f;
    const x0 = half(f);
    return `M${cx - x0} ${y}H${cx + x0}L${cx + b} ${base - 4}Q${cx + b} ${base} ${cx + b - 4} ${base}H${cx - b + 4}Q${cx - b} ${base} ${cx - b} ${base - 4}Z`;
  };
  return (
    <g>
      <ellipse cx={cx} cy={base + 1} rx={a * 0.9} ry={4} fill={PAL.paperShade} />
      <path d={cup(1)} fill={PAL.ice} opacity=".55" />
      {level > 0 && <path d={cup(Math.min(level, 1))} fill={PAL.sky} />}
      {mark !== undefined && (
        <path d={`M${cx - half(mark) - 3} ${base - h * mark}H${cx + half(mark) + 3}`} stroke={PAL.slate} strokeWidth="3" strokeDasharray="5 3" strokeLinecap="round" />
      )}
      <path d={cup(1)} fill="none" stroke={PAL.skyShade} strokeWidth="2.4" strokeLinejoin="round" />
      <Shine d={`M${cx - a * 0.62} ${top + h * 0.2}L${cx - b * 0.7} ${base - h * 0.18}`} width={3} opacity={0.75} />
    </g>
  );
}

export default {
  // Wie ------------------------------------------------------------------------------
  'w.ik': () => <Who meant="me" />,
  'w.jij': () => <Who meant="you" />,
  'w.wij': () => <Who meant="we" />,
  'w.ze': () => <Who meant="they" />,

  // Borden ---------------------------------------------------------------------------
  'w.moeten': () => MUST(),
  // "mogen": a moment of permission (drawing review, 20 December 2026; it was one big green tick,
  // which reads as "your answer is right"). Bram asks about the forklift; Henk nods and answers
  // with the blue tick: you may.
  'w.mogen': () => (
    <g>
      <Bust who="henk" x={94} y={128} scale={0.7} flip bold expr="pleased" talk />
      <Bust who="bram" x={26} y={128} scale={0.7} bold talk />
      <g transform="translate(2 0) scale(0.85)">
        <Bubble x={0} y={0} w={68} h={50} tail="left">
          <g transform="translate(0 0) scale(0.44)">
            <Forklift load={false} detail={false} />
          </g>
          <QuestionMark x={57} y={18} size={24} color={PAL.sky} />
        </Bubble>
      </g>
      <g transform="translate(16 0) scale(0.85)">
        <Bubble x={74} y={10} w={42} h={36} tail="right">
          <Tick x={95} y={28} r={14} />
        </Bubble>
      </g>
    </g>
  ),
  // "verplicht": the real sign "helm verplicht", a white hard hat on blue.
  'w.verplicht': () => (
    <RoundSign color={PAL.blue} shade={PAL.blueShade}>
      <g fill={PAL.white}>
        <path d="M30 70Q30 38 60 36Q90 38 90 70Z" />
        <rect x="22" y="68" width="76" height="9" rx="4.5" />
        <rect x="56" y="30" width="8" height="12" rx="3" />
      </g>
      <path d="M44 66Q44 48 54 42M76 66Q76 48 66 42" fill="none" stroke={PAL.blue} strokeWidth="3" strokeLinecap="round" opacity=".5" />
    </RoundSign>
  ),
  'w.ikmoet': () => <MeAndSign sign={MUST(26, 90, 34)} />,
  // "ik mag": Bram in the glow of "ik", the blue tick of the drawing set above him (drawing review,
  // 20 December 2026: the green sign read as "your answer is right").
  'w.ikmag': () => <MeAndSign sign={<Tick x={90} y={34} r={24} />} />,

  // Gesprek --------------------------------------------------------------------------
  // "dat klopt": Henk's bubble has a tick, blue as in the drawing set (drawing review, 20 December
  // 2026: a green tick reads as "your answer is right" in the app).
  'w.klopt': () => (
    <Talk henk>
      <Bubble x={58} y={6} w={46} h={40} tail="right">
        <Tick x={81} y={26} r={14} />
      </Bubble>
    </Talk>
  ),
  // "de vraag": one big question bubble of Bram's, the thing itself.
  'w.vraag': () => (
    <Talk bram>
      <Bubble x={8} y={4} w={66} h={50} tail="left">
        <QuestionMark x={41} y={29} size={40} color={PAL.sky} />
      </Bubble>
      <Shine d="M14 14Q18 8 26 8" width={3} opacity={0.8} />
    </Talk>
  ),
  // "onderbreken": Henk's orange bubble cuts into Bram's, which is still talking.
  'w.onderbreken': () => (
    <Talk bram henk>
      <Bubble x={4} y={10} w={52} h={34} tail="left">
        <Dots cx={22} cy={27} gap={12} r={4} />
      </Bubble>
      <Bubble x={40} y={4} w={58} h={40} tail="right" fill="#ffe9d6" depth={PAL.orangeLight}>
        <ExclaimMark x={69} y={24} size={28} color={PAL.orange} />
      </Bubble>
    </Talk>
  ),
  // "uitpraten": Bram talks to the end; Henk's bubble waits, empty, for its turn.
  'w.uitpraten': () => (
    <Talk bram>
      <Bubble x={4} y={10} w={56} h={34} tail="left">
        <Dots cx={32} cy={27} gap={13} r={4.2} />
      </Bubble>
      <WaitBubble x={68} y={12} w={46} h={30} />
    </Talk>
  ),
  // "doorvragen": a question, an answer, and one more question.
  'w.doorvragen': () => (
    <Talk bram>
      <Bubble x={2} y={2} w={38} h={26} tail="left">
        <QuestionMark x={21} y={15} size={18} color={PAL.sky} />
      </Bubble>
      <Bubble x={62} y={10} w={40} h={26} tail="right">
        <Dots cx={82} cy={23} gap={10} r={3.4} />
      </Bubble>
      <Bubble x={22} y={33} w={38} h={22} tail="left" fill="#ffe9d6" depth={PAL.orangeLight}>
        <QuestionMark x={41} y={44} size={16} color={PAL.orange} />
      </Bubble>
    </Talk>
  ),
  // "het misverstand": Bram means a box, Henk hears tools; the two do not match.
  'w.misverstand': () => (
    <g>
      <Bust who="henk" x={98} y={128} scale={0.68} flip bold />
      <Bust who="bram" x={22} y={128} scale={0.68} bold talk />
      <g transform="translate(2 0) scale(0.85)">
        <Bubble x={4} y={8} w={46} h={40} tail="left">
          <g transform="translate(-2 -6)">
            <Box x={14} y={28} w={22} h={18} depth={8} />
          </g>
        </Bubble>
      </g>
      <g transform="translate(16 0) scale(0.85)">
        <Bubble x={70} y={8} w={46} h={40} tail="right" fill="#fdeceb" depth={PAL.redLight}>
          <path d="M80 40L96 18M88 26L100 34" stroke={PAL.steelDark} strokeWidth="5" strokeLinecap="round" />
          <path d="M78 42L84 34" stroke={PAL.woodShade} strokeWidth="6" strokeLinecap="round" />
        </Bubble>
      </g>
      <g transform="translate(9 0) scale(0.85)">
        <Cross x={60} y={30} r={10} />
      </g>
    </g>
  ),
  // "de uitleg": Henk talks Bram through the steps, one after the other, to the end.
  'w.uitleg': () => (
    <Talk henk>
      <Bubble x={22} y={6} w={92} h={38} tail="right">
        <rect x={30} y={17} width={16} height={16} rx="3" fill={PAL.mist} />
        <Arrow from={[49, 25]} to={[60, 25]} color={PAL.line} width={3.4} head={6} />
        <rect x={62} y={17} width={16} height={16} rx="3" fill={PAL.mist} />
        <Arrow from={[81, 25]} to={[92, 25]} color={PAL.line} width={3.4} head={6} />
        <Tick x={103} y={25} r={8.5} />
      </Bubble>
    </Talk>
  ),

  // Tijd -----------------------------------------------------------------------------
  // "gisteren": the calendar of "morgen" the other way: from today one day back.
  'w.gisteren': () => (
    <g>
      <CalPage
        cell={(i, cx, cy, r) =>
          i === 5 ? <circle cx={cx} cy={cy} r={r} fill="none" stroke={PAL.line} strokeWidth="3" /> : i === 4 ? <circle cx={cx} cy={cy} r={r} fill={PAL.sky} /> : null
        }
      />
      <CurveArrow from={[66, 58]} to={[39, 58]} bend={18} color={PAL.orange} width={7} head={12} />
    </g>
  ),
  // "vanochtend": the sun just up, and from the clock of now an arrow back to it.
  'w.vanochtend': () => (
    <g>
      <path d="M6 96H114" stroke={PAL.line} strokeWidth="4" strokeLinecap="round" />
      <path d="M8 96A22 22 0 0 1 52 96Z" fill={PAL.yellow} />
      <path d="M30 96V74A22 22 0 0 1 52 96Z" fill={PAL.yellowShade} opacity=".35" />
      <path d="M30 66V58M12 72L7 67M48 72L53 67M4 88H-2" stroke={PAL.yellow} strokeWidth="4" strokeLinecap="round" />
      <Clock cx={86} cy={52} r={22} hour={10} minute={10} />
      <CurveArrow from={[70, 70]} to={[44, 70]} bend={-12} color={PAL.orange} width={6} head={11} />
    </g>
  ),
  // "nu": the thing is right at the clock: now.
  'w.nu': () => (
    <TimeLine>
      <ellipse cx={NOW} cy={56} rx={30} ry={46} fill={PAL.yellowLight} opacity=".55" />
      <Clock cx={NOW} cy={38} r={19} hour={10} minute={10} />
      <path d={`M${NOW} 58V${LINE - 8}`} stroke={PAL.steelDark} strokeWidth="3.4" strokeLinecap="round" />
      <Dot x={NOW} />
    </TimeLine>
  ),
  // "meteen": the thing is on now, with a flash: at once (drawing review, 20 December 2026: the
  // end picture was a dot just after now, the same as "straks").
  'w.meteen': () => (
    <TimeLine>
      <Dot x={NOW + 4} />
      <Flash x={84} y={58} s={34} />
    </TimeLine>
  ),
  // "straks": clearly further on the line, but still today: a small sun above it (drawing review,
  // 20 December 2026).
  'w.straks': () => (
    <TimeLine>
      <Dot x={86} />
      <SmallSun x={86} y={56} r={9} />
    </TimeLine>
  ),
  // "later": far on.
  'w.later': () => (
    <TimeLine>
      <CurveArrow from={[64, 74]} to={[95, 75]} bend={20} color={PAL.orange} width={4.6} head={8.5} />
      <Dot x={98} />
    </TimeLine>
  ),
  // "al": the thing is behind us, done.
  'w.al': () => (
    <TimeLine>
      <Dot x={26} />
      <Tick x={26} y={62} r={12} />
    </TimeLine>
  ),
  // "nog niet": the thing is still ahead, not reached: an open, dashed dot, a little larger than the
  // dots of "meteen" and "straks" so it reads at 48 px (drawing review, 20 December 2026).
  'w.nogniet': () => (
    <TimeLine>
      <circle cx={86} cy={LINE} r={11} fill={PAL.white} stroke={PAL.orange} strokeWidth="4.4" strokeDasharray="6 4" />
    </TimeLine>
  ),
  // "altijd": the thing at every moment, all along the line.
  'w.altijd': () => (
    <TimeLine glow>
      {[20, 39, 77, 96].map((x) => <Dot key={x} x={x} />)}
      <Dot x={NOW} />
    </TimeLine>
  ),
  // "nooit": no moment on the whole line.
  'w.nooit': () => (
    <TimeLine>
      {[20, 39, 77, 96].map((x) => <Dot key={x} x={x} open />)}
      <Cross x={96} y={48} r={14} />
    </TimeLine>
  ),

  // Hoeveelheid ----------------------------------------------------------------------
  // "genoeg": filled just to the line.
  'w.genoeg': () => (
    <g>
      <Glass cx={52} base={108} w={60} h={88} level={0.55} mark={0.55} />
      <Tick x={96} y={34} r={14} />
    </g>
  ),
  // "te veel": over the line and over the top.
  'w.teveel': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="60" cy="107" rx="50" ry="7" fill={PAL.sky} />
      {/* The jug goes on pouring, and the glass is full */}
      <path d="M60 0V34" stroke={PAL.sky} strokeWidth="9" />
      <path d="M32 34H88L81 102Q80.6 106 77 106H43Q39.4 106 39 102Z" fill={PAL.sky} />
      <path d="M88 34L81 102Q80.6 106 77 106H70L77 34Z" fill={PAL.skyShade} opacity=".45" />
      <path d="M31 34L38 102Q38.4 106 42 106H78Q81.6 106 82 102L89 34" fill="none" stroke={PAL.white} strokeWidth="4" />
      {/* Over the edge */}
      <path d="M28 40Q26 30 40 30H80Q94 30 92 40Q90 44 86 38H34Q30 44 28 40Z" fill={PAL.ice} />
      <path d="M28 38Q25 60 30 74M92 38Q96 66 91 92" fill="none" stroke={PAL.ice} strokeWidth="6" />
      <path d="M22 84Q26 90 26 92.6A4 4 0 0 1 18 92.6Q18 90 22 84ZM104 58Q108 64 108 66.6A4 4 0 0 1 100 66.6Q100 64 104 58Z" fill={PAL.sky} />
      <Shine d="M44 50L48 88" width={4} opacity={0.6} />
    </g>
  ),
  // "meer": the same glass again, with more in it.
  'w.meer': () => (
    <g>
      <Glass cx={30} base={106} w={38} h={60} level={0.3} />
      <Arrow from={[52, 74]} to={[68, 60]} color={PAL.orange} width={6} head={10} />
      <Glass cx={90} base={106} w={38} h={60} level={0.8} />
    </g>
  ),
  // "meer dan": two glasses side by side; the fuller one glows.
  'w.meerdan': () => (
    <g>
      <ellipse cx={36} cy={70} rx={30} ry={46} fill={PAL.yellowLight} opacity=".85" />
      <Glass cx={36} base={106} w={42} h={72} level={0.85} />
      <Glass cx={86} base={106} w={42} h={72} level={0.35} />
    </g>
  ),
  // "alles": all the boxes, every one inside the ring.
  'w.alles': () => (
    <g>
      <rect x={8} y={14} width={104} height={92} rx={18} fill={PAL.yellowLight} opacity=".6" />
      {[[16, 30], [46, 30], [76, 30], [16, 66], [46, 66], [76, 66]].map(([x, y]) => (
        <Box key={`${x}-${y}`} x={x} y={y} w={24} h={20} depth={8} />
      ))}
      <rect x={8} y={14} width={104} height={92} rx={18} fill="none" stroke={PAL.orange} strokeWidth="4" />
    </g>
  ),

  // "twijfelen": to doubt — Jada between two boxes, looking from one to the other: which one? A "?"
  // over her head.
  'w.twijfelen': () => (
    <g>
      <Bust who="jada" x={60} y={128} scale={0.66} expr="thinking" tilt={6} bold />
      <QuestionMark x={60} y={16} size={24} color={PAL.sky} />
      <Box x={2} y={78} w={24} h={24} depth={8} />
      <Box x={88} y={78} w={24} h={24} depth={8} label />
      <path d="M30 32Q16 40 16 62M90 32Q104 40 100 62" fill="none" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
    </g>
  ),
} satisfies Record<string, () => JSX.Element>;
