// Records the Dutch clips with ElevenLabs voices (paid Starter plan: commercial use).
// The clips are committed to public/audio-el/, so every line is paid for only once:
// a clip is (re)made only when it is missing or its text changed.
//
//   node scripts/voices/elevenlabs.mjs check        # voices reachable? cost of what's missing
//   node scripts/voices/elevenlabs.mjs sample       # only the settings sample line, per voice
//   node scripts/voices/elevenlabs.mjs all          # everything that's missing
//
// Needs ELEVENLABS_API_KEY and public/audio/clips.json (npm run clips).
// MAX_CREDITS (default 12000) stops the run before it would spend more than that.
// CLIPS (a pattern on the clip id) records only those clips.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const OUT = 'public/audio-el';
const API = 'https://api.elevenlabs.io/v1';
const key = process.env.ELEVENLABS_API_KEY;
const mode = process.argv[2] ?? 'check';
const maxCredits = Number(process.env.MAX_CREDITS ?? 12000);
const only = (process.env.VOICES ?? '').split(',').map((s) => s.trim()).filter(Boolean);

if (!key) throw new Error('ELEVENLABS_API_KEY is not set.');
const config = JSON.parse(readFileSync('scripts/voices/elevenlabs.json', 'utf8'));
const clips = JSON.parse(readFileSync('public/audio/clips.json', 'utf8'));
// Voice names are matched without case ("Thijmen" = "thijmen"), by key or label.
// A voice for one country (the Flemish voices, "country": "be") is recorded only when named, so
// a run for "all voices" never doubles its cost by accident: VOICES=philip,hans,evie,sare.
const wantedNames = only.map((o) => o.toLowerCase());
const voices = config.voices.filter((v) =>
  wantedNames.length ? wantedNames.includes(v.key.toLowerCase()) || wantedNames.includes(v.label.toLowerCase()) : !v.country);
if (wantedNames.length && !voices.length) {
  throw new Error(`No voice matches "${only.join(', ')}". Known voices: ${config.voices.map((v) => v.key).join(', ')}.`);
}

// Index of what has been recorded: per voice, clip id → the exact text it says.
const indexPath = `${OUT}/voices.json`;
const old = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, 'utf8')) : { voices: [] };
const said = Object.fromEntries(old.voices.map((v) => [v.key, v.said ?? {}]));
// Which recording method ("take") made each clip; raising config.take re-records everything.
const takes = Object.fromEntries(old.voices.map((v) => [v.key, v.takes ?? {}]));
const take = Number(config.take ?? 1);

// sample = a few short lines to judge a voice: the settings sample plus single words and a reply.
const SAMPLE = ['x.sample', 'w.hallo', 'w.ja', 'w.goedemorgen', 'w.collega', 'c.hello.a'];
// CLIPS: only the clips whose id matches this pattern (e.g. "\\.front$"), so a run can record one
// new group without paying for everything else that is missing. Empty = every clip.
const onlyClips = process.env.CLIPS ? new RegExp(process.env.CLIPS) : null;
const wanted = (mode === 'sample' ? clips.filter((c) => SAMPLE.includes(c.id)) : clips).filter(
  (c) => !onlyClips || onlyClips.test(c.id),
);
// A clip may name the voices that record it ("voices": ["thijmen"], e.g. x.bram: Bram's own
// line); every other clip is recorded in every voice.
const forVoice = (c, v) => !Array.isArray(c.voices) || c.voices.includes(v.key);
const todo = voices.flatMap((v) =>
  wanted
    .filter((c) => forVoice(c, v))
    .filter(
      (c) =>
        said[v.key]?.[c.id] !== c.text ||
        (takes[v.key]?.[c.id] ?? 1) !== Math.max(take, c.take ?? 0) ||
        !existsSync(`${OUT}/${v.key}/${c.id}.mp3`),
    )
    .map((c) => ({ voice: v, clip: c })),
);
// MAX_CLIPS: record at most this many clips per run, so the workflow can save (commit) in
// batches and a lost runner never loses more than one batch of paid clips.
const maxClips = Number(process.env.MAX_CLIPS || 0);
const totalTodo = todo.length;
if (maxClips > 0 && todo.length > maxClips) todo.length = maxClips;
const cost = todo.reduce((n, t) => n + t.clip.text.length, 0);

const headers = { 'xi-api-key': key, 'content-type': 'application/json' };
const sub = await (await fetch(`${API}/user/subscription`, { headers })).json().catch(() => ({}));
const left = Number(sub.character_limit ?? 0) - Number(sub.character_count ?? 0);
console.log(`Plan: ${sub.tier ?? '?'} · credits left: ${left}`);

for (const v of voices) {
  const r = await fetch(`${API}/voices/${v.voiceId}`, { headers });
  console.log(`${v.label} (${v.voiceId}): ${r.ok ? 'reachable' : `NOT reachable (HTTP ${r.status}) - add it to "My Voices" in ElevenLabs`}`);
}
console.log(`${totalTodo} clips missing; this batch records ${todo.length}, about ${cost} credits (limit for this run: ${maxCredits}).`);
if (mode === 'check') process.exit(0);
if (cost > maxCredits) throw new Error(`Would spend ${cost} credits, more than MAX_CREDITS=${maxCredits}. Nothing recorded.`);

// A line without closing punctuation ("hallo", "de collega") is read as unfinished and rises
// like a question; a full stop makes it a plain statement. Only the spoken text changes.
const spoken = (text) => (/[.!?…]$/.test(text.trim()) ? text.trim() : `${text.trim()}.`);

