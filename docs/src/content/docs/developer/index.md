---
title: "Developer guide"
---

livecap is written in Rust and runs on macOS (Apple silicon) and Windows. It captures system audio or a microphone, turns speech into text
with on-device models, translates it, and shows captions in a small window; Speak for me also speaks the translation into a virtual
microphone. Latency matters most, then translation quality. Everything runs offline once the models are downloaded.

1. [Building](building/): from a fresh machine to a running build, on macOS, Windows and (for development only) Linux.
2. [Contributing](contributing/): branches, checks and the rules the code follows.
3. [Models and voices](models-and-voices/): where models come from, and how the published catalogues are rebuilt.
4. [Releasing](releasing/): installers and GitHub releases.

## How the code is laid out

| Path | What it holds |
|---|---|
| `src/main.rs` | the command line (clap); with no command, the window opens |
| `src/capture.rs`, `src/audio.rs` | audio from a device or a file (cpal: Core Audio process taps on macOS, WASAPI loopback on Windows), conditioned to 16 kHz mono |
| `src/transcribe.rs`, `src/caption.rs` | Silero VAD finds speech; Parakeet or Whisper (sherpa-onnx) turns it into captions |
| `src/translate/` | the engines: Opus-MT (CTranslate2), TranslateGemma (llama.cpp on Metal or Vulkan), Apple Translation (Swift, macOS 26+) |
| `src/session.rs`, `src/transcript.rs` | a captioning session: loading models, running recognition and translation, building what is shown |
| `src/speak.rs`, `src/speak/`, `src/phonemes.rs`, `src/playback.rs` | Speak for me: voices (Supertonic, Piper with espeak-ng, macOS voices) and playback into an output device |
| `src/models.rs`, `src/models/` | the catalogue, downloads (staged, checked by SHA-256, resumable) and licences |
| `src/gui.rs`, `src/gui/` | the window (eframe/egui), the Models page and the language pickers |
| `src/recording.rs` | the last minute of audio, kept in memory for bug reports |
| `src/folders.rs`, `src/narrow_path.rs` | where files live; paths for C and C++ libraries that open files by narrow string |
| `swift/` | Apple Translation, Apple voices and window helpers, compiled by `build.rs` |
| `tools/` | build scripts, the pre-push hook, the voice catalogue tool and the Opus-MT publisher |
| `packaging/` | icons, the macOS `Info.plist` and entitlements, the Windows manifest |
| `data/piper-voices.toml` | the Piper voices livecap offers, with their licences |

## Principles

- **Rust only, with invariants in the types.** Model files are only reachable through values made by checking that they exist, captions
  are never empty, and 16 kHz audio only comes from the conditioner. Prefer a type that can't hold a bad value over a runtime check.
- **Licences in the types too.** A voice licensed only for non-commercial use opens only with a `NonCommercialUse` value, made where the
  user agrees to it.
- **Native audio, so no Docker.**
- **Pinned downloads.** Every model and library is fetched from an address pinned to a commit and checked by SHA-256.

`CLAUDE.md` at the repository root holds the same rules in more detail, with the lessons learned so far, and is kept current.
