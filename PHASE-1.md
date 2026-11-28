# Phase 1 — Home and Draft

Build these two screens first, in the real app (Vite + React + Tailwind). Everything else (log in, analytics, plugins pages, light theme polish) comes later.

This repo is the spec. Run it next to your app and match it screen by screen:

```sh
PORT=4710 node dev-server.mjs     # spec at http://localhost:4710 (no install)
```

General rules, tokens and the component table are in [HANDOFF.md](HANDOFF.md). The design system is at `/design-system/`.

---

## Build order (one branch / PR each)

| # | PR | What | Spec |
|---|---|---|---|
| 1 | `tokens` | Copy `ds/tokens.css` + `ds/tailwind.css`, IBM Plex Sans (400/500/600), `lucide-react` for icons. Dark by default. | `/design-system/colors/`, `/typography/`, `/spacing/`, `/radius/` |
| 2 | `app-shell` | Tab bar + page grid (tab bar row, sidebar or rail, main panel with rounded top-left corner) | `/design-system/tab-bar/` |
| 3 | `home` | Sidebar, prompt tray, Getting started, project cards | `/`, `/home-projects/` |
| 4 | `home-dialogs` | New project menu, GitHub import, Settings, Help menu, Project switcher | below |
| 5 | `draft` | Rail, canvas bar, preview, chat panel + composer | `/draft/new/`, `/draft/` |

Compare every PR against the spec at the same URL, in dark, at 1512×982 and at a narrow laptop width.

---

## 1 · Home

Two versions of one screen. Same sidebar and prompt; the projects version adds the projects section and a projects list in the sidebar.

| Screen | Spec URL | Who sees it |
|---|---|---|
| Home — new user | `/` | No projects yet. Getting started is open. |
| Home — with projects | `/home-projects/` | Has projects. Getting started collapsed to one row. |

### Parts

| Part | Suggested component | Files to read | Notes |
|---|---|---|---|
| Tab bar | `<TabBar>` | `components/tab-menu.css/.js` | Back / Forward (disabled = dimmer icon, no hover), Home (current on homes), open tabs, +. See **Tabs** below. |
| New project split button + menu | `<NewProjectButton>` | `components/new-menu.css/.js` | Main part focuses the prompt. Chevron menu: Start with a prompt · Upload a folder · Import from GitHub · Join with an invite code. |
| Sidebar nav | `<Sidebar>` | `home-projects/style.css` (`.side`) | Blank draft · Search ⌘K (projects home only) · Components · Plugins & skills · Projects (+ View all). |
| Getting started | `<GettingStarted>` | `components/getting-started.css/.js` | 4 steps. Collapsed row with ring; open card with progress bar, ticks, done steps sink to the bottom, ⋯ › Hide setup. |
| Account row | `<AccountRow>` | `.me-row` in the home CSS | Avatar 7px from left and top; Help (?) and Settings (gear) 5px from right and top. |
| Prompt tray | `<PromptTray>` | `components/prompt-tray.css` | Frosted tray around the prompt; quick buttons under it: Import from GitHub · Upload a folder · Blank draft. |
| Model picker | `<ModelPicker>` | `picker/picker-h.css/.js` | `/design-system/model-picker/`. Footer shows the agent's session usage. |
| Projects section | `<ProjectsGrid>`, `<ProjectCard>` | `components/project-card.css`, `home-projects/app.js` | My projects / Shared with me · search · sort (Last edited, Name, Status) · grid / list. ⌘K scrolls here and focuses search. |

### States to check

| State | Spec URL |
|---|---|
| Near session limit chip above the prompt | `/?usage=85` |
| Three drafts open in the tab bar | `/home-projects/?tabs=3` |
| GitHub import: connect / repos / importing / failed | `/?ghs=connect` · `/?ghs=repos` · `/?ghs=importing` · `/?ghs=error` |
| Project switcher | `/home-projects/#projects` · new user `/?new#projects` |
| Light theme | add `?theme=light` to any URL |

