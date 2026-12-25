import type { JSX } from 'react';
import { Bust } from './bust';
import { Handshake } from './handen';
import { Arrow } from './kitMeer';
import { Motion, Sparkle, Hand, Move, PAL, SKIN } from './kit';
import { ThumbUp } from './handwerk';

/**
 * Word pictures of "Lichaamstaal" (l.bodylang) and "Gebaren op de werkvloer" (l.handsigns), in
 * "Goed communiceren" (u.communicate; the owner's request, 12 December 2026). See
 * docs/tekenstijl.md and ./kit.tsx. The drawn words of each lesson stand side by side in a choice,
 * so each has its own main shape:
 *  - "Lichaamstaal": een hand geven (two hands shake, a short up-and-down arrow on each side), knikken (Bram
 *    nods, a small up-and-down arrow by his chin), glimlachen (Jada smiles, a sparkle), de armen
 *    over elkaar (Jada with folded arms and a calm face: not "boos", w.boos, Henk angry with folded
 *    arms), serieus (Amina close up, a calm face without a smile);
 *  - "Gebaren op de werkvloer": de duim omhoog (one big thumbs-up hand), zwaaien (Amina waves; not
 *    "hallo", w.hallo, Bram waving with joy), verstaan (Bram with a hand cupped behind his ear, the
 *    sound coming to it), omhoog and omlaag (a hand points up or down along a big arrow; not
 *    "boven" and "beneden", w.boven and w.beneden, a box on a rack).
 */

/** The short lines of a sound coming in, three arcs that open to the right, centred on (x, y). */
function SoundIn({ x, y }: { x: number; y: number }) {
  return (
    <g fill="none" stroke={PAL.sky} strokeWidth="3.6" strokeLinecap="round">
      <path d={`M${x} ${y - 6}Q${x - 4} ${y} ${x} ${y + 6}`} />
      <path d={`M${x + 8} ${y - 11}Q${x + 1} ${y} ${x + 8} ${y + 11}`} />
      <path d={`M${x + 16} ${y - 16}Q${x + 6} ${y} ${x + 16} ${y + 16}`} />
    </g>
  );
}

export default {
  // "een hand geven": to shake hands — two hands from both sides shake (the kit's handshake, as
  // "de afspraak", w.afspraak, but without its tick), a short up-and-down arrow on each side.
  'w.handgeven': () => (
    <g>
      <Handshake x={60} y={70} s={1.06} rotate={-8} left={SKIN.henk} right={SKIN.amina} leftSleeve={[PAL.navyLight, PAL.navyShade]} rightSleeve={[PAL.green, PAL.greenShade]} />
      {/* Short up-and-down arrows on both sides: the hands shake */}
      <g stroke={PAL.sky} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M22 28V50M17 33L22 27L27 33M17 45L22 51L27 45" />
        <path d="M98 90V112M93 95L98 89L103 95M93 107L98 113L103 107" />
      </g>
    </g>
  ),

  // "knikken": to nod — Bram, pleased, his head tipped forward a little; beside his chin a short
  // arrow with a head at both ends, up and down. On the intro card the head nods once.
  'w.knikken': () => (
    <g>
      <Bust who="bram" x={52} y={122} scale={0.74} expr="pleased" tilt={6} />
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M96 38V82" stroke={PAL.sky} strokeWidth="6" />
        <path d="M86 46L96 33L106 46Z" fill={PAL.sky} stroke={PAL.sky} strokeWidth="3" />
        <path d="M86 74L96 87L106 74Z" fill={PAL.sky} stroke={PAL.sky} strokeWidth="3" />
      </g>
    </g>
  ),

  // "glimlachen": to smile — Jada, close up, with a warm smile; a sparkle beside her face.
  'w.glimlachen': () => (
    <g>
      <Bust who="jada" x={58} y={124} scale={0.8} expr="pleased" />
      <Sparkle x={100} y={40} r={9} color={PAL.yellow} />
      <Sparkle x={18} y={58} r={6} color={PAL.yellow} />
    </g>
  ),

  // "de armen over elkaar": arms crossed — Jada with her arms folded on her chest and a calm face
  // (not angry: that is "boos", Henk with a frown and folded arms).
  'w.armenoverelkaar': () => (
    <g>
      <Bust who="jada" x={60} y={124} scale={0.76} expr="neutral" arms="crossed" />
    </g>
  ),

  // "serieus": serious — Amina close up, a calm face without a smile, looking straight at you.
  'w.serieus': () => (
    <g>
      <Bust who="amina" x={60} y={128} scale={0.86} emotion="serious" />
    </g>
  ),

  // "de duim omhoog": thumbs up — one big hand in a yellow sleeve, the thumb up; a sparkle by it.
  'w.duimomhoog': () => (
    <g>
      <ThumbUp x={79} y={69} mirror scale={1.42} skin={SKIN.jada} sleeve={['#f0bb22', PAL.yellowShade]} />
      <Sparkle x={94} y={30} r={9} color={PAL.yellow} />
    </g>
  ),

  // "zwaaien": to wave — Amina waves her raised hand to and fro (short marks beside it). On the
  // intro card the hand waves.
  'w.zwaaien': () => (
    <g>
      <Bust who="amina" x={44} y={122} scale={0.7} expr="pleased" reach={[{ side: 'r', x: 95, y: 62, rotate: 6, scale: 0.72, fore: 27, move: { kind: 'wave', turn: -16 } }]} />
      <Motion x={88} y={22} dir={-150} spread={40} n={2} len={7} gap={8} color={PAL.sky} width={3.6} />
      <Motion x={102} y={30} dir={-30} spread={40} n={2} len={7} gap={8} color={PAL.sky} width={3.6} />
    </g>
  ),

  // "verstaan": to hear what someone says — Bram cups his hand behind his ear, and the sound comes
  // to it from the right.
  'w.verstaan': () => (
    <g>
      <Bust who="bram" look="l" x={46} y={124} scale={0.74} expr="thinking" reach={[{ side: 'r', x: 62.5, y: 85, rotate: 20, scale: 0.58, pose: 'side', mirror: true, elbow: [82, 114] }]} />
      <SoundIn x={88} y={62} />
    </g>
  ),

  // "omhoog": up — a hand points straight up beside a big arrow up. On the intro card the arrow
  // goes up once.
  'w.omhoog': () => (
    <g>
      <Hand pose="point" x={38} y={100} scale={1.1} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={40} />
      <Move kind="slow" dy={20} once>
        <Arrow from={[88, 104]} to={[88, 14]} color={PAL.sky} width={11} head={18} />
      </Move>
    </g>
  ),

  // "omlaag": down — a hand points straight down beside a big arrow down. On the intro card the
  // arrow goes down once.
  'w.omlaag': () => (
    <g>
      <Hand pose="point" x={38} y={20} rotate={180} scale={1.1} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={40} />
      <Move kind="slow" dy={-20} once>
        <Arrow from={[88, 16]} to={[88, 106]} color={PAL.sky} width={11} head={18} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
