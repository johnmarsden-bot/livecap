---
title: "Install on Windows"
---

1. Open livecap's [Releases page](https://github.com/johnmarsden-dev/livecap/releases/latest) and download the file that ends in `_x64-setup.exe`.
2. Open it. Windows may show **"Windows protected your PC"**, because the installer isn't signed. Click **More info**, then **Run anyway**.
3. The installer puts livecap in your own user folder, so it doesn't ask for an administrator's password.
4. Open **livecap** from the Start menu.

livecap lives in the notification area (the icons by the clock), not the taskbar. A left click on its icon opens the settings; a right click
opens a menu with **Quit livecap**. The window's close button stops captions and hides the window; it doesn't quit.

Next: [your first captions](../first-run/).

:::caution[Not tried yet]
The installer's file name ending (cargo-packager's usual pattern; no release exists yet), the exact SmartScreen wording, and installing on a PC that has never had livecap or a build of it.
:::

## Uninstall

Settings > Apps > Installed apps > livecap > Uninstall.

Models and saved audio stay in `%LOCALAPPDATA%\livecap\data`, and settings in `%APPDATA%\livecap\data`. Delete those folders too to remove
everything.

:::caution[Not tried yet]
Whether the uninstaller removes either folder.
:::

## Where things are

| What | Where |
|---|---|
| Models, saved audio, the log | `%LOCALAPPDATA%\livecap\data` |
| The log | `livecap.log` there (the launch before it: `livecap.old.log`) |
| Settings | `%APPDATA%\livecap\data` (where the window library keeps them; not checked) |
