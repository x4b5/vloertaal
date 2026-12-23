// Writes public/audio/clips.json: every Dutch line the app can speak, keyed by a
// stable id, for the recorded (ElevenLabs) voices: scripts/voices/elevenlabs.mjs records each
// clip in every voice, unless the clip names its voices ("voices": only those record it).
// The lesson texts first (src/content/lessonTextsNode.ts): the course is read below.
import '../src/content/lessonTextsNode';
import { mkdirSync, writeFileSync } from 'node:fs';
import { cultureTips } from '../src/content/culture';
import { beOnlyTaalLessons, phrasebookExtras, units as courseUnits } from '../src/content/curriculum';
import { beTaalTips } from '../src/content/taalBe';
import { allRegionTips, allRegionUnits, isRegionLoaded, REGIONS, registerRegion, setRegionsOn } from '../src/content/regio';
import zlPack from '../src/content/regio/zuid-limburg-pack';
import { lessonSayings } from '../src/content/sayings';
import { FRONT_LINES, PAST_LINES, pastId } from '../src/content/patterns';
import { VERHAAL } from '../src/content/verhaal';
import { TOETS_DURF } from '../src/content/toets';
import { tokenize } from '../src/lib/answers';
import { minTake, recordAs } from '../src/lib/sayAs';
import { hasDigitNumber } from '../src/lib/sayNumbers';
import { BRAM_HELLO, BRAM_VOICE, VOICE_SAMPLE } from '../src/lib/voices';

// The app loads a region's file only when a learner chose it (src/content/regio ensureRegion);
// here every region is put in place, so its lines are recorded before the region goes on.
setRegionsOn(true);
registerRegion(zlPack);
const missing = REGIONS.filter((r) => !isRegionLoaded(r.id)).map((r) => r.id);
if (missing.length) throw new Error(`scripts/list-clips.ts: register the region pack of ${missing.join(', ')}`);

// The course, then the regions' language units (src/content/regio): their lines are recorded too.
// And the Belgian language course's own lines (src/content/taalBe, docs/taal-belgie.md): until they
// are recorded the phone reads them; clips are found by their text, so a line written as in the Dutch
// course ("Ik wil bezwaar maken.") plays its clip already.
const units = [...courseUnits, ...allRegionUnits('taal'), { id: 'be', title: '', titleNl: '', emoji: '', color: '', lessons: beOnlyTaalLessons() }];

const clips = new Map<string, string>();
/** Clips only some voices record (to save credits): id -> voice keys. */
const onlyVoices = new Map<string, string[]>();
const add = (id: string, text: string, voices?: string[]) => {
  if (clips.has(id)) return;
  // A Belgian line written as a Dutch one plays that clip (clips are found by text): no second take.
  if (id.startsWith('be.') && [...clips.values()].includes(text)) return;
  clips.set(id, text);
  if (voices) onlyVoices.set(id, voices);
};
for (const u of units)
  for (const l of u.lessons) {
    for (const w of l.words) add(w.id, w.nl);
    for (const s of l.sentences) add(s.id, s.nl);
    for (const d of l.dialogues ?? []) {
      add(d.prompt.id, d.prompt.nl);
      add(d.reply.id, d.reply.nl);
    }
  }
for (const t of [...cultureTips, ...allRegionTips(), ...beTaalTips]) {
  add(t.phrase.id, t.phrase.nl);
  // The Dutch quoted in a situation ("Zeg maar je, hoor!"), played beside its text.
  if (t.situation.nl) add(`${t.situation.id}.nl`, t.situation.nl);
}
// The sayings in lessons of other topics ("Hou je een oogje in het zeil?"), said by a colleague on
// the "Zo zeggen ze het" card and in the question after it (src/content/sayings.ts).
for (const s of lessonSayings) add(`${s.id}.s.nl`, s.nl);
// Emergency phrases that only live in the phrasebook ("Bel 112!").
for (const p of phrasebookExtras) add(p.id, p.nl);
// "Zet het vooraan" (stap 3, src/content/patterns.ts): a line again with its time or place words
// first ("Morgen verstuur ik de mail."). Until it is recorded the phone's voice says it.
for (const f of FRONT_LINES) add(`${f.id}.front`, f.nl);
// "Zeg dat het klaar is" (src/content/patterns.ts PAST_LINES, 4 December 2026): a line said as done
// ("Ik heb mijn plek opgeruimd."). Until it is recorded the phone's voice says it.
for (const p of PAST_LINES) add(pastId(p.id), p.nl);
// "Het verhaal" (src/content/verhaal.ts, 22 December 2026): each line only in the voice of who says
// it (and that voice's Flemish twin); the notes and what the learner says in Bram's and Amina's, the
// learner's two voices. A line that is a clip already plays that one; wrong options are never said.
const STORY_VOICES: Record<string, string[]> = { bram: ['thijmen', 'philip'], henk: ['daniel', 'hans'], amina: ['ariel', 'evie'], jada: ['noa', 'sare'] };
const LEARNER_VOICES = [...STORY_VOICES.bram, ...STORY_VOICES.amina];
for (const a of VERHAAL)
  for (const r of [...a.regels, { ...a.opties[a.goed], wie: 'ik' }, a.slot]) if (![...clips.values()].includes(r.nl)) add(r.id, r.nl, STORY_VOICES[r.wie] ?? LEARNER_VOICES);
