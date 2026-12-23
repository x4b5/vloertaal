import { useState } from 'react';
import { gloss, ui, type Bilingual } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { hasClip, speak } from '../lib/audio';
import { DEVICE, voiceFor, type VoiceRef } from '../lib/voices';
import { WordPicture } from '../pictures';
import { klankHowId, partLetters, wordSegments, type Klank } from '../content/klankMond';
import { Bi } from './Bi';
import { Mouth, MouthAnimation, useMouthMotion } from './Mouth';
import { MouthSide } from './MouthSide';
import { KlankCues } from './KlankCues';
import { PlayName, SpeakButton } from './SpeakButton';
import { TapHere } from './ShowHow';
import { SpeakerIcon } from './Icons';
import { useVoices } from './useVoices';
import { useSpeakSpeed } from './useSpeakSpeed';
import { SpeedSlider } from './SpeedSlider';
import { SPEED_MIN, SPEED_STEP, speedLabel } from '../lib/speakSpeed';
import '../klank.css';

/**
 * One sound of "Hoe zeg je het?" (src/content/klankMond.ts; the owner's request of 4 November
 * 2026): the letters large, the mouth that shows how to make it (from the front, and beside it
 * cut through from the side, to see the tongue: src/components/MouthSide.tsx), one short explanation, one
 * example word with its picture and speaker, and the sliders (KlankCard below). In Hulp › Hoe zeg je het?
 * (src/components/KlankScreens.tsx) and at the start of a Klanken lesson (LessonPlayer, `compact`:
 * a smaller mouth, so the card and Continue fit a small phone).
 *
 * At most three things to tap and one speaker: the letters and the mouth are one button (the
 * sound, with the motion), the word slider (not in a lesson) and the speed slider; the word's
 * speaker plays the word, and the mouth says the whole word along with it, its letters lighting
 * up in turn (m – uu – r).
 */

/** The voice of the card: Bram's (the mouth is drawn in his skin tone). */
export const klankVoice = (): VoiceRef => voiceFor('bram');

/**
 * What the sound button says: the sound on its own when it has a recording ("u", "ui", "ei"),
 * else the example word, which carries the sound (a short vowel always: its letter alone is the
 * letter's name). `device` (dev page only, &tts=1): the phone's own voice says the sound's
 * letters, to hear what it makes of "eu" or "oe".
 */
export function soundText(k: Klank, voice: VoiceRef, device = false): { text: string; voice: VoiceRef } {
  if (device) return { text: k.sound ?? k.letters, voice: DEVICE };
  return { text: k.sound && hasClip(k.sound, voice) ? k.sound : k.word.nl, voice };
}

/** The explanation in the learner's language (the gloss k.uitleg.<id>), with the English, as every text in the app. */
export function klankText(k: Klank, lang?: HelpLanguage): Bilingual {
  return gloss(klankHowId(k.id), k.how, lang);
}

/**
 * The word with the sound's letters marked: m<b>uu</b>r (or its other spelling: p<b>ij</b>n).
 * `now`: while the mouth says the whole word, the letters of the sound it is making
 * (word.parts) light up, so the mouth and the letters go together: m – uu – r.
 */
export function MarkedWord({ word, klank, now = -1 }: { word: string; klank: Klank; now?: number }) {
  const letters = [klank.letters, klank.also].find((l) => l && word.includes(l));
  const i = letters ? word.indexOf(letters) : -1;
  if (now >= 0 && word === klank.word.nl && klank.word.parts.map(partLetters).join('') === word) {
    return (
      <span lang="nl">
        {klank.word.parts.map((p, n) => {
          const cls = [p === klank.id ? 'klank-mark' : '', n === now ? 'klank-now' : ''].filter(Boolean).join(' ');
          return p === klank.id ? <b key={n} className={cls}>{partLetters(p)}</b> : <span key={n} className={cls || undefined}>{partLetters(p)}</span>;
        })}
      </span>
    );
  }
  if (!letters || i < 0) return <span lang="nl">{word}</span>;
  return (
    <span lang="nl">
      {word.slice(0, i)}
      <b className="klank-mark">{letters}</b>
      {word.slice(i + letters.length)}
    </span>
  );
}

/** The letters as shown: "ij" with its other spelling small beside it ("ei"). */
export function KlankLetters({ klank, className = 'klank-letters' }: { klank: Klank; className?: string }) {
  return (
    <span className={className} lang="nl" aria-hidden>
      {klank.letters}
      {klank.also && <span className="klank-also"><span className="klank-slash"> / </span>{klank.also}</span>}
    </span>
  );
}

/** For a sound that moves (ui, ij, ou): where it starts and where it ends, small, side by side. Not a button. */
export function GlideSteps({ klank, size = 72 }: { klank: Klank; size?: number }) {
  if (klank.glide !== 'full' || !klank.end) return null;
  return (
    <div className="klank-steps" aria-hidden>
      <Mouth pose={klank.start} size={size} />
      <span className="klank-arrow">→</span>
      <Mouth pose={klank.end} size={size} />
    </div>
  );
}

/** The speed of the sound and the mouth: one value for the whole app (src/lib/speakSpeed.ts), kept while the app is open, from card to card. */
export { SPEED_MIN, SPEED_STEP, speedLabel };

