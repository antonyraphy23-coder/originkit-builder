# OriginKit builder — design handoff

This repo is the **design spec**: plain HTML/CSS/JS screens that behave like the product, plus a design system.
Build it in the real app (Vite + React + Tailwind). Don't copy the markup; copy the tokens, the components' look and the behaviour.

**Phase 1 (build first): [PHASE-1.md](PHASE-1.md) covers the Home and Draft screens.** This file has the rules that apply everywhere.

## Run it

```sh
PORT=4710 node dev-server.mjs     # then open http://localhost:4710
```

No install. `dev-server.mjs` serves the folder with live reload.

## Start here

| What | Where |
|---|---|
| Design system docs | `/design-system/`: tokens, components, files, behaviour (Overview · Usage · Specs tabs) |
| Tokens (the contract) | `/ds/tokens.css`: colours, type, spacing, radius as CSS variables |
| Tailwind theme | `/ds/tailwind.css`: maps the tokens to Tailwind v4 class names |
| Themes | Dark is the default; `?theme=light` for light. Dark colours: `/ds/theme-dark.css` |
| Colour rule | `/design-system/colors/`: the elevation rule (below) |
| Colour audit | `/design-system/audit/`: checks every screen against that rule |

## Final screens

Only these are final. Everything else in the repo (`ext-*`, `picker-*`, `skills-*`, `home-flame*`, `draft-lab`, …) is exploration.

| Screen | URL | States |
|---|---|---|
| Log in | `/login/` | Log in → split screen (fire flare + cross-fade) |
| Log in — split | `/login-split/` | Continue → new-user home |
| Home — new user | `/` | Quick-start buttons, Getting started open (0 of 4) |
| Home — with projects | `/home-projects/` | Open project cards, sort, grid/list, ⌘K search |
| Import from GitHub | `/?ghs=connect` · `repos` · `importing` · `error` | Connect → pick a repo → importing → failed |
| Draft — blank | `/draft/new/` | `?new` = new user |
| Draft — editor | `/draft/` | `?p=<project name>` opens that project |
| Project switcher | any page + `#projects` | `?new#projects` = new user |

Every page is dark by default. Add `?theme=light` for the light version (or use the sun/moon switch on the log-in screens, or Settings › Appearance).

## Components

Each one is a CSS file (looks) and usually a JS file (behaviour) in `/components/`, documented at `/design-system/<name>/`.

| Component | Files | Docs |
|---|---|---|
| Tab bar (Back/Forward, Home, tabs, + menu) | `tab-menu.css/.js` | `/design-system/tab-bar/` |
| Project switcher | `tab-menu.css/.js`, `project-card.css` | `/design-system/project-switcher/` |
| Project card (+ open cards) | `project-card.css` | `/design-system/project-card/` |
| Prompt tray (home prompt + quick-start buttons) | `prompt-tray.css`, `new-menu.js` | Home — new user / with projects |
| Settings (Account · Usage · Appearance) | `settings.css/.js` | Gear on My account / draft rail |
| New project menu | `new-menu.css/.js` | `/design-system/new-project-menu/` |
| Import from GitHub modal | `github-import.css/.js` | `/design-system/new-project-menu/` |
| + menu (attach) | `attach-menu.css/.js` | `/design-system/attach-menu/` |
| Plugins & skills | `extensions.css/.js`, `skill-forms.js` | `/design-system/plugins-skills/` |
| Getting started | `getting-started.css/.js` | `/design-system/getting-started/` |
| Model picker | `/picker/picker-h.css` | `/design-system/model-picker/` |
| Theme toggle / log-in switch | `theme-toggle.*`, `theme-switch.*` | `/design-system/theme-toggle/` |

Sample data lives in `components/projects.js` (`RECENT_PROJECTS`).

### Tab bar notes

- **Open tabs persist** until the user closes them, including on the homes. The prototype keeps them in `sessionStorage` under `ok-open-tabs` as `[{ name, href, thumb, edited }]`. In the app, keep this in app state per account, not per page.
- **Blank drafts** open at `/draft/new/?t=NAME` and projects at `/draft/?p=NAME`. If the name is taken, a new blank draft gets the next free name ("Untitled draft 2").
- **Dividers** are short centred lines (`--border-3`, 16px tall): after Home, between tabs, and after the last tab. They hide next to the active or hovered tab.
- **The + button** shows on every screen, homes included.
- `?tabs=3` fills in three demo tabs for review only. Don't port it.

## Tokens in Tailwind

```css
/* src/index.css */
@import "tailwindcss";
@import "./tokens.css";     /* copy of /ds/tokens.css */
@import "./tailwind.css";   /* copy of /ds/tailwind.css */
```

| Token | Tailwind |
|---|---|
| `--bg-0 … --bg-6`, `--bg-inset` | `bg-surface-0 … bg-surface-6`, `bg-inset` |
| `--surface-shell / panel / overlay` | `bg-shell`, `bg-panel`, `bg-overlay` |
| `--text-1 … --text-4` | `text-fg-1 … text-fg-4` |
| `--border-1 … --border-4` | `border-line-1 … border-line-4` |
| `--success-* / warning / danger / neutral` | `text-success bg-success-bg border-success-border` |
| `--fs-xs … --fs-2xl` | `text-xs … text-2xl` |
| `--r-sm … --r-2xl`, `--r-pill` | `rounded-sm … rounded-2xl`, `rounded-pill` |
| `--space-1 … --space-16` (4px steps) | Tailwind's own scale: `p-1` = 4px, `p-4` = 16px |
| `--font-ui` | `font-sans` (the default) |

On **Tailwind v3**, put the same mapping in `theme.extend` in `tailwind.config.js`, e.g. `colors: { 'surface-0': 'var(--bg-0)', 'fg-1': 'var(--text-1)', … }`.

## Rules to keep

- **Elevation.** A control sits at least 2 steps above its surface (e.g. `surface-3` on `surface-1`), or 1 step plus a border. Pop-overs, menus and dialogs step their controls up again. Disabled keeps its fill and dims the text, never `opacity`.
- **One font.** IBM Plex Sans, 400/500/600. Hero headings 600 with −1.5px tracking.
- **Brand orange** is for the flame and logo only, never for UI.
- **Projects save to the cloud.** No "Local" anywhere.
- **Reduced motion**: no flare, no cross-fade, menus appear without animating.

## What's fake (wire to the real backend)

Search the code for `ponytail:`. Each one marks a stand-in:

- Upload a folder / Join with an invite code: UI and validation only (`new-menu.js`)
- Import from GitHub: Connect sets a session flag instead of OAuth / the GitHub App, the repo list is sample data, and the Importing stages (clone, install, start preview) are timed, then a named blank draft opens in place of the imported project (`github-import.js`). `acme-studio/launch-page` always fails at install to demo the error state (`?ghs=error`). "Ask the agent to fix" passes the log to the draft prompt via `?ask=`
- Attaching a repo or Figma link: link only, no fetch (`attach-menu.js`)
- Plugin "Connect": no OAuth (`extensions.js`)
- Getting started "Connect your agent": completes on click (`getting-started.js`)
- Opening a project in a tab, and the busy spinner: simulated (`tab-menu.js`)
- Agent usage numbers in Settings, the model picker and the near-limit chip: sample data (`settings.js`; `?usage=85` forces the chip)

## Suggested order to build

1. Tokens + Tailwind theme (one PR)
2. Tab bar
3. Project card + projects home
4. Project switcher
5. Draft (blank + editor)
6. Menus: New project, +, Plugins & skills, model picker

Compare each PR against the live screen at the same URL.