add('x.sample', VOICE_SAMPLE);
// "Durf je dit?" at the start of the test (src/content/toets.ts TOETS_DURF, 5 November 2026): the
// situation of each question. Until it is recorded the phone's voice says it.
for (const d of TOETS_DURF) add(`x.durf.${d.id}`, d.nl);
// Bram introduces himself on the first tap of the app (sayFirstWord in src/lib/audio.ts): only in
// his own voice, Thijmen; the other voices never say it.
add('x.bram', BRAM_HELLO, [BRAM_VOICE]);

// Single word tiles of the sentence-building exercise ("ik", "ben"), so a tap on a tile is
// said by the same voice as the rest. Words that already have their own clip are skipped;
// the app matches clips without regard to capitals or closing punctuation.
const plain = (t: string) => t.trim().toLowerCase().replace(/[.!?…,]+$/, '');
const said = new Set([...clips.values()].map(plain));
for (const u of units)
  for (const l of u.lessons)
    for (const text of [...l.sentences.map((s) => s.nl), ...l.words.map((w) => w.nl)])
      for (const token of tokenize(text)) {
        const word = token.toLowerCase();
        if (said.has(word)) continue;
        said.add(word);
        add(`t.${word}`, word);
      }
// The tiles of the lines said as done ("heb", "opgeruimd"): new words, so a tap says them too.
for (const p of PAST_LINES)
  for (const token of tokenize(p.nl)) {
    const word = token.toLowerCase();
    if (said.has(word)) continue;
    said.add(word);
    add(`t.${word}`, word);
  }

// How a clip is pronounced where the spelling would mislead the voice (src/lib/sayAs.ts:
// "app" → "ep"). The app shows `text`; the voice is given `say`. `take` re-records clips that
// were made before their `say` existed; take 3: the clips with 112, recorded as "honderdtwaalf" before
// it was said digit by digit ("één één twee"). Take 4: the clips with "app" ("vertaalapp",
// "groepsapp"): the voice still said "ap" in take 2 (checked with a transcription on 1 Nov 2026).
const SAY_TAKE = 2;
// Take 5 (minTake, src/lib/sayAs.ts): "cao", said as one word before; now "cee-aa-oo". Take 7:
// tiles said wrong, also those recorded again as they are written ("ben"), so without a `say`.
// Take 9: every line with "app", now said "epp" and in Dutch (APP_TAKE, 10 November 2026).
// Take 14: every line with WW, UWV or OR, said with the Dutch letter names (LETTERS_TAKE, 21 December 2026).
const takeFor = (text: string) => (minTake(text) || (/app/i.test(text) ? 4 : hasDigitNumber(text) ? 3 : SAY_TAKE));

mkdirSync('public/audio', { recursive: true });
writeFileSync(
  'public/audio/clips.json',
  JSON.stringify(
    [...clips].map(([id, text]) => {
      const { say, cutAt, cutFrom } = recordAs(text);
      return {
        id,
        text,
        ...(say !== text ? { say, take: takeFor(text) } : minTake(text) ? { take: minTake(text) } : {}),
        // Cut from a line, up to this letter ("we") or from it ("de"): src/lib/sayAs.ts RECORD_CUT.
        ...(cutAt ? { cutAt, take: minTake(text) } : {}),
        ...(cutFrom ? { cutFrom, take: minTake(text) } : {}),
        ...(onlyVoices.has(id) ? { voices: onlyVoices.get(id) } : {}),
      };
    }),
    null,
    1,
  ),
);
console.log(`${clips.size} clips`);
