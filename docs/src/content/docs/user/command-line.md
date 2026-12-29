---
title: "The command line"
---

Everything the window does can also run from a terminal, which helps when testing. On Windows, open PowerShell; livecap is in the install
folder, so use its full path or add the folder to `PATH`. On a Mac the program is `/Applications/livecap.app/Contents/MacOS/livecap`.

:::caution[Not tried yet]
Both paths. On Windows the per-user install folder is likely under `%LOCALAPPDATA%`; check where the installer put it.
:::

`livecap --help`, and `--help` after any command, list every option.

## Models

```
livecap models list                      # installed and downloadable
livecap models list --lang es            # only those for Spanish, and its voices
livecap models add --pack es,fr          # language packs
livecap models add whisper-turbo translategemma supertonic
livecap models remove opus-mt-en-fr
```

Names: `speech` (Parakeet), `whisper-turbo` (or `-tiny`, `-base`, `-small`, `-medium`, `-large-v3`), `translategemma`, Opus-MT models
such as `opus-mt-tc-big-en-fr` (big) or `opus-mt-en-fr` (base), `supertonic`, and Piper voices such as `piper-es_ES-davefx-medium`.
`--non-commercial` allows models licensed only for non-commercial use.

## Devices and voices

```
livecap devices               # audio devices, for --device, --mic and --output
livecap voices --lang es      # voices that can speak Spanish now
```

## Captions

```
livecap run --source system --from es --to en
livecap run --source mic --to fr,de --engine opus-mt
livecap file recording.wav --from es --to en
```

| Option | Meaning |
|---|---|
| `--source system` or `mic` | what to listen to (default: system) |
| `--device NAME` | part of a device name (default: the system's default) |
| `--from` | the spoken language (default: en) |
| `--to` | languages to translate into, comma-separated (default: none) |
| `--engine` | `opus-mt`, `gemma`, or `apple` on a Mac (default: apple on a Mac, gemma elsewhere) |
| `--recognizer` | `parakeet` or a Whisper model such as `whisper-turbo` |
| `--save-audio FOLDER` | when it ends, save the last minute of audio and its captions, for a bug report |

## Speak for me

```
livecap speak --to es --output "CABLE Input"
livecap speak --from en --to es --output "BlackHole" --voice supertonic:3
livecap speak --to es --output "CABLE Input" --file test.wav   # speak a recording, to try it
```

`--voice` takes `supertonic:N` (speakers 0 to 9), a Piper voice such as `piper:es_ES-davefx-medium`, or `apple:NAME` on a Mac.