### Dialogs on the home

- **Import from GitHub** (`components/github-import.css/.js`)
  1. Connect: a tall 380px card with Connect GitHub, or paste a public repo link.
  2. Repos: a 440px card with search or paste a link, and Import on each row.
  3. Importing: the project tab appears at once with a spinner, and the card shows Cloning → Installing → Starting preview.
     - *Continue in background* (or Esc) hides the card. The tab stops spinning when the project is ready.
     - If the card is still open at the end, the project opens.
  4. Failed: the failed step in danger colour, the reason, the log tail, then *Ask the agent to fix* · Retry · Cancel.
- **Settings** (`components/settings.css/.js`): Account · Usage (session and weekly limits per connected agent) · Appearance.
- **Help & feedback**: a menu above the ? button (Documentation, What's new, Keyboard shortcuts, Report a bug, Contact support).
- **Project switcher** (`tab-menu.js`): open cards. New users see one card plus a compact empty state.

---

## 2 · Draft

| Screen | Spec URL | Notes |
|---|---|---|
| Draft — blank | `/draft/new/` | Empty preview ("Paste an image to use as a reference"). `?new` = new user. `?t=Name` names the tab. |
| Draft — editor | `/draft/` | A project with a thread and a preview. `?p=<project name>` opens a sample project. |

### Parts

| Part | Suggested component | Files | Notes |
|---|---|---|---|
| Tab bar | `<TabBar>` (same) | `components/tab-menu.*` | Active tab merges into the panel (10px curved feet). Right side: Export · Share · Publish (editor also shows "Up to date"). No GitHub button here; it will live under Export later. |
| Rail | `<EditorRail>` | `draft/style.css` (`.rail`) | Home · Pages · Components · Frames · Layout · Analytics · (bottom) Integrations, divider, Settings. Icons only. |
| Canvas bar | `<CanvasBar>` | `.canvas-bar` | Page picker · Desktop / Tablet / Mobile (icons only) · mode · Split · Full screen · Reload · Open in new tab. |
| Preview | `<Preview>` | `.preview` | iframe of the user's site. Blank state as in `/draft/new/`. |
| Chat panel | `<ChatPanel>` | `.chat` | Tab, New chat, History · thread (agent messages with Copy / View code / Show changes) · composer. |
| Composer | `<Composer>` | `.composer` | Textarea, Attach (+ menu: `components/attach-menu.*`), Components, model button. `?ask=` prefills it (used by "Ask the agent to fix"). |

---

## Tabs (shared by both screens)

- Open tabs persist until closed, including on the homes. In the app, keep them in app state per account. The spec uses `sessionStorage` key `ok-open-tabs`.
- Blank drafts open at `/draft/new/?t=NAME` and projects at `/draft/?p=NAME`. If the name is taken, a new blank draft gets the next free name.
- Short dividers sit after Home, between tabs and after the last tab. They hide next to the active or hovered tab.
- Hovering an inactive tab shows a rounded chip and its × (20px, 5px from the edges). A busy tab shows a spinner in place of ×.
- + shows on every screen.

---

## What's not real yet (wire to the backend)

Search the spec for `ponytail:`. For these two screens:

| Feature | Stand-in |
|---|---|
| Projects list | `components/projects.js` (`RECENT_PROJECTS`) |
| Agent usage | `settings.js` (`AGENT_USAGE`) |
| GitHub connect | Session flag. Use the GitHub App install / OAuth. |
| GitHub repo list | Sample data |
| GitHub import stages | Timed |
| Upload a folder, invite codes | Validation only |
| Getting started "Connect your agent" | Completes on click |
| Help menu links | `#` |

## Done means

- Matches the spec URL side by side in dark (spacing, radius, colours from tokens only; no new hex values).
- Elevation rule holds: controls 2 steps above their surface, or 1 step plus a border. Disabled dims the text, never opacity.
- Keyboard: every control reachable, Esc closes menus and dialogs, focus returns to the button that opened them.
- Reduced motion respected.
