---
title: "Contributing"
---

## Before you push

The pre-push hook (`tools/hooks/pre-push`, on once you run `git config core.hooksPath tools/hooks`) runs what review expects, because no
workflow runs on pushes:

```
cargo fmt --check
cargo fmt --check --manifest-path tools/voice-catalog/Cargo.toml
cargo clippy --release --all-targets -- -D warnings
cargo test --release
```

- It tests the working tree, so it stops while anything is uncommitted. `git push --no-verify` skips it.
- Clippy must pass on **both** Windows and macOS, since much of the code is per platform. The lints beyond Clippy's defaults are in
  `Cargo.toml`'s `[lints.clippy]`; every `unsafe` block needs a `// SAFETY:` comment.
- rustfmt settings are in `rustfmt.toml` (140 columns).

On Windows the hook runs `tools\windows-env.ps1` first, and elsewhere `tools/sherpa-onnx-archives.sh`.

## Branches and pull requests

- Start new work on a branch from `main`. `main` only takes pull requests.
- Related changes go as a stack of pull requests, with the [`gh stack`](https://github.com/github/gh-stack) extension
  (`gh extension install github/gh-stack`). A change to an open stack goes on the lowest branch it belongs to, then `gh stack rebase` and
  `gh stack push`. Fixes to code already on `main` go on the lowest open branch.
- Before a stack is merged, the whole of it gets a code review for odd design decisions.
- When a lower branch of a stack is merged, retarget the next pull request to `main` before deleting the lower branch: deleting it first
  closes the pull request above.

## Commits

- No AI co-author lines in commits or pull request descriptions.
- Formatting-only commits go in `.git-blame-ignore-revs`.

## GitHub Actions

Workflows run only on `v*` tags or by hand (`workflow_dispatch`), to save Actions minutes. Don't add `push` or `pull_request` triggers.
Because the repository uses SHA-256 object IDs, `actions/checkout` can't fetch it: workflows check out with plain git.

## Tests

- A test case that fails differently from what was expected stays in, asserting how it really fails.
- `livecap file <recording.wav> --realtime` replays a recording through the same pipeline, with realistic delays. Saved debug recordings
  (the window's **Save audio**) come with the exact command that replays them.

## Working on these docs

The site is [Starlight](https://starlight.astro.build) (Astro), in `docs/`. You need Node and [pnpm](https://pnpm.io).

```
cd docs
pnpm install
pnpm dev      # a local preview that reloads as you edit
pnpm build    # the finished site, in docs/dist
```

- Pages are Markdown in `docs/src/content/docs`: `user/` for people using livecap, `developer/` for people working on it. Each starts
  with a `title:` header; the sidebar's order is in `docs/astro.config.mjs`.
- Link to another page by its address relative to this one, such as `../first-run/`, not by its `.md` file name.
- Mark a step nobody has tried with a `:::caution[Not tried yet]` aside.
