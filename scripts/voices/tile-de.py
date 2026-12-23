"""
Makes the tile "de" (public/audio-el/<voice>/t.de.mp3) from a recording the voice already has
("de boor", "de bus"), so it costs no credits.

Why (the owner, 23 December 2026: "de" is still not said right): on its own the voices say "de" as the
letter "dee" or a drawn-out "duh", so take 13 cut it from "De tas." and stretched the whole piece to
0.43 s. Measured, that stretched the hum before the d just as much as the vowel: about 0.15 s of hum,
then a vowel of about 0.13 s that the t cuts off.

How: take the "de" of a line the voice has already said (SOURCE), always one before a p, t, k or b: the
vowel ends in silence there, so nothing of the next word is heard. Keep the d and a short hum before it
as they were said, make only the middle of the vowel longer (Praat, the pitch does not change with the
length), let the pitch fall a little as at the end of a statement, and fade out.

The lines in SOURCE were chosen by making the tile from the 22 clearest lines of each voice and letting
a speech sound model (wav2vec2-lv-60-espeak-cv-ft) say which one is most surely a d and the dull vowel
of "de", and least an "ie" or "ee". A voice that is not in SOURCE gets the line with the longest, most
open vowel: listen to it.

Run (after the voice has recorded its words; --only names voices, default all):
  uv run --with praat-parselmouth python scripts/voices/tile-de.py [--only thijmen ariel]
It writes the clip and its take in voices.json (TAKE: the same as TILE_TAKE.de in src/lib/sayAs.ts).
"""

import argparse
import json
import math
import subprocess
import tempfile
from pathlib import Path

import numpy as np
import parselmouth
from parselmouth.praat import call

AUDIO = Path("public/audio-el")
TAKE = 15
# voice: the clip its "de" comes from, and the seconds of hum kept before the d
SOURCE = {
    "thijmen": ("w.koe", 0.085),
    "daniel": ("w.koe", 0.085),
    "ariel": ("w.bedrijfspas", 0.085),
    "noa": ("w.buurt", 0.085),
    "philip": ("w.baan", 0.085),
    "hans": ("be.w.bankpas", 0.06),
    "evie": ("w.boor", 0.085),
    "sare": ("be.w.premie", 0.085),
}
PRE = 0.085
VOWEL = 0.24  # length of the vowel
FADE = 0.09
ONSET = 0.03  # the start of the vowel, where the d is heard: never stretched
CLOSING = 0.015  # the end of the vowel, where the mouth closes for the next word: left out
PEAK = 0.45


def vowel_of(path: Path, female: bool):
    """The sound, where its first vowel starts and ends, and how open it is (F1 in Hz); or None."""
    sound = parselmouth.Sound(str(path)).convert_to_mono()
    sound = sound.extract_part(0, min(1.2, sound.duration))
    band = call(sound, "Filter (pass Hann band)", 350, 3500, 50).to_intensity(100, 0.005)
    times, level = band.xs(), band.values[0]
    top = level.max()
    loud = np.where(level > top - 16)[0]
    start = end = loud[0]
    while end < len(level) - 1 and level[end] > top - 16:
        end += 1
    v0, v1 = float(times[start]), float(times[end])
    # Too long: it ran on into the next word. No silence after it: the next sound is in it.
    if not 0.05 <= v1 - v0 <= 0.17 or level[end : end + 8].min() > top - 22:
        return None
    formants = sound.to_formant_burg(0.005, 5, 5500 if female else 5000, 0.025)
    f1 = np.nanmedian([formants.get_value_at_time(1, t) for t in np.arange(v0 + 0.02, v1 - 0.02, 0.005)] or [np.nan])
    return None if math.isnan(f1) else (sound, v0, v1, float(f1))


def source_of(voice: dict):
    """The clip to take "de" from, its text, the sound, its vowel, and the hum to keep."""
    chosen, pre = SOURCE.get(voice["key"], (None, PRE))
    found = []
    for clip, text in voice["said"].items():
        if chosen and clip != chosen:
            continue
        words = text.lower().split()
        path = AUDIO / voice["key"] / f"{clip}.mp3"
        if len(words) > 1 and words[0] == "de" and words[1][0] in "ptkb" and path.exists():
            hit = vowel_of(path, voice["gender"] == "female")
            if hit and hit[1] >= pre:
                sound, v0, v1, f1 = hit
                # 10 ms more vowel weighs as much as an F1 20 Hz higher.
                found.append(((v1 - v0) * 100 + f1 / 20, clip, text, sound, v0, v1))
    if not found:
        raise SystemExit(f"{voice['key']}: no usable 'de ...' recording")
    return *max(found, key=lambda f: f[0])[1:], pre


def make(sound, v0: float, v1: float, pre: float):
    v1 -= CLOSING
    part = sound.extract_part(v0 - pre, v1 + 0.02)
    onset, end = pre + ONSET, pre + (v1 - v0)
    factor = max(1.0, (VOWEL - ONSET) / (end - onset))
    work = call(part, "To Manipulation", 0.005, 75, 400)
    pitch = call(work, "Extract pitch tier")
    level = call(part.to_pitch(0.005, 75, 400), "Get quantile", onset, end, 0.5, "Hertz")
    call(pitch, "Remove points between", 0, part.duration)
    for t, by in ((0.0, 0.97), (onset, 1.04), (end, 0.84)):
        call(pitch, "Add point", t, level * by)
    call([pitch, work], "Replace pitch tier")
    length = call("Create DurationTier", "d", 0, part.duration)
    for t, by in ((0, 1), (onset, 1), (onset + 0.001, factor), (end, factor)):
        call(length, "Add point", t, by)
    call([length, work], "Replace duration tier")
    out = call(work, "Get resynthesis (overlap-add)")
    rate = out.sampling_frequency
    wave = out.values[0][: int((pre + VOWEL) * rate)].copy()
    wave[: int(0.01 * rate)] *= np.linspace(0, 1, int(0.01 * rate))
    fade = int(FADE * rate)
    wave[-fade:] *= (1 + np.cos(np.linspace(0, np.pi, fade))) / 2
    wave *= PEAK / np.abs(wave).max()
    return np.concatenate([np.zeros(int(0.06 * rate)), wave, np.zeros(int(0.2 * rate))]), rate


def main() -> None:
    args = argparse.ArgumentParser()
    args.add_argument("--only", nargs="*", default=[])
    only = args.parse_args().only
    index = AUDIO / "voices.json"
    data = json.loads(index.read_text())
    for voice in data["voices"]:
        if only and voice["key"] not in only:
            continue
        clip, text, sound, v0, v1, pre = source_of(voice)
        wave, rate = make(sound, v0, v1, pre)
        with tempfile.TemporaryDirectory() as tmp:
            wav = f"{tmp}/de.wav"
            parselmouth.Sound(wave, rate).save(wav, "WAV")
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-i", wav, "-ar", "44100", "-b:a", "128k", str(AUDIO / voice["key"] / "t.de.mp3")],
                check=True,
            )
        voice["said"]["t.de"] = "de"
        voice.setdefault("takes", {})["t.de"] = TAKE
        print(f"{voice['key']}: from {clip} ({text}), vowel {v1 - v0:.3f} s")
    index.write_text(json.dumps(data, indent=1, ensure_ascii=False))


if __name__ == "__main__":
    main()