/**
 * The two sliders of the card (the owner's request, 4 November 2026, instead of "Langzaam"):
 *  - speed: the turtle at the slow end. The next tap on the sound or the word's speaker plays at
 *    that speed, and the mouth moves just as slowly.
 *  - the word (not in a lesson, `compact`: there Continue is the third thing to tap): drag the
 *    knob through the word and the mouth follows your finger, sound by sound (m – uu – r), the
 *    letters lit. Let go and you hear the word, at the chosen speed.
 * Both run left to right in every language (the word is Dutch, and read that way).
 */
/** `onHeard`: the learner played the sound or the word (the speaker, the mouth, the word slider). `hand`: a white hand points at the word's speaker ("tap here first"). */
export function KlankCard({ klank, lang, deviceSound = false, compact = false, hand = false, onHeard }: { klank: Klank; lang?: HelpLanguage; deviceSound?: boolean; compact?: boolean; hand?: boolean; onHeard?: () => void }) {
  useVoices();
  const voice = klankVoice();
  const sound = soundText(klank, voice, deviceSound);
  const motion = useMouthMotion(klank, [sound.text, klank.word.nl]);
  const [speed] = useSpeakSpeed();
  const [at, setAt] = useState<number | null>(null);
  const say = (text: string) => {
    motion.play(1 / speed, text === klank.word.nl);
    speak(text, false, 'nl', sound.voice, speed);
    onHeard?.();
  };
  const rtl = lang?.dir === 'rtl';
  /** The mouth stands still in the sound's position (not playing, not following the word slider). */
  const still = !motion.playing && at === null;
  const how = klankText(klank, lang);
  const spoken = klank.also ? `${klank.letters}, ${klank.also}` : klank.letters;
  const scrubTo = (v: number) => {
    setAt(v);
    motion.scrub(v / 100);
  };
  const letGo = () => {
    if (at === null) return;
    setAt(null);
    motion.scrub(null);
    say(klank.word.nl);
  };
  return (
    <div className={`card klank-card ${compact ? 'klank-compact' : ''} ${motion.playing ? 'klank-playing' : ''}`} dir={rtl ? 'rtl' : undefined}>
      <button type="button" className="klank-play" onClick={() => say(sound.text)}>
        <PlayName text={spoken} help={lang} />
        <KlankLetters klank={klank} />
        {/* The mouth from the front and, beside it, cut through from the side: what the tongue does. Both move together. */}
        <span className="klank-views">
          {/* At rest, the marks of what the tiles below say: arrows at the lips, a dot on the tongue. */}
          <MouthAnimation klank={klank} motion={motion} size={compact ? 124 : 152} mark={still} />
          <MouthSide pose={motion.pose} size={compact ? 124 : 152} mark={still} />
        </span>
        {/* The mouth is the button: a blue speaker with the letters says so (the UX critic,
            5 December 2026: without it, nobody tapped the mouth). Part of the one button, not a second one. */}
        <span className="klank-play-cue" aria-hidden><SpeakerIcon size={24} /><span className="klank-play-cue-letters" lang="nl">{klank.letters}</span></span>
      </button>
      {!compact && (
        <label className="klank-slider klank-scrub" dir="ltr">
          {/* Said and shown: this slider walks through the word (the speed slider is lower down,
              with its turtle); a yellow handle and the sounds as steps, not a second blue slider. */}
          <Bi className="klank-scrub-cap" text={ui('klankScrub', lang)} />
          <input
            type="range" min={0} max={100} step={1} value={at ?? 0}
            onChange={(e) => scrubTo(Number(e.currentTarget.value))}
            onPointerUp={letGo} onKeyUp={letGo} onBlur={() => { if (at !== null) { setAt(null); motion.scrub(null); } }}
          />
          {/* The sounds of the word under the slider, each as wide as its share of the word. */}
          <span className="klank-scrub-parts" aria-hidden>
            {wordSegments(klank).map((s, i) => (
              <span key={i} style={{ flexGrow: s.weight }} className={motion.part === i ? 'klank-now' : undefined} lang="nl">{partLetters(s.part)}</span>
            ))}
          </span>
        </label>
      )}
      <GlideSteps klank={klank} size={compact ? 56 : 72} />
      {/* What to look at: the mouth, the lips, the tongue and the length (src/content/klankCues.ts). */}
      <KlankCues klank={klank} lang={lang} />
      {/* The English alone (no translation yet) keeps its own direction in a right-to-left page. */}
      <p className="klank-how" dir={how.help ? undefined : 'ltr'}><Bi text={how} /></p>
      <div className="klank-word" dir="ltr">
        <WordPicture id={klank.word.id} emoji={klank.word.emoji} size={compact ? 48 : 64} />
        <span className="klank-word-nl"><MarkedWord word={klank.word.nl} klank={klank} now={motion.part} /></span>
        <span className="klank-word-say">
          <SpeakButton text={klank.word.nl} help={lang} voice={voice} speed={speed} onPlay={onHeard} />
          {hand && <TapHere width={44} />}
        </span>
      </div>
      <SpeedSlider lang={lang} />
    </div>
  );
}
