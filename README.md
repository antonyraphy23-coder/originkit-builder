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
| Log in | `/login` | `src/pages/login/` |
| Log in — split | `/login-split` | `src/pages/login-split/` |
| Home — new user | `/` | `src/pages/home/` |
| Home — with projects | `/home-projects` | `src/pages/home-projects/` |
| Draft — blank | `/draft/new` | `src/pages/draft-new/` |
| Draft — editor | `/draft` | `src/pages/draft/` |

### States to review

| State | URL |
|---|---|
| New-user draft | `/draft/new?new` |
| Named draft tab | `/draft/new?t=Landing` |
| A sample project in the editor | `/draft?p=Glimmer%20Vale` |
| Three drafts open in the tab bar | `/home-projects?tabs=3` |
| Project switcher | `/home-projects#projects` · new user `/?new#projects` |
| Near session limit chip | `/?usage=85` |
| Import from GitHub | `/?ghs=connect` · `repos` · `importing` · `error` |

## Layout

```
src/
  pages/<page>/          one folder per screen (page component + its CSS)
  components/<Name>/     shared components (TabBar, Sidebar, Prompt, ModelPicker, Settings, GitHubImport, …)
  styles/tokens.css      design tokens: colours, type, spacing, radius (the contract)
  styles/theme-dark.css  dark overrides (dark is the default)
  lib/                   theme helpers, open-tabs store, app events
  data/                  sample data (projects, agent usage, provider logos)
public/assets/           logo, avatar, brand marks
```

Each page renders a root `<div className="page page-<name>">`, and page CSS is scoped under that class.

## Rules

- **Tokens only.** Colours, type, spacing and radius come from `src/styles/tokens.css`. No new hex values.
- **Elevation.** A control sits at least 2 steps above its surface (e.g. `--bg-3` on `--bg-1`), or 1 step plus a border. Menus and dialogs step their controls up again. Disabled keeps its fill and dims the text, never `opacity`.
- **One font.** IBM Plex Sans 400/500/600.
- **Brand orange** is for the flame and the logo only.
- **Projects save to the cloud.** No "Local" anywhere.
- **Reduced motion** is respected everywhere.

## Not real yet

Search for `ponytail:`. Each marks a stand-in to wire to the backend: sample projects and usage, GitHub connect / repo list / import stages, folder upload, invite codes, plugin connect, help links.
