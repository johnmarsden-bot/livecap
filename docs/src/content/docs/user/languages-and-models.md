---
title: "Choosing languages and models"
---

livecap works with downloaded models, each doing one job. Manage them on the **Models** page: **Settings > Open Models…**, or **Models…**
in the tray or menu bar menu. It has three tabs, and each row shows the model's size and licence. **← Back** (or Esc) returns to the
captions.

From a terminal, `livecap models list`, `livecap models add <name>` and `livecap models remove <name>` do the same
([command line](../command-line/)).

## Speech recognition

Every caption needs one. Choose it under **Recognition** in the settings; captions and Speak for me use the same one.

| Model | Languages | Speed after a phrase ends | Choose it when |
|---|---|---|---|
| **Parakeet** (`speech`, about 670 MB) | 25 European languages | about 0.1 to 0.5 s | your language is one of them: it is the fastest |
| **Whisper turbo** | about 100 | about 0.4 to 1.3 s | Parakeet doesn't hear your language, or keeps mistaking short phrases for English |
| Whisper tiny, base, small | about 100 | faster than turbo | your computer is slow; tiny is often wrong |
| Whisper medium, large-v3 | about 100 | slower than turbo | rarely: no more accurate than turbo in testing |

- Parakeet works out the language by itself. Under about 1.5 seconds of speech, especially with noise, it sometimes guesses English or
  hears nothing. Whisper is told the language, so it copes better with short phrases.
- Cantonese needs Whisper turbo or large-v3.

## Translation

| Engine | Pairs | Download | Needs |
|---|---|---|---|
| **Opus-MT** | English into about 130 languages, and into English from Parakeet's 25 | small, one per pair and direction | nothing special |
| **TranslateGemma 12B** | any pair | 8.4 GB | a graphics card with about 10 to 12 GB of memory (or a Mac with plenty of memory) |
| **Apple Translation** (Mac) | the pairs macOS offers | macOS downloads them | macOS 26 |

- Opus-MT only goes through English. For, say, Spanish to French, use TranslateGemma or Apple Translation.
- A **language pack** (the languages you tick in Get started, or `livecap models add --pack es,fr`) is speech recognition plus Opus-MT
  between English and each language, both ways.
- Opus-MT big is better than base; base is faster and more literal. Not every pair has a big model; Spanish to English, for one, has only base.

## Voices (for Speak for me)

| Voice | Languages | Notes |
|---|---|---|
| **Supertonic 3** | 31 | one 146 MB download, ten speakers |
| **Piper** voices | one language each | many sizes and qualities; a few are for non-commercial use only |
| **macOS voices** | those installed on the Mac | Enhanced and Premium ones sound best; add more in System Settings > Accessibility > Spoken Content > System Voice > Manage Voices. Apple allows them for personal, non-commercial use only. |

Voices licensed only for non-commercial use stay hidden and unused until you tick **Show non-commercial voices** (Models page) or **Allow
non-commercial voices** (Speak for me's settings): the two are one setting. Tick it only if that is how you use livecap.

Without a chosen voice, livecap uses the most natural installed voice for the language that is allowed, including ones you install later.

:::caution[Not tried yet]
The "about 130 languages" count is worked out from the published catalogue (156 models, 25 of them into English); the speed figures are from the developer's two machines. The Parakeet size adds up its files in the code.
:::
