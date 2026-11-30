"""
Measures when each word of a Dutch recording is said, so the word by word light
(src/lib/followWordLight.ts) can follow the real voice instead of a guess.

Why (the owner's report, 30 November 2026): the light ran ahead of the voice. Measured on
"Hallo, ik ben nieuw." in all six voices: the voice pauses about half a second after the comma,
the guess (src/lib/wordLight.ts) counts much less, so "ik" lit about 250 ms too early.

How: Whisper (run locally, free) listens to each recording and reports a start and end per word.
The heard words must be the written words, one for one (case and punctuation aside); if not
(a number written as a figure, a misheard word), the line is skipped and the app keeps its guess.

Writes public/audio-el/<voice>/word-times.json: { "<clip id>": [[startMs, endMs], ...] }, one pair
per word of the line as the app splits it (on spaces). Existing entries are kept, so a run over a
few lines adds to what is there.

Run (needs uv; the Whisper model downloads once, about 500 MB):
  uv run --with faster-whisper python scripts/voices/word-times.py --voice thijmen --only s.hello. c.hello.
  uv run --with faster-whisper python scripts/voices/word-times.py --all-voices --only s.hello.
"""

import argparse
import json
import re
import sys
from pathlib import Path

AUDIO = Path("public/audio-el")
VOICES = AUDIO / "voices.json"
OUT_NAME = "word-times.json"
MODEL = "small"

# Letters and digits stay; an apostrophe inside a word stays ("'s", "zo'n"). Everything else goes.
STRIP = re.compile(r"[^\w']+", re.UNICODE)


def norm(word: str) -> str:
    """A word as compared: lower case, no punctuation, no outer apostrophes."""
    return STRIP.sub("", word.lower()).strip("'")


def written_words(text: str) -> list[str]:
    """The words of a line as the app lights them (src/lib/wordLight.ts wordsOf)."""
    return [w for w in text.split() if w]


def match_times(text: str, heard: list[tuple[str, float, float]]) -> list[list[int]] | None:
    """Per written word [startMs, endMs], or None when the heard words are not the written ones."""
    written = written_words(text)
    if len(written) != len(heard):
        return None
    if any(norm(w) != norm(h[0]) for w, h in zip(written, heard)):
        return None
    return [[round(start * 1000), round(end * 1000)] for _, start, end in heard]


def lines_of(voice: dict, only: list[str]) -> dict[str, str]:
    """The lines of a voice with two words or more, limited to ids starting with one of `only`."""
    said = voice.get("said", {})
    return {
        clip_id: text
        for clip_id, text in said.items()
        if len(written_words(text)) >= 2 and (not only or any(clip_id.startswith(p) for p in only))
    }


def hear(model, path: Path, text: str) -> list[tuple[str, float, float]]:
    """The words Whisper hears in one recording, with their times in seconds."""
    segments, _ = model.transcribe(str(path), language="nl", word_timestamps=True, initial_prompt=text)
    return [(w.word.strip(), w.start, w.end) for s in segments for w in s.words]


def load_existing(path: Path) -> dict:
    if not path.exists():
        return {}
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as err:
        sys.exit(f"{path} is not valid JSON ({err}); fix or remove it first.")


def measure_voice(model, voice: dict, only: list[str]) -> tuple[dict, dict[str, str]]:
    """New times for one voice, and per skipped id what was heard (or why it was skipped)."""
    folder = AUDIO / voice["key"]
    found: dict[str, list[list[int]]] = {}
    skipped: dict[str, str] = {}
    for clip_id, text in lines_of(voice, only).items():
        path = folder / f"{clip_id}.mp3"
        if not path.exists():
            skipped[clip_id] = "(no recording)"
            continue
        heard = hear(model, path, text)
        times = match_times(text, heard)
        if times is None:
            skipped[clip_id] = " ".join(w for w, _, _ in heard)
        else:
            found[clip_id] = times
    return found, skipped


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    who = parser.add_mutually_exclusive_group(required=True)
    who.add_argument("--voice", help="one voice key, e.g. thijmen")
    who.add_argument("--all-voices", action="store_true")
    parser.add_argument("--only", nargs="*", default=[], help="clip id prefixes, e.g. s.hello. c.hello.")
    args = parser.parse_args()

    voices = json.loads(VOICES.read_text(encoding="utf-8"))["voices"]
    chosen = voices if args.all_voices else [v for v in voices if v["key"] == args.voice]
    if not chosen:
        sys.exit(f"No voice '{args.voice}'. Known: {', '.join(v['key'] for v in voices)}")

    from faster_whisper import WhisperModel  # only now: --help works without it

    model = WhisperModel(MODEL, device="cpu", compute_type="int8")
    for voice in chosen:
        out = AUDIO / voice["key"] / OUT_NAME
        found, skipped = measure_voice(model, voice, args.only)
        merged = {**load_existing(out), **found}
        if merged:  # a voice without these lines gets no empty file
            out.write_text(json.dumps(dict(sorted(merged.items())), separators=(",", ":")) + "\n", encoding="utf-8")
        print(f"{voice['key']}: {len(found)} measured, {len(skipped)} skipped")
        for clip_id, heard in skipped.items():
            print(f"  skipped {clip_id}: wrote {voice['said'][clip_id]!r}, heard {heard!r}")


if __name__ == "__main__":
    main()
