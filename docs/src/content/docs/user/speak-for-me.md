---
title: "Speak for me"
---

Speak for me listens to your microphone, translates each sentence you finish, and speaks the translation in a computer voice into a
**virtual microphone**. Your meeting app (Zoom, Teams, Meet, Discord…) uses that virtual microphone as its microphone, so the other people
hear you in their language.

It is for calls. For someone in the same room, captions work better.

## Before you start

1. **A virtual microphone.** Install one and set it up: see [virtual microphones](../virtual-microphones/). In short: VB-CABLE on Windows,
   BlackHole on a Mac.
2. **A voice** for the language you want to be heard in. Open **Models > Speech** and download one (Supertonic 3 covers 31 languages).
   Press **▶** beside a voice to hear it on your own speakers first.
3. **Translation** from your language into theirs (see [choosing models](../languages-and-models/#translation)).

## Settings

At the top of the settings, choose **Speak for me**. Its settings are kept apart from the caption settings.

| Setting | What to choose |
|---|---|
| **Microphone** | your real microphone |
| **Recognition** | the same choice as for captions |
| **You speak** | your language |
| **Speak in** | the language the others should hear |
| **Engine** | what translates |
| **Voice** | **Automatic** picks the most natural voice installed for that language; or pick one. **▶ Preview** plays it on your own speakers. |
| **Speak into** | the virtual microphone, such as **CABLE Input** (VB-CABLE) or **BlackHole 2ch**. livecap suggests one if it finds it. |

Then click **▶ Start**, and in the meeting app choose the matching microphone: **CABLE Output** on Windows, **BlackHole 2ch** on a Mac.

## While speaking

- Speak a full sentence, then pause. Each one is heard about 1 to 1.5 seconds after you stop.
- If you get far ahead, livecap speaks a little faster to catch up, and skips a sentence that would come more than 10 seconds late.
- **Mute speaking** (in the toolbar, the tray menu or the menu bar) stops the voice and drops anything not yet said. **■ Stop** lets the
  sentence being spoken finish.
- If the virtual microphone is unplugged or closed, livecap keeps your choice and shows it as not connected.

You can't run captions and Speak for me in the same window at once yet. To also caption the others, see setup 3 in
[virtual microphones](../virtual-microphones/#3-speak-for-me-and-caption-the-meeting).

:::caution[Not tried yet]
The toolbar's Mute button and the "not connected" wording are read from code. The 1 to 1.5 second figure was measured on a Mac with Apple Translation into BlackHole; Windows with TranslateGemma has worked in two real calls, but its delay wasn't recorded here.
:::
