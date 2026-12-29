---
title: "Building"
---

You need [Rust](https://rustup.rs) (stable) on every platform, and a recent `git`: the repository uses SHA-256 object IDs, which older
versions of git can't read.

```
git clone https://github.com/johnmarsden-dev/livecap.git
cd livecap
git config core.hooksPath tools/hooks   # the pre-push checks; see Contributing
```

:::caution[Not tried yet]
Which oldest git version can clone it.
:::

## macOS (Apple silicon)

1. Install Xcode's command line tools: `xcode-select --install`. `build.rs` compiles the Swift files in `swift/` with them.
2. Fetch the pinned sherpa-onnx libraries: `tools/sherpa-onnx-archives.sh`. It checks each archive against
   `tools/sherpa-onnx-archives.txt` and puts it in `.sherpa-onnx/`, where the build looks for it.
3. `cargo build --release`

Run the window with `target/release/livecap`, or a command such as `target/release/livecap models list`.

## Windows

1. Install:
   - Visual Studio, or its Build Tools, with the **Desktop development with C++** workload (it brings CMake and Ninja)
   - the [Vulkan SDK](https://vulkan.lunarg.com/sdk/home), for TranslateGemma's GPU backend
   - NuGet: `winget install Microsoft.NuGet` (ct2rs uses it to download Intel MKL)
   - LLVM: `winget install LLVM.LLVM` (bindgen, for espeak-ng)
2. In PowerShell, from the repository: `tools\windows-env.ps1`. It fetches the pinned sherpa-onnx libraries and sets up the environment;
   the script explains each setting.
3. `cargo build --release`

Output goes to `C:\lc` (set `CARGO_TARGET_DIR` before running the script to change it), and `target` becomes a junction to it. The short
folder is on purpose: `cl.exe` fails on paths over 260 characters.

Why the setup looks the way it does:

- Everything links the static C runtime, because CTranslate2 forces it (`+crt-static` in `.cargo/config.toml`, and
  `tools/windows-static-crt.cmake` for the CMake builds).
- Ninja, not the Visual Studio generator, which builds llama.cpp's shader generator out of order.
- No CUDA: TranslateGemma runs through Vulkan, which also covers AMD cards.
- No Intel OpenMP: ct2rs can't link it with MSVC, so MKL runs one thread per translator. Opus-MT is still fast.

## Linux (development only)

livecap has no Linux release. A development build, enough for the tests and Clippy, was tried on 2026-12-25 and needed no source change:

1. Packages (Debian or Ubuntu names): `libasound2-dev libclang-dev ninja-build cmake clang`
2. The Linux sherpa-onnx archive `sherpa-onnx-v2.0.4-linux-x64-shared-lib.tar.bz2` from the sherpa-onnx v2.0.4 release, SHA-256
   `aa6c181dc00285bb56ad0c9d7dcce77e536d44e265f96cb87da29cc8761ab242`, in a folder named by `SHERPA_ONNX_ARCHIVE_DIR`. It isn't in
   `tools/sherpa-onnx-archives.txt` yet, so check the hash by hand.
3. `cargo build`, `cargo test`, `cargo clippy --all-targets`

Not tried: running the app, or a release build. Clippy gave one warning there (`local_root` unused on Linux), so the pre-push hook's
`-D warnings` fails on Linux for now. Much of the code is per platform, so a Linux check doesn't cover the macOS and Windows code.

## Trying a build beside the installed app

Set `LIVECAP_SETTINGS_FILE=<path>` so the build keeps its settings in another file; otherwise the two overwrite each other's settings.

## Checking the window without a mouse (Windows)

- `tools\capture-window.ps1 -ProcessId <pid> -Out x.png` saves the window as an image.
- `tools\ui-automation.ps1` lists the window's controls and presses, ticks or types into them through UI Automation, as a screen reader
  would.
