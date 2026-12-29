---
title: "Troubleshooting"
---

## Installing and opening

| What you see | What to do |
|---|---|
| Windows: "Windows protected your PC" | The installer isn't signed. Click **More info**, then **Run anyway**. |
| Mac: "livecap can't be opened" or "can't check it for malicious software" | livecap isn't notarized. Open **System Settings > Privacy & Security** and click **Open Anyway** beside the message about livecap. |
| Nothing seems to open | livecap has no taskbar button or Dock icon. Look for its icon by the clock (Windows) or in the menu bar (Mac). |

## Captions

| What you see | What to do |
|---|---|
| "Speech recognition is not installed yet" | Open **Models > Transcription** and download Parakeet or a Whisper model, or use **Get started**. |
| No captions from system audio, on a Mac | Allow livecap under **System Settings > Privacy & Security > Screen & System Audio Recording**, then start again. |
| No captions from system audio, on Windows | Check **Listen to** names the device that is actually playing. Click **Look for devices again** after plugging in a headset. |
| Captions in English when people speak another language | Parakeet guessed the language, which happens with short phrases and noise. Choose **Whisper turbo** under **Recognition**: it is told the language. |
| The spoken language you need isn't offered | Parakeet hears 25 European languages. Download **Whisper turbo** for about 100. |
| Captions but no translation | **Into** may be empty because the chosen **Engine** has nothing installed. Choose **Opus-MT**, or download TranslateGemma. |
| The language you want isn't in **Into** | Opus-MT only translates to or from English. For other pairs, use TranslateGemma or (on a Mac) Apple Translation. |
| TranslateGemma is very slow or fails to load | It needs a graphics card with about 10 to 12 GB of free memory. Close games and other GPU-heavy apps, or use Opus-MT big. |
| Translations come seconds late | TranslateGemma takes up to about 2.5 seconds per sentence. Opus-MT is much faster, though more literal. |

## Speak for me

| What you see | What to do |
|---|---|
| "No voice installed" | Download a voice under **Models > Speech**: Supertonic 3 covers 31 languages. |
| A voice is greyed out | It is for non-commercial use only. Tick **Allow non-commercial voices** if that is how you use livecap. |
| The others hear nothing | Check the meeting app's microphone is the virtual microphone's *recording* side (**CABLE Output**, **BlackHole 2ch**), and livecap's **Speak into** is its *playback* side (**CABLE Input**, **BlackHole 2ch**). |
| The others hear you twice | The meeting also hears your real microphone. In Voicemeeter, turn **B** off on your microphone's strip. |
| The voice sounds rough (Voicemeeter) | Set **A1** to your device's MME driver. |
| Other apps went silent (Voicemeeter) | **A1** is on KS or WDM, which takes the device for itself. Use MME. |
| You don't hear what livecap says | That's normal: it speaks only into the virtual microphone. See [virtual microphones](../virtual-microphones/) to hear it too. |

## Downloads

Downloads continue where they stopped: click **Try again**, or **Download** again. Each file is checked before use, so a broken download
is never used.

## Sending a bug report

1. Right after the problem, click **Save audio** in the toolbar (or **Save the last minute of audio** in the tray or menu bar menu). It saves
   the last minute of what livecap heard, with its captions, as a `.wav` and a `.txt`, in the `recordings` folder of livecap's data folder
   (Windows: `%LOCALAPPDATA%\livecap\data`; Mac: `~/Library/Application Support/livecap`). Nothing is saved unless you click it.
2. On Windows, also take `livecap.log` from the same folder.
3. Send them, with a few words on what you expected and what happened, in whichever of these suits you:
   - a private message to John, if you know him;
   - an issue on [livecap's GitHub page](https://github.com/johnmarsden-dev/livecap/issues), which anyone can read (needs a GitHub
     account);
   - otherwise, an email to [john@johnmarsden.dev](mailto:john@johnmarsden.dev).

The recording holds the voices of everyone in that minute. Only send it if they're fine with that, and send it privately, not on a
GitHub issue, where anyone can hear it.

:::caution[Not tried yet]
Every row is from the code, the developer's notes and two live calls, not from testers' machines.
:::