/** When the sound falls silent and when it comes back, in seconds, up to `until`. */
function silences(file, until) {
  const probe = spawnSync('ffmpeg', ['-hide_banner', ...(until ? ['-t', until.toFixed(3)] : []), '-i', file,
    '-af', 'silencedetect=n=-40dB:d=0.04', '-f', 'null', '-'], { encoding: 'utf8' });
  const times = (word) => [...(probe.stderr ?? '').matchAll(new RegExp(`${word}: ([\\d.]+)`, 'g'))].map((m) => Number(m[1]));
  return { starts: times('silence_start'), ends: times('silence_end') };
}

/**
 * A tile cut from a line (src/lib/sayAs.ts RECORD_CUT). ElevenLabs gives each letter's start time
 * (with-timestamps). `cutAt`: the first word is kept, up to the start of that letter (the next word).
 * `cutFrom`: the last word is kept, from that letter. With a short fade out and a little silence
 * after (ffmpeg).
 */
async function ttsCut(voice, text, id, cutAt, cutFrom) {
  const json = await tts(voice, text, id, '/with-timestamps');
  const { audio_base64: b64, alignment } = JSON.parse(json.toString('utf8'));
  const at = alignment?.character_start_times_seconds?.[cutFrom ?? cutAt];
  if (!b64 || !(at > 0)) throw new Error(`${id}: no letter times to cut at`);
  const dir = mkdtempSync(join(tmpdir(), 'cut-'));
  try {
    const file = join(dir, 'in.mp3');
    writeFileSync(file, Buffer.from(b64, 'base64'));
    let from = 0;
    let stop;
    if (cutFrom) {
      // The end of the silence nearest to the letter's time (which can be a little off), and the
      // first silence after the word.
      const { starts, ends } = silences(file);
      const near = ends.filter((t) => Math.abs(t - at) < 0.25).sort((a, b) => Math.abs(a - at) - Math.abs(b - at))[0];
      from = Math.max(0, (near ?? at) - 0.02);
      // A longer word can hold a short silence itself (the "t" of "hoesten"): not before its last letter.
      const said = alignment.character_end_times_seconds?.[text.length - 2] ?? 0;
      const longest = Math.max(from + 0.6, said + 0.25);
      stop = Math.min(starts.find((t) => t > Math.max(from + 0.12, said - 0.08)) ?? longest, longest);
    } else {
      // The first silence after the word, if it comes before that letter.
      const quiet = silences(file, at).starts.find((t) => t > 0.08);
      stop = quiet && quiet < at ? quiet : at;
    }
    const length = stop - from;
    const fade = Math.min(0.06, length / 3);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', from.toFixed(3), '-t', length.toFixed(3), '-i', file,
      '-af', `afade=t=out:st=${(length - fade).toFixed(3)}:d=${fade.toFixed(3)},adelay=60:all=1,apad=pad_dur=0.2`,
      '-ar', '44100', '-b:a', '128k', join(dir, 'out.mp3')]);
    return readFileSync(join(dir, 'out.mp3'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

async function tts(voice, text, id, path = '') {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`${API}/text-to-speech/${voice.voiceId}${path}?output_format=${config.format}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        text: spoken(text),
        model_id: config.model,
        // Dutch, also for a word that is English too ("band", "heb"); the voices drifted to English.
        language_code: 'nl',
        // Context (not spoken), so a line is read as Dutch and as a finished statement. Not for a
        // tile (one word on its own): there it made the voice say "ben" and "per" wrong (the owner
        // listened, 8 November 2026).
        ...(id.startsWith('t.') ? {} : { previous_text: 'Dit is een les Nederlands.' }),
        voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0, use_speaker_boost: true },
      }),
    });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    const body = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < 5) {
      await new Promise((r) => setTimeout(r, 2000 * 2 ** attempt));
      continue;
    }
    throw new Error(`${voice.label} "${text}": HTTP ${res.status} ${body.slice(0, 300)}`);
  }
}

const save = () => {
  const index = {
    voices: config.voices
      .filter((v) => said[v.key] && Object.keys(said[v.key]).length)
      .map(({ key, label, gender, country, twin }) => ({
        key, label, gender, ...(country ? { country, twin } : {}), license: 'ElevenLabs (paid plan, commercial use)', said: said[key], takes: takes[key] ?? {},
      })),
  };
  writeFileSync(indexPath, JSON.stringify(index, null, 1));
};

let done = 0;
try {
  for (const { voice, clip } of todo) {
    mkdirSync(`${OUT}/${voice.key}`, { recursive: true });
    // `say`: how the line is pronounced when the spelling would mislead the voice ("app" → "ep").
    writeFileSync(`${OUT}/${voice.key}/${clip.id}.mp3`, clip.cutAt || clip.cutFrom ? await ttsCut(voice, clip.say, clip.id, clip.cutAt, clip.cutFrom) : await tts(voice, clip.say ?? clip.text, clip.id));
    (said[voice.key] ??= {})[clip.id] = clip.text;
    (takes[voice.key] ??= {})[clip.id] = Math.max(take, clip.take ?? 0);
    if (++done % 20 === 0) { save(); console.log(`${done}/${todo.length}`); }
  }
} finally {
  save();
  console.log(`Recorded ${done} of ${todo.length} clips.`);
}
