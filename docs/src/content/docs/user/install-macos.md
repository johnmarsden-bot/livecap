---
title: "Install on macOS"
---

livecap needs a Mac with Apple silicon (M1 or later) and macOS 15 or later. Apple Translation, the Mac's default translator, needs macOS 26.

1. Open livecap's [Releases page](https://github.com/johnmarsden-dev/livecap/releases/latest) and download the file that ends in `_aarch64.dmg`.
2. Open the `.dmg` and drag **livecap** into **Applications**.
3. Open livecap from Applications. macOS will say it can't check the app for malicious software, because livecap isn't notarized by Apple.
   Click **Done**, then open **System Settings > Privacy & Security**, scroll down to the message about livecap, and click **Open Anyway**.
   You only need to do this once.

livecap lives in the menu bar, not the Dock. Its menu bar icon has **Settings…**, **Models…** and **Quit**.

## Permissions

- **To caption what your Mac plays**, livecap asks to record system audio. Allow it. If you said no, turn it on under
  **System Settings > Privacy & Security > Screen & System Audio Recording**.
- **To caption your microphone or use Speak for me**, livecap asks for the microphone. If you said no, turn it on under
  **System Settings > Privacy & Security > Microphone**.

Next: [your first captions](../first-run/).

:::caution[Not tried yet]
The `.dmg` file name ending (no release exists yet), the exact Gatekeeper wording on macOS 15 and 26, and whether the system-audio prompt appears on first use or only after a refusal.
:::

## Uninstall

Drag livecap from Applications to the Trash. Models and saved audio are in `~/Library/Application Support/livecap`; delete that folder too
to remove everything.

:::caution[Not tried yet]
The data folder path is read from the code (the `directories` crate's default for macOS).
:::
