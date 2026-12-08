# OriginKit builder — UI

The OriginKit builder screens as a React + Vite app. Each screen is one page in its own folder; shared pieces are React components styled with the design tokens.

## Run

```sh
npm install
npm run dev        # http://localhost:5173
```

Pages are dark by default. Add `?theme=light` to any URL for the light theme.

## Pages

| Page | Route | Folder |
|---|---|---|
| Splash (app opening / updating) | `/splash` (plays, then fades into Log in; `?hold` stays) | `src/pages/splash/` |
| Log in | `/login` | `src/pages/login/` |
| Log in — split | `/login-split` | `src/pages/login-split/` |
| Log in — with opening (tagline, then the logo, then Log in) | `/login-opening` | `src/pages/login-opening/` |
| Default loader | `/default-loader` | `src/pages/default-loader/` |
| Home — new user | `/` | `src/pages/home/` |
| Home — with projects | `/home-projects` | `src/pages/home-projects/` |
| Draft — blank | `/draft/new` | `src/pages/draft-new/` |
| Draft — editor (layers panel open, rail → Pages toggles it) | `/draft` | `src/pages/draft/` |
| Draft — analytics (rail → chart icon) | `/draft/analytics` | `src/pages/draft-analytics/` |
| Draft — data (rail → database icon): form entries | `/draft/data` | `src/pages/draft-data/` |
| Draft — analytics (rail → chart icon): numbers over a line you pick a day from, that day by the hour, map, pages, sources, technology | `/draft/analytics` | `src/pages/draft-analytics/` |
| Draft — canvas (rail → frame icon): frames side by side, ask Claude about any of them | `/draft/canvas` | `src/pages/draft-canvas/` |
| MCPs & skills: the library over Home, with add your own (an MCP by web address or command; a skill written, linked or uploaded) | `/mcps-skills` | `src/pages/mcps-skills/` |
| Settings — usage / account | `/settings` · `/settings/account` | `src/pages/settings/` |

### States to review

Start at **`/states`**: it lists every state and links to it. `/states/github`, `/states/share` and `/states/publish` are boards that render the real components, one card per state.

| State | URL |
|---|---|
| New-user draft | `/draft/new?new` |
| Named draft tab | `/draft/new?t=Landing` |
| A sample project in the editor (Draft — layers) | `/draft?p=Glimmer%20Vale` |
| Assets popover open (Draft — assets) | `/draft?p=Glimmer%20Vale&assets` |
| Three drafts open in the tab bar | `/home-projects?tabs=3` |
| Project switcher | `/home-projects#projects` · new user `/?new#projects` |
| Near session limit chip | `/?usage=85` |
| Import from GitHub | `/?ghs=connect` · `repos` · `importing` · `error` |
| Share (draft top bar) | `/draft?share` · `=solo` · `inviting` · `menu` · `copied` |
| Publish (draft top bar) | `/draft?publish` · `=first` · `live` · `changes` · `confirm` |
| Push to GitHub (draft top bar) | `/draft?gh=connect` · `form` · `taken` · `pushing` · `pushed` · `changes` · `behind` · `both` · `confirm` |
| Draft with the chat prefilled | `/draft?p=Glimmer%20Vale&ask=Add%20a%20contact%20form` |
| Canvas mode on (Select / Ask / Edit) | `/draft/new?new&mode=select` · `ask` · `edit` |
| Code view open | `/draft?p=Glimmer%20Vale&code` |
| GitHub popover | `/draft?gh=connect` · `form` · `taken` · `pushing` · `pushed` · `changes` · `behind` · `both` · `confirm` |
| Share popover | `/draft?share` · `=solo` · `inviting` · `menu` · `copied` |
| Publish popover | `/draft?publish=first` · `publishing` · `live` · `changes` · `confirm` |
| Assets with no images | `/draft?p=Glimmer%20Vale&assets&empty` |
| Version history (⋯ in the preview bar) · loading · none yet | `/draft?p=Glimmer%20Vale&vh` · `&vh=loading` · `&vh=empty` |
| Version preview window · on Changes | `/draft?p=Glimmer%20Vale&vp` · `&vp-mode=changes` |
| Analytics with no visitors | `/draft/analytics?p=Glimmer%20Vale&empty` |
| Blank draft: other illustrations (options, not chosen) | `/draft/new?art=a` · `b` · `d` |
| Data: an entry open · a form with no entries · no forms at all | `/draft/data?p=Glimmer%20Vale&row=0` · `&form=launch` · `&empty` |

## Layout

```
src/
  pages/<page>/          one folder per screen (page component + its CSS)
  components/<Name>/     shared components (TabBar, Sidebar, Prompt, ModelPicker, Settings, GitHubImport, Layers, Assets, Editor, CodeView, …)
  styles/tokens.css      design tokens: colours, type, spacing, radius (the contract)
  styles/theme-dark.css  dark overrides (dark is the default)
  lib/                   theme helpers, open-tabs store, app events
  data/                  sample data (projects, agent usage, provider logos)
public/assets/           logo, avatar, brand marks
```

`src/pages/lab/` holds design experiments (each folder appears at `/lab/<name>`). They're explorations, not screens to build.

Each page renders a root `<div className="page page-<name>">`, and page CSS is scoped under that class.

## Tailwind

Tailwind v4 is set up with the design tokens as its theme (`src/styles/tailwind.css`). Use it for new work:

| Token | Class |
|---|---|
| `--bg-0 … --bg-6`, `--bg-inset` | `bg-surface-0 … bg-surface-6`, `bg-inset` |
| `--surface-shell / panel / overlay` | `bg-shell`, `bg-panel`, `bg-overlay` |
| `--text-1 … --text-4` | `text-fg-1 … text-fg-4` |
| `--border-1 … --border-4` | `border-line-1 … border-line-4` |
| status | `text-success bg-success-bg border-success-border` (also warning, danger, neutral) |
| `--fs-xs … --fs-2xl` | `text-xs … text-2xl` |
| `--r-sm … --r-2xl`, `--r-pill` | `rounded-sm … rounded-2xl`, `rounded-pill` |
| `--space-1 … --space-16` (4px steps) | Tailwind's own scale: `p-1` = 4px, `p-4` = 16px |

- Only token colours exist; the stock palette (`bg-red-500` …) is switched off on purpose.
- There is no Tailwind reset (preflight), and utilities sit in a lower cascade layer. That means the existing component CSS always wins and nothing on the current screens changed. Moving a component to classes is safe to do one at a time.

## Rules

- **Tokens only.** Colours, type, spacing and radius come from `src/styles/tokens.css`. No new hex values.
- **Elevation.** A control sits at least 2 steps above its surface (e.g. `--bg-3` on `--bg-1`), or 1 step plus a border. Menus and dialogs step their controls up again. Disabled keeps its fill and dims the text, never `opacity`.
- **One font.** Inter 400/500/600, always through `--font-ui`.
- **Brand orange** is for the flame and the logo only.
- **Projects save to the cloud.** No "Local" anywhere.
- **Reduced motion** is respected everywhere.

## Not real yet

Search for `ponytail:`. Each marks a stand-in to wire to the backend: sample projects and usage, GitHub connect / repo list / import stages, folder upload, invite codes, plugin connect, help links.
