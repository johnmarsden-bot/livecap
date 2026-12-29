---
title: "Releasing"
---

## Installers locally

```
cargo install cargo-packager --locked
```

- **macOS:** `cargo packager --release --formats dmg`
- **Windows:** `tools\windows-env.ps1`, then `cargo packager --release --formats nsis`. The installer lands in `C:\lc\packages` (also
  reachable as `target\packages`).

Models are not included; the app downloads them on first run.

## A release

Push a tag that starts with `v`, such as `v0.1.0`. The **Installers** workflow (`.github/workflows/installers.yml`) then builds the macOS
`.dmg` and the Windows installer and attaches both to a GitHub release, with generated release notes. The user guide's install pages link
to the latest release, so the file names must keep their endings (`_aarch64.dmg`, `_x64-setup.exe`).

Run by hand (Actions > Installers > Run workflow), the same workflow builds both installers as artifacts without a release.

:::caution[Not tried yet]
No `v*` tag exists, so the release job has never run.
:::

## Signing

- **macOS:** the app is ad-hoc signed with the hardened runtime, not notarized. `packaging/entitlements.plist` disables library validation
  (sherpa-onnx is a shared library) and allows audio input. Users get a Gatekeeper warning on first open.
- **Windows:** the installer is unsigned, so SmartScreen warns on first run. It installs per user (`installer-mode = "currentUser"` in
  `Cargo.toml`), so it needs no administrator.

The user guide explains both warnings. Signing and notarizing would remove them, at the cost of an Apple Developer membership and a
code-signing certificate.

## What ships

- The sherpa-onnx and ONNX Runtime libraries beside the program (named in `Cargo.toml`'s `[package.metadata.packager]` resources on
  Windows, and as dylibs on macOS).
- `CREDITS.md` lists third-party code and models with their licences.
