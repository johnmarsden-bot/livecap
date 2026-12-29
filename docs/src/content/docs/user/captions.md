---
title: "The caption window"
---

The window shows captions, and their translations, as people speak. It appears while captions run or the settings are open, and hides
otherwise. Bring it back from the livecap icon: by the clock on Windows, in the menu bar on a Mac.

The toolbar has **▶ Start** and **■ Stop**, the settings, and **Save audio** (see [troubleshooting](../troubleshooting/#sending-a-bug-report)).

## Settings

At the top, choose **Captions** or **Speak for me** ([Speak for me](../speak-for-me/) has its own settings, kept apart from these).

### Listen to

- **System audio:** what your computer plays, through the device you pick (the default is the one your computer plays through). Use this
  for videos and the other people in a call.
- **Microphone:** what you say.
- **Look for devices again:** after plugging in a headset or starting a virtual audio app.

### Translate

| Setting | What it does |
|---|---|
| **Recognition** | What turns speech into text. See [choosing models](../languages-and-models/#speech-recognition). |
| **Spoken language** | The language people speak. Only languages the chosen recognition hears are offered. |
| **Into** | The languages to translate into. Choose several to see them all at once, or none for captions only. |
| **Engine** | What translates finished sentences: Opus-MT, TranslateGemma, or (on a Mac) Apple Translation. |
| **While speaking** | What translates the unfinished text shown while someone is still talking. **Automatic** uses Opus-MT where it is installed, as it is fastest. **Don't translate** waits for the finished sentence. |
| **Opus-MT size** | **Big** (better) or **Base** (faster, more literal). A language pair with no model in one size uses the other. |

### Look

- **Text size** and **Background** (how see-through the window is).
- **Show the original as well as translations.**
- **Keep on top of other windows.**
- **Show on every Space** (Mac only): otherwise the window stays on one desktop, and the menu bar icon brings it to you.

:::caution[Not tried yet]
The labels are read from `src/gui.rs`; their exact order and the names in the While speaking list are not checked by eye.
:::

## How fast is it?

After someone stops speaking, the caption settles in about half a second. The translation follows:

| Engine | Time per sentence | Quality |
|---|---|---|
| Opus-MT base | under 0.1 s | literal |
| Opus-MT big | 0.1 to 0.25 s | much better; still literal with idioms |
| Apple Translation (Mac) | 0.3 to 1.5 s | good with idioms |
| TranslateGemma | 0.5 to 2.4 s | best; handles idioms |

Measured on an M5 MacBook and a Windows PC with a Radeon graphics card. Slower computers take longer.
