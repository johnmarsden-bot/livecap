---
title: "livecap"
---

livecap shows live captions of what your computer plays, or what your microphone hears, and translates them as people speak. Everything
runs on your own computer: once the models are downloaded, no audio or text leaves it.

It can also do the reverse: **Speak for me** translates what you say and speaks it, in a computer voice, into a meeting app's microphone.

## What you need

| Need | Windows | macOS |
|---|---|---|
| System | Windows 10 or 11, 64-bit | macOS 15 or later, on Apple silicon (M1 or later) |
| Disk space | About 1 GB for speech recognition and a few translation models; 9 GB more for TranslateGemma | The same |
| For the best translations (TranslateGemma) | A graphics card with 12 GB of memory | Apple silicon with enough memory for an 8.4 GB model |
| Apple Translation | — | macOS 26 or later |

:::caution[Not tried yet]
The Windows 10 line and the disk figures are estimates from the model sizes, not measured on a fresh install.
:::

There is no Linux download yet.

## Start here

1. Download it from the [Releases page](https://github.com/johnmarsden-dev/livecap/releases/latest) and install it: [Windows](user/install-windows/) or [macOS](user/install-macos/).
2. [Your first captions](user/first-run/): about ten minutes, most of it downloading.
3. Then, as you need them: [the caption window](user/captions/), [choosing languages and models](user/languages-and-models/),
   [Speak for me](user/speak-for-me/) and [virtual microphones](user/virtual-microphones/).

Something wrong? See [troubleshooting](user/troubleshooting/), which also says how to send a useful bug report.

## Working on livecap

The [developer guide](developer/) covers building it, how the code is laid out, and contributing.

## Licence

livecap is free software under the GNU GPL, version 3. The models it downloads have their own licences, shown beside each one in the
Models page. A few voices are for non-commercial use only and stay hidden unless you allow them.
