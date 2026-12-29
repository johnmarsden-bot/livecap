---
title: "Your first captions"
---

The first time livecap opens, it has no models yet, so its window shows **Get started**.

## 1. Choose your languages

1. Type a language in **Find a language**, such as Spanish or `es`, and tick it. Tick as many as you like.
   Each one brings speech recognition (which every caption needs) and translation between English and that language, both ways.
2. Tick **TranslateGemma, the best translations** if your graphics card has about 10 GB of free memory (or your Mac has plenty of memory).
   It is one 8.4 GB download that translates between any pair of languages, more naturally than the small models. Leave it unticked
   otherwise: the small Opus-MT models still translate.
3. Click **Download** (the button shows the total size).

Downloads carry on if you close the window. If one fails, click **Try again**; it continues where it stopped. **Back** stops the downloads
and lets you choose again. **Skip** leaves the choice for later, under Models.

When the downloads finish, livecap sets the window to translate into the languages you picked.

## 2. Start captions

1. Open the settings: on Windows, left-click the livecap icon by the clock; on a Mac, click the menu bar icon and choose **Settings…**.
2. Under **Listen to**, choose **System audio** to caption what your computer plays (a video, a call), or **Microphone**.
3. Set **Spoken language** to the language people will speak.
4. Under **Translate**, check **Into** lists the language you want to read.
5. Click **▶ Start**.

Play a video in that language. Grey text appears while someone is still speaking; it settles, with its translation, a moment after they
stop.

To stop, click **■ Stop**. The close button stops captions and hides the window.

:::caution[Not tried yet]
This page follows the window's code (`src/gui/models_page.rs`, `src/gui.rs`), not a run on a fresh install. The exact layout of the settings, and the colour of unfinished text, are not checked by eye.
:::

## If no translation appears

- **"Into" is empty:** the engine chosen under **Engine** has nothing installed for this language. Choose **Opus-MT**, or download
  TranslateGemma under **Models > Translation**. This happens most after **Skip**: on Windows the engine starts as TranslateGemma.
- **On a Mac with macOS 15:** Apple Translation needs macOS 26. Choose **Opus-MT** under Engine.

:::caution[Not tried yet]
What the window shows on macOS 15 with Apple Translation chosen.
:::

Next: [the caption window](../captions/), or [Speak for me](../speak-for-me/).
