# livecap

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

> **Not tried yet:** the Windows 10 line and the disk figures are estimates from the model sizes, not measured on a fresh install.

There is no Linux download yet.

## Start here

1. Download it from the [Releases page](https://github.com/johnmarsden-dev/livecap/releases/latest) and install it: [Windows](install-windows.md) or [macOS](install-macos.md).
2. [Your first captions](first-run.md): about ten minutes, most of it downloading.
3. Then, as you need them: [the caption window](captions.md), [choosing languages and models](languages-and-models.md),
   [Speak for me](speak-for-me.md) and [virtual microphones](virtual-microphones.md).

Something wrong? See [troubleshooting](troubleshooting.md), which also says how to send a useful bug report.

## Licence

livecap is free software under the GNU GPL, version 3. The models it downloads have their own licences, shown beside each one in the
Models page. A few voices are for non-commercial use only and stay hidden unless you allow them.
