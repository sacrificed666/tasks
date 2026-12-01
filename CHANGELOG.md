# 📜 Changelog

All notable changes to Tasks are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html). How versions are cut is described in [docs/releases.md](./docs/releases.md).

## [Unreleased]

## [1.1.1] - 2026-12-01

### Removed

- ⚡ The **Effects** setting and its palette commands: every device gets the full effects, with the drifting aurora, blurred glass, refraction, the pointer light and grain. Reduced motion and reduced transparency in the system still hold the sky still and swap the blur for a solid tint.

## [1.1.0] - 2026-12-01

### Changed

- 🧭 Empty states offer a way forward (NN/g): a search that found nothing offers **Clear search**, and a list that is empty only because of the kind shown says so and offers **Show all tasks**.
- 📝 Creating a project with no name no longer greys out **Create**: the save marks the field, says what is missing under it and keeps the focus there.
- 🎚️ The pill of the segmented controls and of the tab bar slides by `translate` instead of moving its edges, so the move never touches the layout.
- 👆 Tag and project chips reach a little further on touch screens, and focus stops clear of the tab bar at the foot of the phone screen.
- 🔤 The search, the composer and the palette show an ellipsis in their placeholders, as fields that wait for typing.
- 👆 A tap acts at once: `touch-action: manipulation` drops the double-tap zoom delay, and the press light marks a tap instead of the grey flash.
- 📰 Headings break into even lines and paragraphs keep their last word company (`text-wrap: balance` and `pretty`), and the copy uses typographic apostrophes (’) in every language.
- 🔎 The sort menu also picks which tasks a list shows: all, with a due date, without one, with subtasks, notes or tags, or repeating; the choice is remembered, and the trigger names it in the chosen look while it narrows the list.
- ⚙️ Settings read as rows, as in the DevOps platform: glass, effects and language have their name and hint on the left and the control on the right; effects and language sit under General, and the language is one capsule with its flag that opens the list.
- 📱 On phones a task's chips sit right under its title instead of halfway down the row.
- 👆 Subtask checkboxes grow to 24 px on touch screens, so a finger hits them.
- 🖱️ Rows, buttons and options that light up under a mouse take a soft tint of the accent instead of grey.
- 📊 The overview's Overdue, Due today and Important tiles take their colour while they hold a count, so what needs a look stands out; at zero they stay plain.
- 📴 The offline badge has a fine amber edge like the other tinted marks.
- 🎯 Everything chosen wears one look, a soft fill and a fine edge of the accent with its words in the accent: the open list, a picked tag, due date, repeat, menu choice, palette row and emoji, the settings and the gliding indicator of every segmented control.
- 🚦 CI skips the build, the browser tests and the image when only the docs change, cancels older runs of `development` and installs quicker; the hourly monitor checks out only its check and skips the weekly Lighthouse run, and a release build of the image starts from the layers CI already built.
- ⬆️ Every package on its latest version: React 19.3.1, Redux Toolkit 2.16, Vite 8.4, Vitest 5.1, jsdom 31, jest-dom 8, Node types 26, Playwright 1.65, axe 4.14, oxlint 1.96 and oxfmt 0.81 (the code is formatted again with it); `workbox-build` now uses glob 14, which closes four moderate advisories in the build tools.
- 💡 Glass carries a soft light of the accent in its top corner, and its rim takes the accent under a mouse; a press on a button sends a ring of light from the finger, as in Finance.
- 🌊 Motion is calm: the spring and bounce curves are gone, so presses, indicators and rows ease into place without overshooting.
- 📱 On the narrowest phones the list header keeps its name on one line beside a smaller mark.
- 🔗 Finance shares the common files too: `make shared`, `make shared-sync` and the weekly check cover all four apps, and the live check also reads a health check with a query, such as `/healthz?db=1`.

### Fixed

- ♿ The list and project counters and the palette's shortcut are named the way they read, such as "Today 3" and "Command palette ⌘K", so voice control finds them by what is on screen.
- 🎨 Overdue dates, accent words such as "Tomorrow" and the words of a task marked important reach a 4.5:1 contrast on their chips in both appearances, also on a selected row behind an open task.
- 🌗 The saved appearance is on from the first frame: the page no longer fades in from the system one, which left the sort menu's words dark on the dark theme for a moment on slow devices.

## [1.0.0] - 2026-10-15

The first release.

### Added

- 📚 Smart lists for all tasks, today, upcoming, important and completed tasks, with counters and a badge on the installed app.
- 📁 Projects with colours, emoji icons picked from a grid or typed in the name, their own pages and progress, and an undoable delete.
- ✍️ Quick add that understands dates, repeats, projects and importance in the title, in all ten languages.
- 🔁 Repeating tasks, subtasks with a progress chip, notes, a calendar and drag and drop between lists and projects.
- 🏷️ Tags on every task, picked or created with the **#** chip or typed as `#word`, with a tag cloud in the sidebar and in search.
- ↩️ Undo and redo for the last 50 changes, a context menu, a command palette and keyboard shortcuts for almost everything.
- 🎨 Light, dark and automatic themes, ten accents, six backgrounds, clear or tinted glass and full or reduced effects (reduced by default outside Apple devices).
- 📱 A phone layout with a tab bar, swipes on rows and between lists and projects, haptics and a Back button that closes sheets.
- 💾 Autosave with a request for persistent storage and a backup offer when saving fails, sync between tabs, validated JSON import and export, offline mode, app shortcuts, a share target and update prompts.
- 🌍 Ten languages: English, Ukrainian, Czech, German, Spanish, French, Italian, Dutch, Polish and Portuguese, loaded on demand.
- ♿ WCAG AA support: full keyboard control, landmarks, live regions, forced colours, reduced motion and reduced transparency.
- 🖨️ Printed lists that read as a clean checklist on white paper in any appearance.
- 🛡️ A strict Content Security Policy with Trusted Types, validated imports and flags served by the app itself.
- 🧪 Unit tests, end-to-end tests on the production build in Chrome and Safari's WebKit, visual tests, axe checks and a Lighthouse budget in CI, with deployment to GitHub Pages at tasks.sacrificed.me.
- 🔎 A light and a dark browser colour before the app loads, plus robots rules and a sitemap generated from the site address.
- 🐳 Docker images for development, staging and production: a multi-stage Dockerfile, a Compose overlay per environment and an unprivileged nginx with security headers and caching, a read-only file system and resource limits in staging and production; every release also publishes the production image to GitHub Packages for amd64 and arm64 with provenance and an SBOM.
- 📡 A `security.txt` for private reports and a monitor that checks the live site every hour and its Lighthouse scores every week.
- 🪝 Git hooks and CI checks for formatting, one-line comments, em and en dashes, Conventional Commits and pull request titles.
- 🛠️ A Makefile with a coloured, grouped `make help`: setup that creates `.env` from `.env.example`, the dev server, checks, end-to-end tests, every Docker environment and a sync of the files the three apps share.

[Unreleased]: https://github.com/sacrificed666/tasks/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/sacrificed666/tasks/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/sacrificed666/tasks/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/sacrificed666/tasks/releases/tag/v1.0.0
