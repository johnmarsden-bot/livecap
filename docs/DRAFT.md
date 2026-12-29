# livecap docs: draft

**Written:** 2026-12-29, by a cloud session (research job R10) · **For:** John, to review before anything is published

Draft pages for a GitHub Pages site: a user guide, so friends can go from nothing to translated captions, and a developer guide. This file is notes for the review, not a
page of the site. Nothing is published and no pull request exists. A copy of the draft is in kb `livecap/docs-draft/`; this branch is the
one to edit from now on.

## How the pages were written

- The user guide is from the public repository's `main` (`CLAUDE.md`, the command-line help in `src/main.rs`, the window's labels in `src/gui.rs` and
  `src/gui/`), and kb `livecap/next-steps.md` steps 11b, 16 and 18.
- **Nothing here was run.** No livecap build or installer exists in the cloud session. Every step is read from code or notes, and the ones
  most likely to be wrong carry a `> **Not tried yet:**` line. Screens are described by their labels, not checked by eye.
- The developer guide is from `CLAUDE.md`, `tools/hooks/pre-push`, `.github/workflows/installers.yml` and the module comments in `src/`,
  plus a Linux development build tried on 2026-12-25 (kb `livecap/livecap.md`, P4).
- **Now a Starlight site** (D-D2): `cd docs && pnpm install && pnpm build` builds it into `docs/dist`; `pnpm dev` previews it. Built on
  2026-12-29: 14 pages, every internal link resolves, and axe finds one moderate fault per page (landmarks with the same name: Starlight's
  two "On this page" menus, and several "Not tried yet" asides on one page). This file and generator-options.md sit outside the site.

## Pages

User guide, in reading order (`user/`):

1. [index.md](src/content/docs/index.md): what livecap is, and what it needs (the site's front page)
2. [install-windows.md](src/content/docs/user/install-windows.md)
3. [install-macos.md](src/content/docs/user/install-macos.md)
4. [first-run.md](src/content/docs/user/first-run.md): Get started, then the first captions
5. [captions.md](src/content/docs/user/captions.md): the caption window and its settings
6. [languages-and-models.md](src/content/docs/user/languages-and-models.md): which recognizer, which translator
7. [speak-for-me.md](src/content/docs/user/speak-for-me.md)
8. [virtual-microphones.md](src/content/docs/user/virtual-microphones.md): step 11b's three setups
9. [command-line.md](src/content/docs/user/command-line.md): for testers who use a terminal
10. [troubleshooting.md](src/content/docs/user/troubleshooting.md)

Developer guide (`developer/`):

1. [index.md](src/content/docs/developer/index.md): what the code does and where
2. [building.md](src/content/docs/developer/building.md): macOS, Windows, and Linux for development
3. [contributing.md](src/content/docs/developer/contributing.md): checks, branches, stacked pull requests
4. [models-and-voices.md](src/content/docs/developer/models-and-voices.md): catalogues, publishing, voice licences
5. [releasing.md](src/content/docs/developer/releasing.md): installers, tags, signing

## Found while writing (facts for John, not changes)

- **No release to download yet.** The repository has no tags, so the Installers workflow has never made a release, and the Releases page
  the install pages link to is empty until the first `v*` tag.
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

## Decisions (John, 2026-12-29)

- **D-D1** (Q-D1): downloads are tagged GitHub releases, linked from the site. The install pages link the Releases page's latest release.
- **D-D2** (Q-D2): the generator should be the most user-friendly and accessible: built-in accessibility support, and correct
  accessibility markup. The measured comparison is in [generator-options.md](generator-options.md). **Picked: Starlight** (John,
  2026-12-29: it measured best, and a friend of his worked on Astro).
- **D-D3** (Q-D3): the site lives in this `docs/` folder, in two parts: user docs, and developer docs with everything a developer needs to
  get running and contribute.
- **D-D4** (Q-D4): Linux should be supported if it can be worked out, and it's fine if not. A Linux download needs a walkthrough of where to
  install it (where programs go on Linux), not just the file.
- **D-D5** (Q-D5): yes, the window links to the virtual-microphone page, beside Speak for me's output choice. That's a code change, parked
  in kb `livecap/next-steps.md` step 11b.

- **D-D9** (Q-D9): yes to a Pages workflow, `.github/workflows/docs.yml`: on `v*` tags or by hand only. It has never run, and nothing
  publishes until it's in livecap, Pages' source is set to GitHub Actions, and a run happens.
- **D-D6** (Q-D6): testers send reports by private message to John, or as a GitHub issue; anyone else emails john@johnmarsden.dev.

## Open questions for John

- **Q-D7:** the developer guide repeats much of `CLAUDE.md`. Keep both, or have `CLAUDE.md` point to the guide for the shared parts?
- **Q-D8:** the site's address. John wants his own domain (2026-12-29), and wants to rethink livecap's name first, since it suggests
  one job and the app does more. The address, `site`/`base` in `astro.config.mjs` and a `public/CNAME` wait on the name. Was: once published: the default `johnmarsden-dev.github.io/livecap`, or a domain of your own.
