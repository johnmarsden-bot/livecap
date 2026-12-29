---
title: "Virtual microphones"
---

A virtual microphone is a pretend sound device: what one app plays into it, another app hears as a microphone. livecap uses one to speak
your translated words into a meeting app. They are free:

- **Windows:** [VB-CABLE](https://vb-audio.com/Cable/) (one cable, the simplest), or [Voicemeeter](https://vb-audio.com/Voicemeeter/)
  Banana or Potato, mixers with extra strips, for setup 3.
- **Mac:** [BlackHole](https://existential.audio/blackhole/) 2ch.

Install them from their makers' sites, and restart the computer if the installer asks. They are made by other people; livecap only uses
them.

This page has three setups. Pick the one you need.

## 1. Speak for me

The others hear your translated speech.

### Windows, with VB-CABLE

1. Install VB-CABLE. It adds a playback device **CABLE Input** and a recording device **CABLE Output**.
2. In livecap, choose **Speak for me**, set **Speak into** to **CABLE Input**, and **Microphone** to your real microphone.
3. In the meeting app, set the **microphone** to **CABLE Output**. Leave its speaker on your headphones.

To hear the voice yourself as well: open **Sound settings > More sound settings > Recording**, open **CABLE Output > Properties >
Listen**, tick **Listen to this device**, and pick your headphones.

:::caution[Not tried yet]
VB-CABLE has not been tested end to end with livecap. The developer's calls used Voicemeeter Standard (below).
:::

### Windows, with Voicemeeter Standard

This is the setup that has worked in real calls.

1. In livecap, set **Speak into** to **Voicemeeter Input**.
2. In Voicemeeter, set **A1** (your headphones) to the device's **MME** driver, not WDM or KS. With WDM the voice sounded rough; with KS
   every other app on that device went silent.
3. On your real microphone's strip, turn **B** off, so the meeting doesn't hear your untranslated voice.
4. In the meeting app, set the microphone to **Voicemeeter Out B1**.

:::caution[Not tried yet]
The exact device name livecap shows for Voicemeeter's input.
:::

### Mac, with BlackHole

1. Install BlackHole 2ch.
2. In livecap, choose **Speak for me** and set **Speak into** to **BlackHole 2ch**.
3. In the meeting app, set the microphone to **BlackHole 2ch**.

To hear the voice yourself as well: open **Audio MIDI Setup**, click **+**, choose **Create Multi-Output Device**, tick your headphones and
**BlackHole 2ch**, and choose that Multi-Output Device in **Speak into** instead.

:::caution[Not tried yet]
The Mac steps beyond step 2. livecap has spoken into BlackHole, but not through a meeting app or a Multi-Output Device.
:::

## 2. Caption the meeting

You read the others' words, translated. No virtual microphone is needed.

1. In livecap, choose **Captions**, and under **Listen to** choose **System audio** and the device the meeting plays through (usually your
   headphones).
2. Set **Spoken language** to the language they speak, and **Into** to yours.
3. Click **▶ Start**.

livecap captions everything that device plays, so mute other apps' sounds, or give the meeting a device of its own: with Voicemeeter
Banana or Potato, set the meeting's speaker to **Voicemeeter AUX Input** and caption that device.

:::caution[Not tried yet]
The Voicemeeter AUX route. Captioning system audio itself works on both Windows and Mac.
:::

## 3. Speak for me and caption the meeting

Both at once, without captioning your own translated voice. The window runs one of the two at a time for now, so the captions run in a
second livecap from a terminal.

1. Set up Speak for me (setup 1) in the window and start it.
2. Open a terminal and run, with the meeting's device and languages:

   ```
   livecap run --source system --device "Headphones" --from es --to en
   ```

   `--device` takes part of the name that `livecap devices` lists. Add `--engine opus-mt` if TranslateGemma isn't downloaded (on Windows
   it is the default). This loads its own copy of the models, so it uses more memory.
3. Keep the voice off the device you caption:
   - **VB-CABLE:** the voice goes only into the cable, so captioning your headphones doesn't hear it, unless you turned on **Listen to this
     device**.
   - **Voicemeeter Standard with A1 on MME:** the headphones carry your voice too, so the captions hear it. Banana's AUX strip for the
     meeting avoids that.
   - **Mac with a Multi-Output Device:** your headphones carry the voice too. Leave the Multi-Output Device out for this setup.

:::caution[Not tried yet]
This whole setup, apart from the Voicemeeter Standard lessons. The `run` flags are from `livecap run --help`.
:::

## Later

Other setups that may come: hearing the others translated in your own headphones, several people each in their own language, telling
speakers apart, and several spoken languages at once.
