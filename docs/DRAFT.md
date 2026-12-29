# livecap user docs: draft

**Written:** 2026-12-29, by a cloud session (research job R10) · **For:** John, to review before anything is published

Draft pages for a GitHub Pages site, so friends can go from nothing to translated captions. This file is notes for the review, not a
page of the site. Nothing is published and no pull request exists. A copy of the draft is in kb `livecap/docs-draft/`; this branch is the
one to edit from now on.

## How the pages were written

- From the public repository's `main` (`CLAUDE.md`, the command-line help in `src/main.rs`, the window's labels in `src/gui.rs` and
  `src/gui/`), and kb `livecap/next-steps.md` steps 11b, 16 and 18.
- **Nothing here was run.** No livecap build or installer exists in the cloud session. Every step is read from code or notes, and the ones
  most likely to be wrong carry a `> **Not tried yet:**` line. Screens are described by their labels, not checked by eye.
- Plain Markdown with relative links and no front matter, so any of the generators below can take them with small changes (listed per
  generator in [generator-options.md](generator-options.md)).

## Pages, in reading order

1. [index.md](index.md): what livecap is, and what it needs
2. [install-windows.md](install-windows.md)
3. [install-macos.md](install-macos.md)
4. [first-run.md](first-run.md): Get started, then the first captions
5. [captions.md](captions.md): the caption window and its settings
6. [languages-and-models.md](languages-and-models.md): which recognizer, which translator
7. [speak-for-me.md](speak-for-me.md)
8. [virtual-microphones.md](virtual-microphones.md): step 11b's three setups
9. [command-line.md](command-line.md): for testers who use a terminal
10. [troubleshooting.md](troubleshooting.md)

## Found while writing (facts for John, not changes)

- **No release to download.** The repository has no tags, so the Installers workflow has never made a release. The install pages have a
  `TODO(John)` where the download link goes.
- **On Windows, after Skip, a language pack gives no translations at first.** The default engine for finished sentences is TranslateGemma
  (`Engine::default()` in `src/translate/mod.rs`), and the window offers target languages for it only once it is downloaded
  (`target_options` in `src/gui.rs`). Get started's own download switches the engine to Opus-MT when TranslateGemma isn't ticked; Skip,
  then packs from the Models page or `models add --pack`, doesn't. `livecap run` without `--engine` also asks for TranslateGemma.
  Read from code, not tried. The first-run and troubleshooting pages tell testers to switch the engine.
- **`homepage` in Cargo.toml's packager section still says `github.com/ProfDoof/livecap`.** GitHub forwards it, so nothing breaks.
- **macOS minimum:** the package says 15.0, while Apple Translation (the Mac's default engine) needs macOS 26. On 15 a tester would need
  Opus-MT or TranslateGemma. Read from code, not tried.
- **The macOS app is ad-hoc signed, not notarized**, so Gatekeeper blocks the first open. The Windows installer is unsigned, so SmartScreen
  warns. Both pages explain the way past; neither was tried on a clean machine.

## Open questions for John

- **Q-D1:** Where do friends download the installers: a GitHub release from a `v*` tag, or the workflow's artifacts (which need a GitHub
  account to download)?
- **Q-D2:** Which generator (facts in [generator-options.md](generator-options.md))?
- **Q-D3:** Where the site's source lives: this `docs/` folder in livecap, or its own repository.
- **Q-D4:** Linux: say "not supported", or leave it out? The pages say not supported (only a development build has been tried there).
- **Q-D5:** Should the window's help link (step 11b: "link it from the window, beside Speak for me's output choice") point at the published
  virtual-microphones page?
