# Static site generators: facts for choosing (Q-D2)

John's criterion (D-D2): the most user-friendly and accessible, with built-in accessibility support and correct accessibility markup.

Facts only; the pick is John's. Versions checked 2026-12-29 on crates.io, npm and PyPI unless the row says otherwise.

| | mdBook | MkDocs + Material | Zola | Starlight |
|---|---|---|---|---|
| Written in / you install | Rust; one binary (`cargo install mdbook` or a release download) | Python; `uv tool install mkdocs` plus the theme | Rust; one binary | Node (Astro); a pnpm project |
| Version | 0.5.4 (crates.io, 2026-07-06) | MkDocs 1.6.1 (2024-08-30); Material 9.8.3 | 0.23.6 (GitHub releases page, stored copy from 2026-11) | 0.43.4, needs Astro ^7.2.10 |
| Licence | MPL-2.0 | MIT (both) | EUPL-1.2 for code since 0.22, MIT for older code | MIT |
| State | maintained by the Rust project | Material: no new features; critical and security fixes until 2027-05-05. Its makers' successor, Zensical (MIT, 0.1.8 on 2026-12-24), reads `mkdocs.yml` and a subset of plugins | maintained, pre-1.0 | maintained by the Astro team, pre-1.0 |
| Search | built in, in the browser | built in (Material) | built in, in the browser | built in (Pagefind) |
| Translated docs (a site in Spanish too) | not built in | plugins | basic, built in | built in |
| Windows / Mac tabs on one page | no built-in tabs | content tabs (Material) | needs a theme or shortcode | `<Tabs>` component (MDX pages) |
| Notes and warnings boxes | no (blockquotes) | admonitions | needs a theme or shortcode | asides (`:::note`) |
| What these pages need added | `book.toml` and `SUMMARY.md` (the page list) | `mkdocs.yml` with a `nav` list | a theme, a `+++ title +++` header on each page, `_index.md` per section | a `title:` header on each page, and the pages under `src/content/docs/` |
| GitHub Pages | official example workflow in the mdBook repository | `mkdocs gh-deploy`, or a workflow | `zola build` in a workflow; community actions | `withastro/action` |
| Known users | The Rust Programming Language, many Rust project books | many Python projects | blogs and project sites | Astro's own docs, many JS projects |

## Accessibility, measured (2026-12-29)

The same three pages (`user/index.md`, `user/install-windows.md`, `user/troubleshooting.md`) were built with each generator's default
theme and checked with axe-core 4 in jsdom. jsdom has no layout, so this can't test colour contrast, focus order, keyboard use or a real
screen reader; it does test markup. Zola wasn't built: it has no package in an official registry here, and its accessibility depends on
which theme is chosen.

| | Skip-to-content link | Landmarks (header, nav, main, footer) | axe violations per page | What they are |
|---|---|---|---|---|
| **Starlight** 0.43.4 | yes, "Skip to content" | all four, plus an aside | 1 | two navs with the same name (the "On this page" list, shown twice for mobile and desktop) |
| **Zensical** 0.1.8 | yes | all four | 2 | two navs with the same name; the hidden menu and search toggles sit outside any landmark |
| **MkDocs Material** 9.8.3 | yes | all four | 4 | the search box has **no label** (critical) and its dialog **no name** (serious); plus Zensical's two |
| **mdBook** 0.5.4 | **no** | no header or footer | 4 | the sidebar button uses `aria-label` where it isn't allowed (serious); the search box is labelled only by its placeholder (serious); toolbar parts outside any landmark |

A table on the index page also failed (an empty header cell). That was the draft's own fault and is fixed.

Other facts on the same question:
- Starlight translates its interface into many languages built in, which matters if the docs are ever offered in Spanish.
- Material for MkDocs prints at every build that it reaches end of life on 2027-05-05 and points to Zensical; Zensical is at 0.1.x.

## Things that touch livecap's own rules

- livecap's workflows run only on `v*` tags or by hand (CLAUDE.md, to save Actions minutes). A Pages workflow would follow the same rule,
  or the site would live in its own repository.
- Each generator adds one toolchain to the docs build: a Rust binary (mdBook, Zola), Python through uv (MkDocs, Zensical), or Node through
  fnm and pnpm (Starlight).
- Friends will mostly read install steps that differ between Windows and Mac: tabs exist built in for Material and Starlight; with mdBook
  and Zola the pages stay split by system, as drafted.

## Sources

- Local builds and axe-core checks, 2026-12-29 (scripts not kept)
- crates.io, npm and PyPI package pages for mdbook, @astrojs/starlight, mkdocs, mkdocs-material and zensical (queried 2026-12-29)
- [Material for MkDocs: Zensical announcement and maintenance dates](https://squidfunk.github.io/mkdocs-material/blog/2025/11/05/zensical/)
- [Zola repository (licence, features)](https://github.com/getzola/zola) and [releases](https://github.com/getzola/zola/releases)
- [mdBook on lib.rs (licence)](https://lib.rs/crates/mdbook)
- [Astro: deploy to GitHub Pages](https://docs.astro.build/en/guides/deploy/github)

> **Not checked:** the "known users" row, and the tabs and boxes rows for mdBook and Zola, are from general knowledge, not read today.
