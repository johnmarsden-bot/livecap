---
title: "Models and voices"
---

livecap downloads its models; none ship with it. `src/models/catalog.rs` lists what can be downloaded.

## Where they come from

- **Fixed models** (Parakeet, Whisper, Silero VAD, TranslateGemma, Supertonic) come from Hugging Face addresses pinned to a commit
  (`resolve/<sha>/...`), never `main` or a GitHub release asset, and every file has its SHA-256. Pinning matters: an upstream replaced an
  archive in place once, which broke the check.
- **Files with no Hugging Face copy from their makers** (Silero VAD, the Piper voices) are mirrored at
  `huggingface.co/ProfDoof101/livecap-sherpa-onnx`, pinned the same way (`MIRROR_FILES` in `src/models/catalog.rs`).
- **Opus-MT** models are converted to CTranslate2 (int8) and published at `huggingface.co/ProfDoof101/livecap-opus-mt-ct2`, with a
  `catalog.json` giving each file's size and SHA-256 and each model's source commit. The pairs are English into every single language, and
  into English from the 25 languages Parakeet hears.

Downloads go to a staging folder, are checked, and only then move into place. Stopped downloads resume with HTTP range requests.

## Rebuilding the Opus-MT catalogue

The one Python file, `tools/publish_opus_mt.py`, wraps CTranslate2's converter, which is Python-only. Run it with `uv`:

```
uv run tools/publish_opus_mt.py check <repo>             # models new or changed upstream
uv run tools/publish_opus_mt.py convert --changed <repo>
uv run tools/publish_opus_mt.py upload ProfDoof101/livecap-opus-mt-ct2
```

- Conversions run in separate processes; threads break PyTorch's model loading.
- Its packages are locked in `tools/publish_opus_mt.py.lock` (`uv lock --script tools/publish_opus_mt.py` after changing them).
- The **Opus-MT models** workflow does the same on Linux: a dry run unless "Convert and upload" is ticked. Uploading needs the `HF_TOKEN`
  repository secret, and only that job gets it.
- Some models write several languages and need a target token such as `>>por<<`. The table is `TARGET_TOKENS` in
  `src/translate/opus_mt.rs`, and the Python script keeps a copy: change both together.

Only the maintainer publishes.

## Voices and their licences

- `data/piper-voices.toml` lists the Piper voices livecap offers. Rewrite it from the sherpa-onnx release and each voice's model card with
  `cargo run --manifest-path tools/voice-catalog/Cargo.toml`.
- A voice trained from another takes the stricter licence of the two. Voices whose licence or origin the tool can't read are left out and
  listed at the end of the file; voices outside Piper's list go through `tools/voice-catalog/reviewed.toml` by hand.
- `build.rs` turns the list into a static `PiperVoice<AnyUse | WithRules | NonCommercial>` per voice. `src/models/licence.rs` is shared by
  the app, `build.rs` and the tool.
- After the list changes, rebuild the mirror: `cargo run --release --manifest-path tools/voice-catalog/Cargo.toml -- mirror <folder>`
  downloads and checks every voice and writes the README with their licences. Upload the folder, then set `MIRROR_FILES` to the new commit.
