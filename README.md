# OriginKit builder

UI design for OriginKit, an AI website builder. Static HTML/CSS/JS, no build step.

**Developers: start with [PHASE-1.md](PHASE-1.md) (Home + Draft), then [HANDOFF.md](HANDOFF.md).**

## Run

```sh
PORT=4710 node dev-server.mjs
```

Open http://localhost:4710. Pages are dark by default; add `?theme=light` to any page for the light theme.

## Layout

- `/ds/` — design tokens (`tokens.css`), theme switch, dark overrides, flame background
- `/components/` — shared pieces: new-project menu, theme toggle, plugins & skills, skill forms
- `/picker/` — model picker (H3 minimal is the primary)
- `/design-system/` — rendered tokens and components
- Main screens: `/` (home, new user), `/home-projects/`, `/login/`, `/login-split/`, `/draft/`
- Other folders are explorations (home, picker, ext-*, skills-* variants)
