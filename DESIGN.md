# OriginKit Builder: Style Reference

**Two looks.** The app is moving to **the OriginKit look** (the section of that name below: the builder UI prototype's
greys, Inter, 6px buttons outlined by a shadow). New UI is built in it, and a component you touch moves to it. The
rest of this file began as Ranobi's ("quiet graphite workspace"), which the surfaces not moved yet still draw.

**Ranobi's theme:** dark · **Source:** Ranobi Figma file (`7lfZzTe3SIs0CSiWLmEToy`: workspace sidebar, project grid and list,
menus, workspace switcher, invite / create-workspace / settings / delete dialogs, empty state)

This is the design system for the **app chrome** (home, templates, editor panels, data page,
integrations, dialogs, and the template studio). Forms that users build keep their own theme (`packages/form-renderer/src/theme-tokens.ts`)
on the editor canvas, the public `/f` page and the studio preview — don't restyle them with these rules.

Last brought in line with the code: 30 Nov 2026 (the OriginKit look on Home and the project view). When you add or change
a component, add or fix its entry here in the same commit.

**Start every new design from "The base: the MCPs & skills modal"** (the next section, the owner's call, 8 Dec 2026).
Where it and an older line below disagree on a colour, a field, a switch or a button, it holds for new work.

## The base: the MCPs & skills modal

The MCPs & skills library ("No box" on the Canvas; `src/components/McpsSkills/sidebar.css` and `dialog.css`, at
`/mcps-skills`) is the reference for every new screen, modal and dialog: its greys, its fields, its switcher, its toggle
and its buttons. Copy its values from the tables here, or its classes from those two files; don't invent a new grey.

**The idea in one line:** quiet, dark and flat. The overlay's card is the darkest grey, what you type into and choose from
sits one step lighter with **no line until you're in it**, the picked option and the buttons are lighter still, and the
one white thing is the button that does the job.

### Layers, back to front

| Layer | Fill | Edge | Notes |
|---|---|---|---|
| Scrim behind a modal | `rgb(0 0 0 / .6)`; a dialog over a modal `rgb(0 0 0 / .7)` | none | fades in 150ms |
| Big modal (library frame) | `--surface-overlay` (`--bg-2` #242426) | `inset 0 0 0 1px var(--border-3)` drawn over its content, radius `--r-2xl` 18 | drop `0 32px 90px rgb(0 0 0 / .6)` |
| Its sidebar | `--bg-0` #131314 | `border-right: 1px solid var(--border-1)` | rows: none → hover `--bg-2` → current `--bg-3`, 34 tall, radius `--r-md` 10 |
| Dialog card (a form over the modal) | `--bg-0` #131314 | `inset 0 0 0 1px rgb(255 255 255 / .04)` | drop `0 2px 6px rgb(0 0 0 / .5), 0 32px 80px -8px rgb(0 0 0 / .8)`; 520 wide, padding 24, radius 18 |
| Field, segmented track, drop zone, file row (in a dialog) | `--bg-1` #1E1E1F | **none** | hover `--bg-2`; focused `--bg-2` + `inset 0 0 0 1px var(--field-border-focus)` (#4E4E51) |
| Picked segment, tile on a field | `--bg-4` #2F2F31 | none | |
| Quiet card / facts list in the modal | `--bg-1` | `inset 0 0 0 1px var(--border-1)`, rows split by `--border-2`, radius `--r-xl` 16 | rows 48 tall, 14 side padding |
| Menu (Add ▾) | `--bg-3` #29292B | `--edge` + `0 16px 40px rgb(0 0 0 / .55)`, radius `--r-xl` | rows hover `--bg-5` |
| Tooltip | `--bg-2` | `inset 0 0 0 1px var(--border-3)` + `0 6px 16px rgb(0 0 0 / .4)` | 12px 500, shows after 200ms |
| Toast | `--bg-3` | `--edge` + `0 12px 32px rgb(0 0 0 / .5)`, radius `--r-xl` | its button `--bg-5`, hover `--bg-6` |

`--edge` is `inset 0 0 0 1px rgb(255 255 255 / .18)`: the line round a button, a pressed tab and a menu in the modal.

### Text

| Use | Colour |
|---|---|
| Titles, labels, values, typed text | `--text-1` #EBEBEB |
| Body, sidebar rows, quiet buttons | `--text-2` #D3D3D5 |
| Help under a field, a dialog's subtitle, unpicked segments, the close ✕ (in a dialog) | `--hint` #A0A1A6 |
| Meta, counts, section labels, descriptions in rows | `--text-3` #8A8C90 |
| Placeholder | #8E8F94 |
| Off, disabled | `--text-4` #77777A |

Type is Inter (InterVariable) 13.5/20 at -0.15px; labels 13.5 500; help and counts 12.5/18; a dialog title 18/24 600 at
-0.3px; the modal's page title 24/30 500 at -0.4px; a sidebar heading 15 500, its group labels 12 500 `--text-3`.

### Controls

| Control | Rest | Hover | On / pressed | Size |
|---|---|---|---|---|
| **Field** (input, textarea) in a dialog | `--bg-1`, no line, placeholder #8E8F94 | `--bg-2` | focus: `--bg-2` + 1px `--field-border-focus`; error: `--danger-fg` 8% over `--bg-1` + 1px `--danger-fg` | 40 tall (44 on a phone, 16px text), padding 10 × 12, radius 10 |
| **Segmented switcher** in a dialog | track `--bg-1`, 2px padding, no line; labels `--hint` | label `--text-1` | a `--bg-4` thumb slides under it (clip-path, 200ms `cubic-bezier(.32,.72,0,1)`), label `--text-1` | 40 tall (44 on a phone), segments 36, radius 8 inside 10 |
| **Tabs / segmented in the modal** | track `--bg-inset` + `inset 0 0 0 1px var(--border-3)`; tabs none, `--text-2` (segments `--text-3`) | `--bg-4`, `--text-1` | `--bg-5` + `--edge` (or `inset 0 0 0 1px var(--border-4)`), `--text-1` | 30–32 tall |
| **Toggle switch** | track #0A0A0A + `inset 0 0 0 1px var(--border-4)`, knob `--text-4` | | track `--action-bg` #F2F2F2, no line; knob `--action-fg` #141414, slides 12px (180ms `--soft`) | 28 × 16, knob 12; hit area 52 × 40 |
| **Button** in the modal | none + `--edge`, `--text-1` | `--bg-4` | primary `--bg-5`, hover `--bg-6` | 30 tall, padding 0 12, radius 10, 13.5 500 |
| **Button** in a dialog | `--bg-3`, no line | `--bg-5` | | 36 tall, padding 0 14 |
| **Quiet button** | none, `--hint` (dialog) / `--text-2` (modal) | `--bg-3` / `--bg-4`, `--text-1` | | as above |
| **The action** (Add, Save, Connect) | `--action-bg` #F2F2F2, `--action-fg` #141414 | `--action-bg-hover` #FFFFFF | not ready yet: #8E8F93 (hover #9C9DA1), same words; never faded with opacity | as its row |
| **Icon button** ✕ / + | none, `--text-3` (`--hint` in a dialog) | `--bg-4` (`--bg-3` in a dialog; `--bg-6` on a lit row), `--text-1` | done: `--success-fg` | 30 × 30 (44 on a phone) |
| **Search** | words only, `--text-3` | `--bg-4` at 55% | focused or filled: `--bg-4`, grows to its slot's width | 32 tall |
| **Logo tile** | `--bg-4` + `inset 0 0 0 1px var(--border-3)` (in a sidebar row: no fill, no line) | | | 32, radius 8 |
| **Row in a grid** | none | `--bg-4`, its description to `--text-2` | | 58 tall, radius 12 |

Focus is a 1px outline in `--text-3` (`--text-2` in a dialog), 2px off the control: quiet, never a thick ring.

### Status

Coloured words, never a bright fill: `--success-fg` #5CC98A, `--warning-fg` #E8B04A, `--danger-fg` #F0716B. A result
line sits on its wash (`--success-bg` / `--danger-bg`, 14%); a new row flashes `--success-bg` once (2.4s). A status in a
row is a quiet line of text, not a chip.

### Motion

Scrim fades 150ms; a modal or dialog rises from `scale(.96)` with opacity in 250ms on `--soft`
(`cubic-bezier(.22, 1, .36, 1)`); a menu in 150ms from its corner; fills, lines and text ease 150ms. On a phone a dialog
is a sheet from the bottom edge (300ms, radius 18 on top only). Under reduced motion nothing animates.

### Rules it follows

- **Flat, not outlined**: in a dialog, fields, the switcher and buttons are fills with no line; the line appears only on
  focus. A line round a whole box is an inset shadow, never a border.
- **Each layer one step from the next**: card `--bg-0` → controls `--bg-1` → picked and buttons `--bg-3`/`--bg-4` → hover
  one step up again.
- **One white thing**: only the action button is `--action-bg`. Nothing else is white or near it.
- **One column, one left edge** in a dialog: label, control and help line all start on it; every control is the same width,
  height and fill; 8 between a label and its control, 20 between fields, 24 before the footer.
- **Dividers stop where the content does**: inside a card they split rows, never run into the modal's edge.

## The OriginKit look

Read this before you build or change any chrome in OriginKit Builder. It's the builder UI prototype's look
(antonyraphy23-coder/originkit-builder, `src/styles/tokens.css`), Home's since 28 Nov 2026 and the project view's since 30
Nov 2026 (the owner's calls). **Which line holds**: a component's own entry under Components gives its sizes; where an
older line in Colors, Typography, Spacing & shape or Motion disagrees with this section, this section holds. Those older
sections are Ranobi's, kept for the surfaces not ported yet and for the role names the port runs on. The
`originkit-ui` skill (`.claude/skills/originkit-ui/SKILL.md`) is how to build new UI in this look or move an old component
to it; its `audit.mjs` finds what's still old.

### Which tokens a surface takes

**One set of colours everywhere** (the owner's call, 2 Dec 2026, as the prototype has it): `.dark, [data-look="project"]`
in theme.css points the chrome's roles at the `home-*` greys, so a role (`bg-popup`, `text-fog`) and its `home-*` token
give the same grey on Home, in a project's tab and in every menu, tooltip, dialog and toast.

| Where it's drawn | What else it gets | Write |
|---|---|---|
| Inside a project's tab (`TabPane look="project"`), its menus, tooltips and popovers too | `[data-look="project"]` sets Inter at -0.15px | Roles or `home-*` |
| Home's shell, the tab strip, the top bar, the status bar, Splash, Log in | Nothing sets the type there | `home-*`, and `font-home tracking-normal` where nothing above sets it |
| An app-level dialog | `<Dialog look="home">` (Settings) | `home-*` inside it |
| A page over Home (Plugins and skills) | It sets `data-look="project"` on itself, for the type | Either |

Menus and tooltips opened on Home portal to `body`, so they keep the old look's tracking and features. A role worked out
from another on `:root` or `.dark` would keep the older colour, so the shared block says each one again (30 Nov 2026: the
publish fill, a text file's icon, code, popovers, the sidebar…); a new one is said there too, and `audit.mjs`
(`unmapped`) finds any that isn't. `--focus-ring` is `home-fg-3`, since `home-line-4` is too faint to find. `tooltip` and
`hover` are values of their own.

**Ported**: Splash, Log in, Home (sidebar, hero, sheet, status bar), the tab strip, the top bar, the rail, the Layers card,
Code's tree, the canvas bar, the chat's header and composer, the model picker, the blank draft, Add page, Assets, Settings,
the Plugins and skills page, the Notification center, the command menu (⌘K), the project switcher, the full preview's bar, Analytics, the Canvas (its bar, boards panel, nodes, popovers, dialogs, Controls and Select from canvas), the Database view (its
forms list, toolbar, chips, panels, grid, selection bar, foot, entry panel and notices), Try variations, the version preview and
its version screens on the Canvas, the rows on the prompt input's tab and their hover cards, and the preview bars' notes. Inside a
project's tab `ui/Menu` (rows 13.5, glyphs 1.6), `ui/Dialog` and `ui/Segmented` take
the look too. **Colours and font only** (by role; sizes, radii and layout still Ranobi's): chat turns, the
Select / Ask / Edit bars, the catalog, Site settings, the Database view's dialogs, and the Share, Publish,
Export, Sync and GitHub popovers and Version history. **Not ported**: the Plugins and skills dialog, Home's
dialogs and account popovers, Home's menus and tooltips, toasts, the update popover. Porting one
moves it here and updates its entry, in the same change.

### Surfaces: the elevation ladder

A thing on a surface sits **two steps over it, or one step and a line**, never on the same step.

| Surface | Fill | Its controls | Their hover | Its lines |
|---|---|---|---|---|
| Shell: the window, sidebar, tab strip, chat dock | `home-0` | `home-3` (a quiet row: none, hover `home-2`, on `home-3`) | `home-4` | `home-line-1`, `home-line-2` |
| Panel: the project's panel, the prompt | `home-1` | `home-3` | `home-4` | `home-line-1` (rules), `home-line-2` (edge) |
| Overlay: menu, popover, dialog, picker, the Layers card | `home-2` + its ring ("Lines and outlines") | `home-5`; a lit row `home-4`, what's on it `home-6` | `home-6`; a row `home-4` | "Lines and outlines" |
| Well: a picture, a list card, a field's inside | `home-inset`, or `home-1` on an overlay | none | none | `home-line-1` |
| Behind the fire: Splash, Log in, Home's panel | `home-panel` / `home-dim` | `home-glass`, a 10px blur, an inset `home-line-3` edge | `home-glass-hover` | none |

Brand orange is the flame's, the logo's and the account disc's; `agent` (the same amber) marks Claude at work. Status is a dark wash with coloured words (`home-success-wash` under
`home-success`, `home-warning-wash` under `home-warning`), never a bright fill. Red is for destructive and errors
(`home-danger`, and the one red everywhere: `destructive` and `danger-ink` are it too).

### Lines and outlines

**A line round a whole box is a shadow. A line on one side, a dashed line and a typing field's line are borders** (the
owner's call, 30 Nov 2026). A shadow ring is inside the box, so it adds nothing to the size, follows any radius, and eases
with the fill. Take the first row that fits:

| The line | Draw it with | Why |
|---|---|---|
| A typing field's edge (input, textarea, select, the composer) | a border: `border-home-line-2` on the shell or a panel, `-3` on an overlay; focused, the next line up | Focus is said by that border alone (`focus-visible:` / `focus-within:` a step up) |
| A dashed or dotted edge (a drop zone, a group) | a border: `border border-dashed border-home-line-4`, `home-fg-3` hovered | A shadow can't be dashed |
| An edge with a side missing (the tab in front, the projects sheet) | a border: `border border-b-0 border-home-line-2` | A ring has every side |
| A radio's or checkbox's own mark | a border: `border-[1.5px] border-home-line-3`, on `border-home-action` | It's a drawing of a circle: the same 1.5 on, its dot inside |
| A divider between blocks or under a list | a border on that side (`border-b`), or a 1px strip where it stops short or is laid over something (`before:h-px`, `after:w-px`). `home-line-1` on the shell or a panel and between panes, `-3` in a panel card, `-2` in a popover or dialog | One side only |
| A bar's rule, inside a fixed height (a header, the canvas bar) | an inset shadow: `shadow-[inset_0_-1px_0_0_var(--color-home-line-1)]` (`-2` on an overlay) | A border would take 1px of the height |
| **A button**, a tab, a chip or pill, a segmented track (`ui/Switch` draws its own) | `shadow-edge`; hovered, open or primary `shadow-edge-strong`; on an overlay `shadow-edge-overlay` throughout, only the fill changing. A line that shows only on hover is `shadow-edge` (`shadow-edge-overlay` on an overlay). A status pill (success, warning) is a wash with no line | See-through white suits whatever grey it's on |
| A popover, menu, tooltip or dialog | its own, never set by hand: `ui/Dialog` and `DialogPopover` draw `shadow-popup`, `ui/Menu` `shadow-overlay`, `ui/Tooltip` `shadow-tooltip`; a Home dialog (`look="home"`) and the model picker have a `home-line-3` ring over what's in them (`RING_OVER`, ui/lines.ts), as a rail reaches their edge; a database menu or bar `shadow-float-ring` / `shadow-select-list-ring` | The ring and the drop are one shadow |
| A panel or card of **one** grey (the Layers, Code and boards cards: `PANEL_CARD`) | on `home-2` `shadow-edge-strong`; on `home-1` (Getting started) `shadow-edge`; a well (`home-inset`, a list card) `shadow-[inset_0_0_0_1px_var(--color-home-line-1)]` | As a button's |
| A box whose edge runs over **several** greys or a picture (the app's panel, over the preview and the chat) | a solid ring: `shadow-[inset_0_0_0_1px_var(--color-home-line-2)]` | See-through white would change shade where the grey does: white/8 is #303031 on `home-1` and #262627 on `home-0` |
| A picture's, a swatch's or a face's edge | `shadow-[inset_0_0_0_1px_var(--color-swatch-edge)]` over it | It's on a picture |

- **Draw the ring over what's in the box** when something in it reaches the edge (a row, a picture, the flame): on
  `after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit]`, and the box clips. A 1px `p-px` keeps what's
  in it clear of the line.
- **Ease it with the fill**: `transition-[background-color,box-shadow,color] duration-150 motion-reduce:transition-none`. A
  `transition-colors` leaves the ring to jump.
- **Never both** a border and a ring on one box, and never a `border border-transparent` to hold room for a hover's line.
- A rule under a panel card's header stops 14 from its sides (a strip), the rail's 10; one under a list in it is the list's own
  `border-b`, as wide as its rows. Which side of a button gets 2px less, and its base padding: "Sizes" and the Button entry.
- **Still a border, to change when you next touch them**: Home's project cards and Beta pill, the Plugins page's tiles and list card, Import from GitHub's list, a sent bubble
  and the database view's cards and tiles. Change one as the skill's section 3 says.

### Outline tab

**No button lies on a picture or a page** (the owner's call, 1 Dec 2026: dark squares over them looked bad). The line round
it leaves its edge, goes round the action and comes back, as a project's tab does. One path (`ui/outline.ts`, its line and
ground `ui/Outline.tsx`), so a line and its tab never come apart, drawn with the same commands open and shut: `d` (and a
cut's `clip-path`) eases 200ms `ease-out-soft`, the glyph fades 150ms, still under reduced motion. The action's button is
`home-fg-2`, a `home-4` fill and `home-fg-1` hovered, `home-5` pressed, its tooltip clear of the picture.

| Where | The room | Its button |
|---|---|---|
| The image viewer, always there | a tab over the top right, 36 tall, `home-1` in a 1px `home-line-4`, corners and foot 12, the picture's own top right square; 66 wide for two, 36 for one | 28 × 28, 4 in all round, 2 apart |
| A frame on the canvas, hovered or selected (no title bar that far out) | a tab 32 × 26, `home-2`, corners and foot 8, on screen at any zoom, down to 20 tall (its glyph 13) where its group's line is nearer than 29. The whole tab and 4 of the frame under it keep it open, and it stays 160ms after the pointer leaves. Hovered the line is 1px `home-line-4`; selected it's the selection's own 2px, all round | 26 × 22 (16 in the shortest) |
| A frame under the board's top or with less than the tab and 2 over it (`frameTabPlace`) | the corner cut 30 × 30, from the board's top when its own is past it: the page is clipped, so the board shows | 26 × 26 |
| A small picture, hovered or its action focused (`CutCorner`): one sent in the chat, one attached | the corner cut, 32 at a sent one's bottom right, 21 at an attached one's top right; a 1px white/14 line over the picture's edge | the cut less 3 |
| A catalog card | none: its name's row has room | 24 × 24 at the row's end |

Nothing eases on the canvas while the board pans or zooms or a box is dragged or resized (canvas.css): the line would trail.

### Add menu

**The chat's box** has three tools (the owner's call, 2 Dec 2026), 28px rounds as the prototype draws them:

- **+** ("Add to the message"; `AddTool` in `chat/Composer.tsx`): a 208 `ui/Menu`, as the mode picker's. **Add assets**
  (the paperclip, upright) opens the file picker; **Add context** (its hint "@") closes the menu, puts the focus in the
  box with an **@** at the caret (a space ahead of it after a word; none while one is already being typed, `atSignFor`)
  and so opens the **@ mention menu** over the box; it can't be used while dictation listens. In a project with a canvas
  a third row, **Select from canvas**, opens its picker.
- **Add from OriginKit** (the prototype's grid and plus, ⌘I in its tooltip): opens the OriginKit picker, lit while it's
  open, focus back on it after.
- The **mode picker** ("Mode picker").

**Home's prompt box** has two, 32px rounds 4 apart as the prototype's (the owner's call, 2 Dec 2026, in place of the one
+ and its Add context list): there's no project yet, so no @ menu to go to and no mode. Their 16px glyphs (stroke 1.75)
are `home-fg-2`, `home-fg-1` on a `home-3` fill hovered; `home-fg-4` with no hover while the project is made.

- **Attach files** (the paperclip, upright): opens the file picker.
- **Add from OriginKit** (the grid and plus): opens the OriginKit picker, lit while it's open, focus back on it after;
  its picks are chips in the box.

The Ask bars' line keeps its own two-row + (`PlusMenu`).

### Words and glyphs

**Inter 4.1 from rsms.me** (`font-home`, the family `InterVariable`) at 400, 500 and 600, tracked **-0.15px** (the
owner's call, 30 Nov 2026; the prototype took Inter too, 2 Dec 2026). Its files are `packages/ui/src/fonts/inter/`
(upright and italic, OFL), never the Google Fonts build; it picks its optical size by the text's own, and keeps its own
OpenType features. `.font-home` and a project's tab set the tracking and mean it by `tracking-normal`, so write that (or
nothing) and never `tracking-[0]`: the old look's body is -0.015em, which leaks into anything that doesn't say so. Code
(`font-mono`, `pre`, `code`) has none. A title's own tracking (below) stands. `font-semibold` is 590 here, so 600 is
`font-[600]`. Sentence case.

| Role | Size / line, weight | Colour |
|---|---|---|
| Wordmark (Splash, Log in) | 44, 600 | `home-fg-1` |
| Home's question; a full screen's title | 34/40, −1.5px; 28/39.2 600, −1.5px | `home-fg-1` |
| A page's title | 24/30, 500 | `home-fg-1` |
| A nav row, the prompt, a message | 15/20 (the prompt 15/22, a message 15/21.75), 400 | `home-fg-2`; on, `home-fg-1` |
| A control, a tree row, a window tab, a dialog's body | 13.5/18 in a button, 13.5/20 in a row or a window tab (the owner's call, 2 Dec 2026: 15 read too big in the strip), 400 (500 to name or to act) | `home-fg-1` / `home-fg-2` |
| A small button in a list row | 12.5/16, 500 | `home-fg-1` |
| Meta, a label, the status bar | 12/16 to 12/18 (the status bar 12/16.8), 400; a group's label 500 | `home-fg-3`; quieter `home-fg-4` |
| A nav group's label on the Plugins page | 11/11, 500, 0.66px, uppercase (nowhere else) | `home-fg-3` |
| A path or an address | 12 mono | `home-fg-4` |

Glyphs are lucide's, sized by where they sit: 14 in a tree row or a card's header, 16 in a button, 17 in a sidebar row or a
28px round button, 18 on the rail and in a palette's search. Stroke **1.6** on lucide's own 24 grid (`stroke-[1.6]`) in ported UI; `Icon`'s 1.25 in
what isn't ported. A glyph is a step quieter than its words (`home-fg-3` beside `home-fg-2`) and follows them on hover.

### Sizes

- **Corners**: the prototype's scale ("Corners", below).
- **Heights**: 22 a row's ⋯ or a count pill; 26 a card header's icon button; **28** a tree row, a list row's small button on a page (12.5), a chat's
  or tab's inner piece, the status bar; **30** a bar button, a button in a dialog's row (13.5), a strip icon button, a chat tab; **32** a
  field, a canvas-bar control, a composer tool; **34** a composer row, a Settings rail button; **36** a sidebar or rail row;
  40 a popover's field or pick row; **44** the strip and a dialog's header; **48** a panel's header and the canvas bar.
- **Gaps**: 4 between icon buttons, 6 between bar buttons, 8 between a glyph and its words, 10 in a sidebar row. A panel sits
  8 in from the window.
- **Sidebar**: 260 wide (the owner's call, 1 Dec 2026; the prototype's is 284), 8 (0.5rem) at its sides, and every container's content **9.75** in from there (an
  outline is a shadow, so it takes none of it), so everything shares one line at each side, 17.75 from the sidebar's edge.
- **Line up what's seen, not its box**: a trailing glyph button is pulled out until the glyph itself is on the line (the gear
  9.75 from the right), and a button with an icon has 2px less padding on the icon's side (`button-pad`, `ui/optical.ts`).

### Corners

The builder prototype's scale, the whole app's (the owner's call, 2 Dec 2026: "match current prototype"; the prototype's
"Softer corners", 30 Nov 2026). **This holds over any radius a component entry in this file says**: older numbers there are
what it was before.

| Class | px | The prototype's | For |
|---|---|---|---|
| `rounded-tag` | 4 | | a mark, not pressed or barely: a key cap, a thumbnail or swatch, a checkbox, inline code, a part under 18 tall |
| `rounded-chip` | 8 | `--r-sm` | a small button inside a row or a field (a row's ⋯, a tab chip's ✕, an effort chip), a 32px glyph tile |
| `rounded-control` | 10 | `--r-md` | what's pressed: a button, icon button, nav or tree row, menu item, a tab's top, a tooltip |
| `rounded-field` | 12 | `--r-lg` | what's typed in (a dialog's or page's field), a segmented track, a 40px picker row, a plugin's row, a view's list, Home's panel, Log in's panel and buttons |
| `rounded-frame` | 14 | 14 | a project's panel with Layers, the canvas's boards or the forms list open, that card, a project's thumbnail, Home's projects sheet |
| `rounded-surface` | 16 | `--r-xl` | what holds things: a card, panel, popover, menu, banner, a sent message, a project's panel with no card open |
| `rounded-dialog` | 18 | `--r-2xl` | a modal dialog, the command menu and the project switcher among them |
| `rounded-composer` | 22 | 22 | a prompt box: Home's (its tray 26, 4 more) and the Claude panel's, and a question's card in its place |
| `rounded-full` | round | `--r-pill` | Send and the microphone, a prompt box's tools and model picker, a face, a dot, a switch, a badge or count, an attachment's chip, Home's sidebar's bell, gear and account row |

- **No pill buttons or pill fields** outside a prompt box: a button or a search box with words is `rounded-control`.
- **A part inside another is concentric** where the prototype's is: its radius is the outer one less the space between them
  (a menu's 16 less 6 is its rows' 10). Off the scale, write it from the token:
  `rounded-[calc(var(--radius-surface)-6px)]` (a tooltip's picture), `rounded-[calc(var(--radius-control)+2px)]` (a track 2
  round its controls).
- The Mac window's corner is the one place a control isn't 10: the top bar's last button has its top right corner at 8.
- Never a number: the sizes are `--radius-*` in `theme.css`, so one change reaches everything. 1 and 2px stay for a line's
  or a square mark's softened end. `audit.mjs` fails on any other.
- Not the app's chrome, so not on this scale: the founder's site and its previews, the swatches that draw a design, and
  drawings (an SVG's `rx`), and a tab's two feet, which are as big as the 10 between the tab and the panel.

### States

| | Rest | Hover | On / open | Can't be used |
|---|---|---|---|---|
| Quiet row or nav | no fill, `home-fg-2` | `home-2`, `home-fg-1` | `home-3`, `home-fg-1` | `home-fg-4`, no hover |
| Tree row, on the card | no fill, `home-fg-2` | `home-4` | `home-5`, `home-fg-1` | `home-fg-4` |
| Icon button, on the shell | `home-fg-3` (Back, Forward and Home `home-fg-4`) | `home-2` / `home-3`, a step brighter | `home-3`, `home-fg-1` | `home-line-4`, no fill, no pointer, `aria-disabled` |
| Icon button, 28 round in the sidebar | `home-fg-2` | `home-5`, `home-fg-1` | as hovered | not used |
| Outline button | `home-1` (one step over the shell, and the ring), `home-fg-1`, `shadow-edge` | `home-3`, `shadow-edge-strong` | as hovered | same fill, words `home-fg-4`, its reason in a tooltip |
| Primary (Publish) | white `home-action`, 500 `home-action-fg`, no edge | `home-action-hover` | as hovered | same fill, words `home-fg-4` |
| Overlay button | no fill or `home-5`, `shadow-edge-overlay` | `home-4` / `home-6` | as hovered | words `home-fg-4` |
| Field | `home-1`, `home-line-2` or `home-line-3` | none | focus: the line a step up, no ring | words `home-fg-4` |

- **A disabled control looks disabled**: its words and glyphs dim, it has no hover, and never a fade (opacity goes muddy on
  these greys). `ui/Button` does it with the `off:` variant (theme.css; disabled, or held with a reason): it keeps its fill
  with `home-fg-4` words; words or a glyph alone (quiet, `IconButton`) go to `home-line-4`, as `home-fg-4` is too near their
  own grey; a coral fill becomes the control's grey, as it would still call for a press. **Busy isn't disabled**: a button with
  the Spinner keeps its look.
- **Where you are is disabled, not lit**: Home's icon on Home (`home-line-4`). Everywhere else it's `home-fg-4`, the same as
  Back and Forward, on the Plugins page too.
- Two buttons side by side share one look in every state (the bell and the gear).
- An open trigger keeps its hover look until what it opened closes.

### Placement

Anything that floats by a trigger goes by one rule (`ui/place.ts`; the owner's call, 30 Nov 2026): the side it prefers
while it fits there, else the side with more room; 8 inside the window, clear of the tab strip (52) and the status bar
(36); never taller than its room, scrolling then; and placed again when it, its trigger, the window or a scroller moves. One
that belongs to a dialog stays 8 inside that too (`within`), and a list keeps its side while a few rows fit there (`least`). Use
`usePlaced` for a fixed popover (the status and top bar popovers, Add page, Add frame, the database's panels), `placeBy` with
`shownRoom` for one drawn in its trigger's own box (the @ menu: its stage or panel clips it), and draw the popover in the
tab's floating layer (`usePortalRoot`), so nothing beside its trigger covers it. `ui/Menu`, `ui/Tooltip`, the model picker,
the bell and `database/toolbar/Dropdown` keep their own, to the same rule. Find a trigger in the document with `onScreen`,
never `querySelector`: another tab has the same bars, hidden, and may come first.

### Motion

150ms for a fill, an ink or an outline; 180 to 200 `ease-out-soft` for a thing that moves (a segment's fill, a panel); 450
`ease` to fade a full screen away; Splash's entrance is the only long one (cubic-bezier(0.16, 1, 0.3, 1)). Each with
`motion-reduce:`. A window that isn't in front pauses every CSS animation (`[data-unwatched]`), so an entrance that must
never be missed is a **transition** with `starting:opacity-0`, or is exempted there as Splash is. A tooltip has its own
(Tooltips, below).

### Tooltips

Every hover hint is `ui/Tooltip` (the owner's calls, 30 Nov 2026; its sizes and parts are in its entry under "OriginKit
Builder primitives").

- **Say which kind it is: that sets how long it waits.**

  | `kind` | Waits | For | Examples |
  |---|---|---|---|
  | `hint` (the default) | 200ms | a control's name, its shortcut, what it does: it holds back so passing over shows nothing | a rail or toolbar button, a panel's edge |
  | `info` | 80ms | what the pointer is there to read | who, when, how much, a preview, a colour's value, a status line, why a control can't be used |

  A button whose tooltip turns into the reason it's held is `info` while held (`ui/Button` does this).
- **It travels and goes at once.** On to a neighbouring control the same bubble moves there with no wait; leaving fades it
  out in 50ms. Never give one its own animation or delay.
- **A hint is a short name on one line** ("Ask about an area", "Tidy with Claude"), not a sentence that explains the
  feature, and it never wraps.
- **A control with a shortcut shows it** with `KeyTip`, as caps after the name: never in the words ("(C)"), and never
  left out.
- **More than a line** (information only) is `TipRows` for names and figures with their total, and `TipNote` for the
  quiet line under them.
- **It's drawn over the popovers** (z 70, popovers 60), so a control inside one always shows its name.
  A popover never takes a layer above 60 for itself.

### Old to new

| Old (Ranobi) | New |
|---|---|
| `bg-void`, `bg-background` | `bg-home-0` |
| `bg-carbon`, `bg-sidebar`, `bg-app-panel` | `bg-home-1` |
| `bg-basalt`, `bg-card`, `bg-popup`, `bg-popover`, `bg-overlay` | `bg-home-2` |
| `bg-obsidian`, `bg-muted`, `bg-active`, `bg-pill` | `bg-home-3` |
| `bg-onyx`, `bg-hover` on an overlay (`bg-overlay-hover`) | `bg-home-4` (on the shell, a hover is `bg-home-2`) |
| `bg-pill-hover`; `bg-raised` | `bg-home-5`; `bg-home-6` |
| `border-border`, `border-graphite`; `border-rule` | `border-home-line-2`; `border-home-line-1` |
| `border-smoke`, `border-input` | `border-home-line-3` |
| `border border-pill-edge` or `border-white/8` on a button | `shadow-edge`; where padding made the size, 1px more of it |
| `text-paper`, `text-bone`, `text-foreground` | `text-home-fg-1` |
| `text-mist` | `text-home-fg-2` |
| `text-fog`, `text-muted-foreground` | `text-home-fg-3` |
| `text-ash` | `text-home-fg-4` |
| `bg-primary` (white) on a toolbar | `bg-home-3 text-home-action shadow-edge-strong`, 500. The white fill (`home-action`) is only a full screen's one answer (Log in) |
| Inter, −0.015em | `font-home tracking-normal` (inherited in a project's tab) |
| 14/20 or 13/20 in a control; 13/16 in meta | 13.5/18; 12/16 |
| `rounded-full` or a number on a button | `rounded-control` |
| A modal's 16 | `rounded-dialog`. A popover's 12, a menu's 14 | `rounded-surface`; a menu item `rounded-control` |
| `Icon` at 1.25 | lucide's own component, `stroke-[1.6]` |
| `opacity-40` when held | the same fill, words `home-fg-4` |
| `px-4`, `h-8`, `text-sm` | px in brackets, the line height after the size |

### Where we differ from the prototype

The prototype is what we copy; these are the owner's own calls (30 Nov 2026 unless dated), so don't "fix" them back.

- A left card's header (Layers, Database, Canvas, Controls; `ui/PanelHeader`) has no line under it, where the prototype
  draws one 14 from both edges (2 Dec 2026).
- Everything on a prompt input's tab is one 28px line ("Tab row and its card"): a run's stages show only in its hover
  card, a button is a glyph and one word with the rest in its tooltip ("Fix", "Layers", "Canvas", "Settings"), designs
  made are counted ("Made 1 design", the name in the tooltip), and refusals are a few words with no brackets
  ("Speech is off", "Use an image under 8 MB") (2 Dec 2026).
- The mode picker's pill, with a tool on, says the tool's name beside its glyph (2 Dec 2026, bug doc 31).
- The strip is 44 tall, not 40: macOS's lights are centred on 22. With no tab open it's only the sidebar's width, the panel
  starts 8 from the window's top.
- The sidebar's sides are 8, not 24, with the 9.75 rule above. Home keeps a status bar at every width.
- A known update is a chip in the tab strip, in every view, not a pill at the foot of Home's sidebar (1 Dec).
- No New project button and no Blank draft row in the sidebar (28 Nov). Home's icon is off on Home.
- A tab in front runs into the panel with two feet and no line under it; the Layers card keeps its own whole edge. Every
  tab has one place: the foot's 10 is kept and + is 8 after the last whether or not the tab there is in front, and names
  are always 15 in, where the prototype moves them with the selection. The prototype's lines
  before the first tab and after the last are left out, and so is + on Home.
- The preview bar is the prototype's (device button, address field, the open pair, ⋯), but Code is in ⋯ where the
  prototype has its own button, and the preview's tools are
  in the chat's box (the owner's call, 1 Dec 2026). Ours: the address menu keeps Add, Rename and Delete page; the pair
  opens the preview in the browser and the full preview; Version history (the sub-menu and the window's panel) is ours, a timeline (3 Dec 2026, "Version history"); the tools are
  Select, Ask and Edit (the prototype's Ask is "Area"). The box's three tools are the prototype's to the pixel, round
  pills included, as "Corners" has them (the owner's call, 1 Dec 2026); the box's three tools are the +, Add from OriginKit and the mode picker (the owner's call, 2 Dec 2026), its + listing Add assets and Add context where the prototype's has Add files; the box's size, its model picker and Send stay
  ours (its edge is the prototype's since 2 Dec 2026).
  Code's syntax colours stay ours.
- Outline is called **Layers**: the site's pages, then the page in view's tree. Plugins is in the status bar, not the rail;
  the rail's gear opens **Site settings** and the account's face at its foot opens Settings, as ⌘, does anywhere (the
  owner's call, 1 Dec 2026).
- Plugins & skills is a page from Home's sidebar and a dialog from everywhere else.
- Who's here on a shared project is on the top bar's Share (faces, and a dot while Live), not a second cluster in the chat
  header; chat tabs show only as many as can be read, all of them listed in the chats menu (see Chat tabs).
- GitHub in the top bar is its mark alone, no button's box, signed out too.
- A line round a whole box (a button, a track, a panel card) is a shadow where the prototype draws a border.
- In the Mac window, the top bar's last button (Publish; a viewer's Share), 8 in from the window's corner, has its top
  right corner at 8, concentric with the window's 16; its other corners are 6, and so are all four in full screen, in the
  browser and on Windows.
- The font is Inter, as the prototype's is since 2 Dec 2026, ours rsms.me's build at -0.15px ("Words and glyphs").
- A project card's picture is 16:10, the capture's own shape, where the prototype's is 4:3: a cover never cuts a page's
  sides.
- The project switcher is the command menu's twin (the owner's call, 1 Dec 2026): its width, place, search row, rows and
  footer, one line a project, in place of a panel of its own.
- The command menu, which the prototype has no screen for, takes its Project switcher's surfaces and Raycast's rows
  and width (one line, bare icons), and sits in the window's middle with a full list, its top staying there as a search
  shortens it.
- A project's mark is its site's icon or a coloured emblem, where the prototype has a grey letter tile.
- Tooltips' look, their two waits, their travel and their wording are the owner's ("Tooltips").
- Corners are the prototype's ("Corners"; 2 Dec 2026), but for marks (4, a checkbox too, which the prototype draws round)
  and the Mac window's corner.
- The GitHub, Share and Publish popovers are on that scale too, not the tighter corners (12, with 8 on buttons and cards)
  their designs were drawn with (3 Dec 2026). Their Private / Public and Live / Sync toggles' segments follow the track (9), not `rounded-tag`.
- Shortcuts are `Kbd` caps everywhere, where the prototype has plain grey text. Labels never end in "…" (28 Nov).
- A tree's group lines run under each row's glyph, where the prototype draws them under its chevron: ours hides the
  chevrons until the tree is pointed at (2 Dec 2026; "Trees").
- Not built, having nothing behind them: the Layout tool, Split view, the + menu, the light theme, Splash's "Updating to v…".

## How it's wired

- Tokens live in `packages/ui/src/theme.css`, which each app's `globals.css` imports (web and studio). **Change a value
  there and every screen follows**; never copy a hex into a component. A new role gets a new token there first.
- **Use semantic tokens first**: `bg-background`, `bg-card`, `bg-popover`, `bg-sidebar`, `text-foreground`,
  `text-muted-foreground`, `border-border`, `border-input`, `bg-primary` / `text-primary-foreground`, `bg-hover`,
  `bg-active` (the one active / selected background), `text-destructive`. Reach for a palette name (`bg-carbon`, `text-mist`, `border-smoke`…)
  only when no semantic token fits the role.
- **Every dialog and popover is `ui/Dialog.tsx`** (owner's call, 26 Nov 2026), so one change there reaches them all. A
  modal (a scrim behind it, focus kept inside) is `Dialog`; anything that floats by what opened it with the page still
  live (a button's popover, a menu-like panel, a popup by a selection) is `DialogPopover`, the same file's popover mode.
  Never build a new one by hand: no `fixed inset-0` scrim, no own `role="dialog"` box with `bg-overlay shadow-overlay`,
  no own entrance animation or Escape / outside-press wiring. What a popup needs that they don't do yet is added to
  `ui/Dialog.tsx` as an option, for everyone, not drawn in the popup. **Every popup closes the same way** (owner's call,
  28 Nov 2026), through `useDismiss` there, the one place the app listens for it: Escape wherever focus is in the app
  (only the top popup when they're stacked, dialogs and popovers on one stack; not an Escape a field or menu already
  answered), and a press anywhere outside it, a press in a page's frame (the preview, a canvas frame) too, which the
  app's document never hears, so the window losing focus to a frame counts as one, and a press on the window's drag
  strips (the top bar's and tab strip's empty parts, which Electron would take to move the window: while a popup is
  open they stop dragging, `data-popup-open` and globals.css). A press on its own trigger is the
  trigger's toggle, and one in a layer opened over it (a menu, tooltip or dialog it opened) is that layer's. Their surface and entrance are
  `POPUP_SURFACE` / `POPUP_IN` / `POPOVER_RADIUS` there; a popup sets only its place, size, padding and content (see
  "Dialog" under OriginKit Builder primitives). The header and status-bar popovers' `StatusPopover` is built on
  `DialogPopover` too (its placement and closing its own). **Everything in a popup is compact** (owner's call, 26 Nov
  2026): every dialog and popover provides `CompactContext` (`ui/density.ts`), and `Button`, `IconButton`, `Input` and
  `Textarea` then draw a step down (`control-compact-*` in theme.css: sm 24, md 28, lg 32 tall, text 12 / 13 / 13;
  fields 8px round with 9px sides), so never size a popup's controls by hand. The exceptions, each already shared:
  menus are `ui/Menu.tsx`, hints `ui/Tooltip.tsx`, and composers (the Select bar, an area's bar)
  `chat/ComposerShell.tsx`.
- `highlight` (Iris Violet) is the editor's drop-indicator accent only. Never a focus outline: purple isn't in the
  chrome's theme. Chrome navigation and menus mark the active item with the neutral `bg-active` fill.
- Focus is grey (`focus` = `ash` #7b7b7b). A typing field (input, textarea, select) shows it only as its border
  (`focus-visible:border-focus`, or `focus-within:border-focus` on a wrapper). No ring and no outline, because a click
  focuses it. A global `:where(input…, textarea, select, [contenteditable])` rule in theme.css drops the base outline.
  Buttons, rows and cards take a 1px `ring-focus` (or the base 1px `--focus-ring` outline), which only keyboard focus
  shows. A form's own fields keep their theme's focus (form-kit.css, `--ring` = the form's accent).
- Never hardcode Tailwind palette colors (`zinc-*`, `sky-*`, …) or hex values in chrome. Red is kept for destructive /
  error only; user-picked data-table row colors stay as chosen.
- Ranobi's font is Inter (variable) with `"ss11" on, "calt" off, "liga" off`, tracking −0.015em; the OriginKit look's is Inter
  from rsms.me, -0.15px, with none of those features ("Words and glyphs"). JetBrains Mono for technical text in both.
- **Which token, in this order:** (1) a semantic one (`bg-card`, `text-muted-foreground`…); (2) a palette name from the
  tables below when no semantic one fits; (3) a token of the **surface's own family**, for a colour only that surface
  draws (the families below); (4) a new token, in `theme.css`, named for its role and commented with the Figma node or
  the owner's date. Don't borrow another surface's token because its value happens to match: if the two should change
  together, promote it to a palette name, and if not, give yours its own.
- **Surface token families** (all in `theme.css`; use them only on their surface): `insert-<type>[-edge|-ink]` (the
  field-type pills in Insert Element and the left panel), `data-*` (the data page, and OriginKit Builder's Database
  view: `data-canvas`, `data-header`, `data-cell`, `data-button*`, `data-heading`, `data-value`, `data-ink`,
  `data-scroll`, `data-row-0` … `data-row-7` (row colours), `data-row-hover`…), `tag-<colour>[-edge|-ink]`
  (data colours for option tags and row colours), `chat-*` (the form chat, and the builder's Claude panel, which shares
  its bubble, composer and suggested-prompt look), `settings-*` and `panel-*` (Settings and
  the inspector's boxes), `chart-*` / `series-*` / `analytics-*` / `trend-*` (analytics: the forms' analytics page and
  OriginKit Builder's Analytics view), `landing-*` (the marketing page), `host-*` (the mock
  website behind the Embed preview), `toast-*`, `danger-*`, `notice-amber*`, `builder-*` (the chat builder: a
  question being written, the selected script row).

Ranobi, where it still draws: a calm, near-monochrome workspace: charcoal surfaces stepping up in small increments (#0f0f10 → #1b1c1d → #1d1e20 →
#2d2e2f), soft off-white type, grey hairlines, and a **white** primary button with black text as the only strong accent.
Color appears only in small role badges and in red for destructive actions. Radii are generous but restrained (8px
controls, 12px cards, 14px menus and dialogs), and floating surfaces get a soft layered shadow with a lit top edge.

## Colors

Ranobi's values. Inside `[data-look="project"]` each of these names gives a `home-*` grey instead ("Old to new" above).

### Surfaces

| Name | Value | Tailwind | Role (semantic token) |
|------|-------|----------|------|
| Void | `#0f0f10` | `void` | Page canvas (`background`) |
| Carbon | `#1b1c1d` | `carbon` | Sidebar, dialogs, side panels (`sidebar`) |
| Basalt | `#1d1e20` | `basalt` | Cards, table frames (`card`) |
| Obsidian | `#232325` | `obsidian` | Raised controls: account chip, segmented-control track, avatar tiles, table header (`muted`, `accent`, `secondary`) |
| Onyx | `#2d2e2f` | `onyx` | Menus, popovers, context menus (`popover`) |
| Field | `#373839` | `field` | Text input fill |
| Tile | `#212224` | `tile` | Workspace / avatar icon tiles (with `shadow-tile`) |
| Switcher | `#222425` | `switcher` | Workspace switcher popover |
| Plate | `#36383b` | `plate` | Template card name bar |
| Raised | `#3c3d3e` | `raised` | Raised button fill (with a `white/7.5` top light and `shadow-raised`) |
| Active | `rgb(75 76 78 / 0.5)` | `active` (= `selected`) | Background of every active / selected item: current nav row, open tab, chosen menu or select item, pressed control, active segment (nav rows add `shadow-selected`) |

### Lines

| Name | Value | Tailwind | Role |
|------|-------|----------|------|
| Graphite | `#29292b` | `graphite` | Hairline dividers, panel edges, sidebar border (`border`) |
| Smoke | `#3e3f40` | `smoke` | Card, popover and dialog borders; hover borders |
| Field border | `#444546` | `field-border` | Input borders (`input`) |
| Ghost line | `rgb(255 255 255 / 0.08)` | `white/8` | Ghost / secondary button border |

### Text

| Name | Value | Tailwind | Role |
|------|-------|----------|------|
| Bone | `#f7f7f7` | `bone` | Primary text, headings (`foreground`) |
| Paper | `#ffffff` | `paper` | Max-contrast text on buttons and selected rows |
| Mist | `#cccccc` | `mist` | Nav items, table cells, body on dark |
| Fog | `#b7b7b8` | `fog` | Muted text, meta ("4 responses", "Last updated"), section labels (`muted-foreground`) |
| Ash | `#7b7b7b` | `ash` | Disabled, faint hints |

### Actions & status

| Name | Value | Tailwind | Role |
|------|-------|----------|------|
| Snow | `#fcfcfc` | `snow` | Ranobi's white fill (`primary` outside a project); `ui/Button`'s primary is grey (Button) |
| Home danger | `#f0716b` | `home-danger` | Destructive buttons and errors (`destructive`), in every look (the owner's call, 2 Dec 2026) |
| Iris Violet | `#6366f1` | `iris-violet` | Editor drop indicators (`highlight`), charts; never focus |
| Pulse Green | `#27a644` | `pulse-green` | Success |
| Signal Orange | `#f97316` | `signal-orange` | Field-parts outline in the editor (`parts`) |
| Menu danger | `#ff6666` | `menu-danger` | A menu's Delete / Remove row; why a sign-in failed (not the buttons' coral) |
| Danger ink | `home-danger` | `danger-ink` | A quiet destructive button's label (template view's Delete template, Archive's Empty archive) |
| Danger wash / edge | `home-danger` 14% / 28% | `danger-wash` / `danger-edge` | That quiet button's fill and 1px edge (Figma 3413:55122) |
| Danger wash / edge, soft | `home-danger` 5% / 15% | `danger-wash-soft` / `danger-edge-soft` | The quieter one: the Archive's Empty archive / Delete … forever (Figma 3447:54570) |
| Notice amber | `#2d291f` / `#f5b942` | `notice-amber` / `notice-amber-ink` | A sheet's caution strip: fill, then its words and mark (Delete form, Figma 2999:48066) |
| Attention | `var(--color-notice-amber-ink)` | `attention` | OriginKit Builder's needs-attention state: its words, dot, triangle and pip (a match whose check still found problems, the day's section limit). An alias, so it moves with the caution strip |
| Attention wash | `var(--color-notice-amber)` | `attention-wash` | The fill under that state: a chat turn's needs-attention box, the catalog's limit and sign-in strip |
| Sheet footer | `#252628` | `sheet-footer` | The action footer of a confirm sheet and of the 496px windows (with an inset `white/8` top rule) |

### Role badges (borderless pill, 12px text, 4px × 8px padding)

Each tag has one colour wherever it shows (`RoleBadge` in apps/web: the workspace switcher, "Shared by …" lines,
Shared, invites). A data editor's tag is Editor; only the Share dialog's role picker names the data editor.
From the Figma "Switch Workspace" tags (node 167:7111: Owner / Admin / Guest), except Admin: Figma's
(`#1d2b33` / `#009cff`) read grey-teal beside Owner, so it is a clear blue fill with a softer blue text (5.2:1). Blue is
Admin's (an editor who also picks whose shared chats get a project's notifications); Editor is green, built the same
way (5.6:1).

| Badge | Fill | Text | Tailwind |
|-------|------|------|----------|
| Owner | `#302a4a` | `#818cf8` | `bg-badge-violet text-badge-violet-foreground` |
| Admin | `#1a3252` | `#59a8ff` | `bg-badge-blue text-badge-blue-foreground` |
| Editor (and data editor) | `#193b2a` | `#4cc38a` | `bg-badge-green text-badge-green-foreground` |
| Viewer / neutral | `#2c2c2e` | `#999999` | `bg-badge-neutral text-badge-neutral-foreground` |

### Badge (Arc's, `ui/Badge.tsx`)

A small label for a status, from uiarc.dev's Badge (its registry item `badge.json`; `motion` 14.12.0), on this app's
tokens (`ui/badge.module.css`): `tone` neutral (`fog`), success, info, warning (`attention`) or danger (`destructive`),
each the tone at 12% over what's under it (so it reads on any surface) with the tone brightened toward `paper` as its
words; `size` sm 20 tall / 11px, md 24 / 12px, lg 28 / 14px, 500, radius 5 / 6 / 7 (`pill` fully round), 8 / 10 / 12 in
(2 less beside an icon, 1 beside a dot); an optional leading `icon` (12 / 14 / 16) or `dot` (5 / 6 / 7) in the tone;
`outline` a hairline of the tone. A new label rises in with a short blur while the old one lifts away, and the width
springs to fit (a quick fade and no spring under reduced motion). Arc's categorical `color` isn't taken: the role badges
are the tags. Home's accounts use it small (`StatusBadge`, HomeSidebar.tsx): Connected `success`; Not connected
`warning` for a sign-in the app needs (OriginKit, Claude Code) and `neutral` for an optional one (Figma, ChatGPT);
`neutral` with the Spinner as its icon while a check, sign-in or install runs. **Account status** (26 Nov 2026,
`AccountStatusBadge` in Accounts.tsx, the account popovers' and the accounts menu's, GitHub's too): `success` with its
dot and the account's name (its email, GitHub's `@login`) once signed in, else the words ("Ready", "Connected");
`warning` couldn't check; `danger` a failed sign-in, connect or install ("Couldn't sign in"); `neutral` signed out, or
with the Spinner while a run goes; never a second "Signed in as…" line. `truncate` (the app's addition) keeps a badge
inside its container, a long name ending in "…" with the whole of it in a tooltip.

### Expanding button group (Arc's, `ui/ExpandingButtonGroup.tsx`)

Arc's Expanding Button Group (uiarc.dev, registry item `expanding-button-group`), its logic as Arc ships it, on this
app's tokens (`ui/expandingButtonGroup.module.css`): a pill of icon buttons where the one pointed at or focused shows
its name while its neighbours slide aside (the width on Arc's `morph` spring, the word sliding out of the icon); Arc
keeps one named at rest (the first), `restExpanded={false}` none. The group: `overlay` under `shadow-overlay`, 3 padding,
2 between, fully round; md items 36 tall (icon 16 at 10 in, 7 to the word, 14 after it), sm 28 (icon 14), text
13 (sm 12) medium. An item `fog`; expanded `paper` on `overlay-hover`; keyboard focus a 2px `focus` ring; danger
`destructive` and a confirmation `success`, each at 14% over `overlay`. Arrow keys, Home and End move along it; on
touch the first tap shows the name and a second runs it. Reduced motion places widths at once. Nothing uses it now (its one user,
the canvas's add tools bar, became the header's Import menu); it's kept for the next pill of tools.

## Typography

Ranobi's. The OriginKit look's scale is under "Words and glyphs" above; the finishing rules hold in both.

- **Sans:** Inter (`InterVariable`, the same files as the OriginKit look's), `"ss11" on, "calt" off, "liga" off`. Weights 400 (regular) and 500 (`font-medium`);
  590 (`font-semibold`) only where something must outrank a medium title. Never 700+.
- **Mono:** JetBrains Mono, 12/14px, for IDs, shortcuts, technical metadata only.
- **Tracking:** −0.015em for 13–16px (the `html` default), −0.025em for 20px+ headings, ~0 for 12px labels.
- **Finishing** (theme.css base): grayscale font smoothing on `html`; headings (`h1`–`h4`, `role=heading`) wrap with
  `text-wrap: balance`, body copy (`p`, `li`) with `pretty`; `time`, progress bars and timers are tabular. Put
  `tabular-nums` on any other clock or count (ages, sizes, n of N). Mono only for code, logs and file names, never
  for words a founder reads (a host, a width, a folder). Sentence case everywhere, no uppercase labels.

| Role | Size / weight / line height | Color |
|------|------------------------------|-------|
| Page title ("All Projects") | 22 / 500 / 1.4, −0.025em | `foreground` |
| Dialog title | 16–18 / 400–500 / normal | `paper` |
| Card title | 16 / 400 / 1.5 | `paper` |
| Body / nav / buttons | 14 / 400 / 1.5 (20px line in controls) | `mist` / `paper` |
| Meta | 13 / 400 / normal | `fog` |
| Section label | 12 / 400 / 1.6, uppercase in the sidebar | `fog` |
| Badge | 12 / 400 | badge text color |

## Spacing & shape

Ranobi's. The OriginKit look's radii, heights and gaps are under "Sizes" above; the control scale and focus hold in both.

- 4px base, compact density: nav rows 6px × 10px, buttons 6px × 12px (8px × 12px in menus), card padding 12px, grid
  gap 16px, page header to content 48px, content starts 80px from the top, content width ~1104px, sidebar 243px.
- Radii: **8px** buttons, inputs, nav rows, menu items (`rounded-lg`); **10px** sidebar chips, dialog inputs and
  dialog buttons (`rounded-[10px]`); **12px** cards and table frames (`rounded-card`); **14px** menus, popovers,
  settings dialogs (`rounded-menu`); **22px** form dialogs such as invite / create workspace (`rounded-dialog`);
  **26px** confirmation dialogs (`rounded-sheet`); **9999px** pills and role badges
  (`rounded-full`); 6px avatar tiles and inner segments (`rounded-md`).
- **One control scale** (OriginKit Builder, `h-control-sm|md|lg`, `size-control-*`): **32** sm (segmented
  controls, menu triggers, a row's inline action such as Restore), **36** md (a card's actions), **40** lg (the hero); in
  a popup 24, 28 and 32 (`control-compact-*`). Icon buttons are the same squares. The OriginKit look's own bars and rows
  have the prototype's heights instead ("Sizes" above), each written where it's drawn. Disabled dims its words ("States" above), never a fade; a press scales to .96 in
  120ms. `ui/Button.tsx` draws all of them.
- **One focus style**: the base `:focus-visible` outline, 1px `focus` 2px out, on the element's own corners. A control
  writes no focus classes; inside a box that clips it, `focus-inset` draws it inside. A typing field shows focus with
  its `focus` border instead.
- Elevation: resting surfaces are a hairline (`border-border`; cards `border-smoke`). Floating surfaces (menus,
  popovers, the workspace switcher) use `shadow-float` (soft stack + lit top edge) with a `border-smoke` edge; dialogs
  use `shadow-dialog` over the scrim `bg-scrim backdrop-blur-scrim` (black 50%, 5px blur; every dialog, including
  hand-built ones). No glows, no gradients on cards.

## Components

### App frame and surfaces (OriginKit Builder, the redesign, 20 Nov 2026)

The direction: fewer boxes and borders, more depth; one atmosphere; bigger, more confident type; pills.

- **Frame** (`ui/AppFrame.tsx`): **Drawn as "Project view, the prototype's look" says.** the window is `bg-app-canvas` (#09090a). The sidebar sits directly on it (no fill,
  no edge); every view lives in one inset panel, 8px in from the canvas (none on the sidebar's side), `bg-app-panel` (#121214), `rounded-panel` (16), `shadow-panel` (a 1px
  `app-panel-edge` white/6 edge and a long soft fall-off), clipping its content. The panel's top bar is the window's
  drag strip. Home and the project view use the same frame; the status bar sits across the window's foot under the
  panel on the canvas (32px, no edge; the panel sits right on it, its words 8 from the panel and 8 from the window's foot). Every window's top row is its tab
  strip (see Tab strip): a view's `titleBar` goes into the strip's slot, and the panel starts right under the strip.
  Without one, the project's top bar sits on the canvas at the window's top (`AppFrame`'s `titleBar`: a
  44px drag strip over the activity bar and the panel, in the traffic lights' row, x16 y16), and the panel starts right
  under it, 8px in at the sides and foot. Home's
  bar is 28px, at every width (see Builder home). In full
  screen (macOS hides the traffic lights) the frame carries `data-full-screen` and the `full-screen:` variant drops
  every traffic-light inset (Home's sidebar strip 44 → 12; the project view's top bar and activity bar likewise).
- **Atmosphere** (Home's is the prototype's flame now: see Builder home; this ember stays for the DMG's background,
  `apps/desktop/scripts/make-dmg-background.cjs`) (`EmberBackground.tsx`, the user's Paper Shaders `GrainGradient`, Apache-2.0): an ember grain
  gradient (#7c2d12, #ea580c, #fbbf24, #fff7ed on #140a06, a wave at half speed, drawn 24 times a second) behind Home's first screen only, with a
  dark radial scrim behind the type so white text reads over its amber and cream; still with reduced motion,
  while it's scrolled out of view, the window is behind others or hidden, or Home's tab is behind a project's (Home
  stays mounted).
- **Glass** (popovers, dialogs, menus, tooltips over colour, the composer's tray): `bg-glass` (white/… on #1a1a1d at
  72%) or `bg-glass-strong` (90%, where text sits on busy colour) + `backdrop-blur-glass` (24px) + `shadow-glass` (its
  white/8 edge, a 0.5px top light, a near and a long drop). No `border` class: the edge is in the shadow. Radius
  `rounded-glass` (20) for popovers and dialogs; menus radius 14, 6px in, rows 32 tall (13/20, a 16px `fog`
  glyph 8 before the words, radius 9), a white/8 hairline between groups, a destructive row `danger-ink` on
  `danger-wash` while pointed at; menus open and close as in Motion.
- **Composer** (Home's prompt box and the Claude panel's, one surface in chat/ComposerShell.tsx): solid, not glass:
  `bg-composer-solid` (#262626), a 1px `composer-solid-edge` (black/60), `focus-within:border-composer-focus` (white/20),
  `shadow-composer-solid`, radius 32, no blur (see Composer).
- **Sheet** (Home's projects): `bg-sheet` (#151517) with `rounded-t-[24px]` and `shadow-lift`, overlapping the
  atmosphere's foot.
- **Pills**: every Button and IconButton is a pill (`rounded-full`). Secondary is `bg-pill` (white/6) on a
  `pill-edge` (white/8), hover `bg-pill-hover` (white/11); the white primary stays. Filter chips and example briefs
  use the same three tokens. Fields are `rounded-[12px]` on `bg-pill` with a `pill-edge`.
- **Cards**: `rounded-panel` (16), `shadow-card-soft`, their picture radius 12; no grey border.
- **Type**: Home's greeting `text-greeting` (40/46 medium, −0.035em); a view or sheet title `text-title` (20/28
  medium, −0.02em); a popover, dialog or panel header title `text-heading` (15/22 medium). Body stays 13/18 and 14/20.

### Overlays (OriginKit Builder, 21 Nov 2026)

Every menu, dropdown (the model and effort pickers), context menu, popover, dialog, toast and tooltip is one solid
surface on the graphite, never translucent: `bg-overlay` (#28282b, between the panel #1e1e21 and the composer's box
#2d2d31) with `shadow-overlay` (a 1px `overlay-edge` white/8 inset edge, so it adds nothing to the box, a near drop and a
long soft one), no backdrop blur, no `border` class. A row hovered, focused or open is `bg-overlay-hover` (white/6, the
sliding highlight too); a destructive row keeps `danger-wash`; separators are a 1px `overlay-edge` line; check marks,
hints and secondary words are `fog`, quieter ones `ash`. Radii: menus 14 (rows 9), popovers 16, dialogs and big modals
(the OriginKit picker) 20, tooltips 8. A dialog's scrim is `bg-overlay-scrim` (black/50, no blur); a progress moment's
lighter dim is `bg-black/30`. Kept as glass, on purpose, only what floats over the founder's site or Home's atmosphere:
the stage's mode hint pill, Edit's element tag, the area's size label, the card badges over thumbnails, Home's blocker
pill, the log in screen and the pills on the ember.

### OriginKit Builder primitives (`apps/web/src/ui/`)

Every builder surface uses these instead of its own classes.

- **Icons** (`icons.tsx`, `chat/icons.tsx`): every chrome glyph is a lucide icon (`lucide-react`, ISC; the owner's
  call, 28 Nov 2026, replacing Iconsax, each pick reviewed side by side), drawn by `Icon` (`<Icon icon={Plus} />`, the
  component itself, so only the icons used are bundled) on its 24 grid, `currentColor`, with one stroke at every size:
  1.25 screen px (`ICON_STROKE`; globals.css' `.glyph` rule makes each shape's stroke `non-scaling-stroke`), so a 12px
  chevron, a 16px button glyph and a 24px activity glyph weigh the same. Sizes stay 12 (chevrons, checks, ×), 16
  (controls) and 24 (the activity bar). lucide 1.x has renamed some icons, so import the current name
  (`TriangleExclamationPoint`, not `TriangleAlert`), and import `Image` and `File` as `LucideImage` and `LucideFile`, as
  the bare names hide the DOM's own. A glyph table holds `LucideIcon`s, not names. Only the brand marks are drawn by
  hand: ClaudeMark, ChatgptMark, FigmaMark, FlameMark, RanobiMark. Never draw an inline `<svg>` icon: take lucide's.
  One action, one glyph, wherever it is: Delete and Remove are `trash` (`TrashIcon`, never `trash-2`), Rename is `pencil`
  (`PencilIcon`; `pen-line` is for writing and the preview's Edit tool) (the owner's call, 2 Dec 2026: the Database view's
  Delete and the tab menu's Rename used the others).

- **Button** (`ui/Button.tsx`): `<Button variant size>`; `variant` `primary` (the view's one filled button, the
  prototype's raised dark one: `home-3`, 500 `home-action`, `shadow-edge-strong`, `home-line-2` hovered), `action` (the
  white fill, Publish's look: `home-action`, 500 `home-action-fg`, `home-action-hover` hovered, `home-3` (`home-5` in a
  popup) with dimmed words when off; the one thing to press where it stands, as the chat tab's Layers; the
  owner's call, 2 Dec 2026), `secondary` (no
  fill, `home-fg-1`, `shadow-edge`; hovered `home-3`, `shadow-edge-strong`), `quiet` (text only, `home-fg-2` →
  `home-fg-1` on `home-3`), `danger-quiet` (`danger-wash` + `danger-edge` + `danger-ink`) or `danger` (the solid coral,
  only a destructive confirm). **Its colours are the same on Home and in a project** (the owner's call, 2 Dec 2026:
  the prototype's), written as `home-*` tokens; in a popup, on `home-2`, primary is `home-5` (`home-6` hovered), the
  others hover `home-4`, and both edges are `shadow-edge-overlay`. A white fill is not a `Button`: it's send's and Log
  in's.  `size` sm 32 (13/20, 12px sides), md 36 (13/20 medium, 14px sides), lg 40 (14/20 medium, 16px sides); in a
  popup 24 (12/16, 10), 28 (13/18 medium, 12), 32 (13/18 medium, 14); its corners `rounded-control`. **A button's outline is a shadow, never a border**: an inset 1px white ring, so it adds nothing to the size and
  sits right on any fill: `shadow-edge` (white/8), hovered or open `shadow-edge-strong` (white/13, also the resting
  outline of a primary on `home-3` / `home-5`), on an overlay `shadow-edge-overlay` (white/18); it eases with the fill
  (`transition-[background-color,box-shadow,color]`). Where a border stays: "Lines and outlines". **Icon
  and words are optically aligned**: 2px less padding by a leading or trailing icon than by the words (`button-pad` with
  `--button-pad`, sides from `ui/optical.ts`; by hand where a button isn't `Button`, e.g. `pr-[12px] pl-[10px]`); words
  alone or an icon alone stay even. `blocked`
  holds it with its reason as the tooltip (`aria-disabled`, the press ignored); `loading` puts the Spinner before the
  label, and busy it keeps its look; off (`off:`), see "States". `IconButton` is the square one (`label` is its name and tooltip; open / on states from `aria-expanded` /
  `aria-pressed`).
- **Segmented** (`ui/Segmented.tsx`): its colours are the prototype's (2 Dec 2026): a `home-0` track ringed `home-line-1`,
  the chosen segment `home-3` ringed `home-line-2` with 500 `home-fg-1` words, the others `home-fg-3`. `inset` is the top
  bar popovers': a `home-inset` track ringed `home-line-3`, 3 in, 32 tall, its segments 26, concentric with the track
  (`rounded-[calc(var(--radius-field)-3px)]`, 9; the owner's call, 3 Dec 2026: 4 in a 12 track looked boxy), the chosen
  one raised on `home-5` ringed `home-line-4`. An option may carry a 14px glyph and a tooltip.
- **Tooltip** (`ui/Tooltip.tsx`; the owner's calls, 30 Nov and 1 Dec 2026, its look the builder UI prototype's):
  `<Tooltip label>` around one control: 12/16 medium `home-fg-1` (`font-home`) on `home-2`, radius 10, 8 beside and 5
  over and under (one line is 26), a `home-line-3` hairline and a short drop (`shadow-home-tooltip`), at most 256 wide,
  6px under its control (flipped at the edge) or 8 over or beside it; one with a picture (`card`) is radius 12, 6 in.
  A shortcut is `KeyTip`: the name, then 8 on its keys as outlined 16 caps (`rounded-tag`, 2 in, 11/14 `home-fg-3`, 2 apart;
  `Kbd`'s `tip` ink, set by the tooltip itself; the prototype writes them as plain words). More than a line is built
  from `TipRows` (each name with its figures
  at the right, 4 apart, a rule, then the total; figures coloured only for meaning, `home-success` / `home-danger`) and
  `TipNote` (a `home-fg-3` line under them: what a press does, what a figure means), 8 apart. A control's hint is a short
  name that fits one line, never a sentence with its key in brackets.
  It has two waits, by what it holds (`kind`): a **hint** (the default: a control's name, shortcut or what it does)
  comes after **200ms**; **info** (`kind="info"`: what the pointer is there to read, such as who, when, how much, a
  preview, or why a control can't be used) after **80ms**. Its motion is transitions.dev's **Tooltip open/close**,
  "delayed in, travels, instant out" (globals.css `.tooltip-bubble`, all transitions, so
  a window behind still shows it): **in** after its wait (at once on keyboard focus or an `onPress` press), a fade
  up from .98 over 150ms `ease-out`, growing from its control's side; **travel**: on to a neighbouring control (24px or
  less away, the tooltip on the same side: one toolbar's or rail's) the same bubble moves there and takes the new size
  in 160ms `ease-out-soft`, with no wait or fade, the words never re-wrapping; **out** a 50ms fade, at once on a press
  or Escape, else after 60ms, which covers the gap to a neighbour. A control farther off starts over. Reduced motion:
  no transitions, the same waits. It describes its control unless the control's name says the
  same (`description` gives the words for a label that's a picture: a canvas mention's preview, `chat/CanvasPreview.tsx`,
  a 240×150 look at the item over its name). Such a label takes `card`: 6 in all round and radius 12, the picture's 6
  concentric with it (outer radius = inner + the space between; the owner's call, 30 Nov 2026), its edge `swatch-edge`. `side` `right` or `left` sets it beside its control (the other side when there's no room), and `atPointer` level with where the pointer rests, for a control
  too long to centre on (a panel's edge); `beside` names a box the control is in (a menu's list) whose sides it stands
  off, level with the control. `held` keeps it up with no pointer on the control (the row a menu's keys are on). Never a native `title`. To hush it while its control's popover is open, pass `off`, never a label that
  goes to `undefined`: that changes the tree, so React remounts the control and the popover loses its anchor. A
  trigger whose only job is its hint (an info icon) passes `onPress`, so a press shows it instead of hiding it.
- **Kbd** (`ui/Kbd.tsx`): a shortcut is always drawn as key caps, never as words, and always by this component, never a
  hand-made `<kbd>`: each key an 18px cap, `rounded-tag`, 4 in, 11/14 medium `home-fg-2` on `white/8` with a darker bottom edge,
  2 apart (⌘ ⇧ F; Ctrl, Alt and Shift off a Mac). On a button the same cap takes the button's ink (`ui/Button` gives it, so only a hand-built
  button passes `tone`): `primary` (a white button: `home-action-fg/70` on `black/7`) or `danger` (`danger-ink` on `danger-ink/12`), 5 from the button's
  end on a 28 button, 7 on a 32, 9 on a 36. A tooltip naming one is `KeyTip` (its name, the caps 8 after it; inside a
  tooltip each cap is the outlined `tip` one, see Tooltip), never "New tab (⌘T)"; a menu row's shortcut is a `Kbd` as its hint; one inside a sentence (a hint pill, a tab's tooltip)
  is a `Kbd` in the line.
- **Labels never end in “…”** (the owner's rule, 28 Nov 2026): a button's or menu row's words are the action alone,
  "Rename", "Delete page", "Send to page", "Make owner", even when it opens a dialog or a confirm. The ellipsis is only
  for something in progress ("Checking…", "Opening the canvas…"), a field's placeholder, or text cut short.
- **Menu** (`ui/Menu.tsx`): `<Menu label renderTrigger align width>` with `MenuItem` (16px `fog` glyph, 13/16 `paper`, a
  12/16 `fog` hint, a check for a choice, `danger` in `danger-ink`, `blocked` with its reason whole on a 12/16 `fog`
  line under its words, which dim with the glyph, the row then 48; the Database's own looks keep it at the right. A row
  that could never be picked is left out, not held; `disabled` holds one whose reason the menu says once; `action` gives
  a row a second, destructive button at its end, shown in the hint's place while it's pointed at or focused, Delete or
  Backspace doing the same), `MenuSeparator`,
  `MenuLabel`. Rows 30 tall in a 4px-padded `bg-popover` surface (`smoke` edge, `shadow-float`, `rounded-menu`) under
  the trigger (above it with no room), one `bone/7` highlight sliding between rows; the keyboard as in Motion. At most
  420 tall (less when the window has less room): past that its rows scroll with no scrollbar (`scrollbar-hide`), and
  each end with more to scroll to fades (`scroll-fade`, 20px) under a 20px `backdrop-blur-[2px]` strip, gone at that
  end in 160ms. It portals to the body as a `data-ui-layer`, which the popovers don't count as a press outside.
  `MenuSub` is a row that opens a menu of its own beside the one it's in (its glyph, words, what's chosen now as its
  hint, and a ›): the same surface, 4 out from the menu's edge with its first row level with the row (on the left when
  the right has no room), growing from its corner by the row and leaving as a menu does (Motion), with the whole menu or
  alone; it opens when the pointer rests on the row (120ms, so one brushing past opens nothing) or on a
  press, Enter, Space or →, and closes 220ms after the pointer leaves both, or on ← or Escape (focus back on the row);
  a press in it isn't outside the menu, and picking one of its rows closes the whole menu. The row keeps the lit fill
  while it's open.
  **Safe triangle** (`ui/safeArea.ts`; Linear's "Invisible details"): a pointer that leaves the row inside the triangle
  between where it was and the submenu's near corners is on its way there, so the submenu stays and the rows it crosses
  neither light nor open their own. Stopping there for 300ms hands over to the row under it; leaving the triangle does so
  at once. It's invisible, and only submenus have it: a menu opened by a press stays open wherever the pointer goes.
- **Apply / Discard** (`ui/ApplyDiscard.tsx`, keys in `ui/applyKeys.ts`): every pair that commits or throws away a
  change shown on screen (a trial on the Canvas, a custom curve…) is this one component, never two hand-made buttons:
  Discard (the quiet destructive button, `danger-quiet`, sm: it throws the change away) then Apply (primary, sm), 4px
  apart, each with its key in it as **Kbd** caps (`danger` on Discard, the dark surfaces' on Apply), 5 from the button's end:
  **Esc** discards, **⌘↵** applies (Ctrl+↵ off a Mac). The keys
  work while the pair is on screen, except in a field being typed in, under an open menu or dialog, or for a press
  something took first; `aria-keyshortcuts` names them. Apply shows its spinner while it runs. Other words ("Cancel",
  "Keep") go in its labels; the keys and the order don't change.
- **Dialog** (`ui/Dialog.tsx`): 400 wide on the popup surface (below), radius 16, 16 in, 160px from the top over the
  scrim; title 13/18 medium `mist`, a 13/18 `fog` description right under it, ✕ (a 24 icon button, 13 from the top and
  12 from the right, centred on the title's line) at the top right, the body 12 under, its controls compact
  (`CompactContext`, see "How it's wired"), then `DialogFooter` 16 under the body (actions right-aligned 8px apart,
  Cancel then the primary, at md: 28 in a popup; a note at the left). Escape, ✕ and the scrim close it unless it needs an answer (`dismissable={false}`); Tab
  stays inside; focus goes to the `autoFocus` control and back on close. Add / Rename / Delete page and
  Move to Trash all use it. One a toolbar opened passes `above` (the toolbar's middle and top): it sits over that
  toolbar instead, centred on it, its bottom 8 over the bar, kept 16 inside the window, growing up and scrolling when
  it would reach the top, entering with a 4px rise (`abovePlace`; nothing uses it since the canvas's add tools bar went). One a top-bar button opened passes `below`
  (the button's left and bottom): it hangs 6 under the button from its left edge, as the Export and Publish popovers
  do, kept 16 inside the window (its `gap` and `inset` change the 6 and the 16), growing down, over a clear scrim
  (`belowPlace`; the Share window). `surfaceClass` gives it another surface and corners (`TOP_SURFACE`). A
  progress moment adds `media` (a picture 16 over the title), `scrim="dim"` (`bg-black/30`,
  no blur), `centred` (the window's middle) and `closeButton={false}` (its own Cancel instead of ✕).
  **Every popup is this component** (26 Nov 2026), so one change reaches them all. **Its look** (the owner's
  reference, 26 Nov 2026): a dark surface, `bg-popup` (the app frame's `app-canvas`, #141416, the owner's pick from the top bar), whose edge is a 1px light shadow, not a border
  (`shadow-popup`: an inset `popup-edge` ring, white 10%, then a near and a far drop); corners 16 on a modal, 12 on a
  popover; text 13/18, a heading 500 `mist` and everything else 400 `fog` (`POPUP_HEADING`, `POPUP_TEXT`, for a
  popup's own content too). **Its motion**, transitions.dev's Modal and Menu dropdown: in over 250ms
  (`animate-popup-in`), out in 150ms (`animate-popup-out`), on `ease-out-soft` (cubic-bezier(0.22, 1, 0.36, 1), its
  smooth-out); a modal from its centre at 0.96 both ways with its scrim fading out alongside (`animate-popup-scrim-out`),
  a popover from its trigger's side (`side` / `align` → `origin-…`) at 0.97 in and 0.99 out, no drift; none under
  reduced motion. Each plays its own exit (`data-own-exit`): in a closing `Presence` (which then skips its own fade,
  `EXIT_MS` 150; it says so by context, `useLeaving`, so a `portal` one hears it too) or while `leaving`. Leaving, it
  takes no keys or presses and focus is already back where it was. **Every popup that closes does so with its exit**:
  one drawn on a condition sits in a `Presence`, `<Presence show={open}>{open && <… />}</Presence>`. `POPUP_SURFACE` and `POPUP_IN` are the modal's and the popover's alike. The modal takes, besides the above, `bare` (its children draw the panel: the OriginKit picker, the Database
  dialogs with Ranobi's headers, the image viewer), `portal` (drawn in `document.body`), `covered` (a dialog over it
  answers the keys), `labelledBy` / `describedBy` (a bare one's own title), `width="fit"`, `maxHeight`, `height`,
  `hidden` and `leaving` (with `useDialogExit(open)`, the exit a portal one plays). **`DialogPopover`**, its popover
  mode: the same surface and entrance, radius 14 (`POPOVER_RADIUS`), no scrim, the page behind still live; the caller
  places it (position, width, padding) and says the `side` it hangs on (below, above, left, right: the origin and the
  4px drift) and `align`; given `onClose` (told why: `"escape"` or `"outside"`) it closes as every popup does
  (`useDismiss`, above): Escape wherever focus is, a press elsewhere or in a page's frame (not on `ignore`, its trigger,
  nor in a layer over it); `closeOnEscape`, `closeOnOutside` and `closeOnFrame` turn one off for a caller that answers
  it (the copy popup's page lets its words go itself). On it: the canvas's Add frame, the model and effort menus, the
  chat selection popup, the preview's copy popup, the issues pill's popover, the notifications and the Database
  toolbar's panels. `Menu`, the Database dropdowns and the session popover use `useDismiss`
  directly. Composers (the Select
  bar, an area's bar) stay on `ComposerShell`; header popovers on `StatusPopover`; menus on `Menu`.
- **Error line** (`ui/ErrorLine.tsx`, `errorParts`): how the chrome says an error: the 16px `info-circle` in
  `destructive` 1 down, 10 on, then a short medium `paper` lead and the reason in `fog`, 13/18, wrapping under the lead
  ("**Could not load tools.** tools/list timed out after 30 seconds"); never a whole sentence in red. `ruled` puts it
  between `rule` hairlines at least 40 tall (an open row in Plugins); plain in a dialog's body or a toast. A message from
  the server is split by `errorParts`: its part before a colon, or its first sentence when that's short, is the lead;
  else a fallback lead ("Couldn't paste that.") and the whole message as the reason. Plugins and every error the Canvas
  says (the Paste dialog, Send to page, the board's toast) use it.
- **Toast** (`ui/Toast.tsx`; this app's, not forms' `toast()`): one solid popup surface, `bg-overlay`, radius 12,
  `shadow-overlay`, 8 over and under, 12 in (8 at the right before an action or ✕), 13/18 `paper`, at most 420 wide.
  `tone="error"` says a refusal or failure as an **Error line** (`errorParts`); an `action` is a sm Button at its end;
  `onClose` a ✕ for one that stays; `busy` the Spinner first, or `busy="blades"` the iOS spinner (`ui/IosSpinner.tsx`, 16,
  twelve blades in the text's ink, still without motion) for a run that counts its steps ("Adding frames from Figma ·
  12 of 118"). It stays `TOAST_MS` (6s) unless sticky. The caller places
  it at the bottom centre of what it's about: the Canvas board's foot, the window's (16 over the status bar) for App's refusals. Never hand-build another pill for a message.
- **Field** (`ui/Field.tsx`): `<Field label info help error>` (label 12/16 `fog` 6px over the control) around `Input` (`md` 32 in a popover, `lg` 36 in a dialog; `bg-field` on the `input`
  edge, `focus` border) or `Textarea` (13/18, grows with its text).
  **An explanation is never a line under a field** (the owner's call, 1 Dec 2026): it goes in `info`, drawn as an
  `InfoTip` 4 after the label, a 16px button holding a 13px lucide `info` in `fog` (`paper` hovered) whose tooltip
  (`kind="info"`) shows on hover or focus and at once on a press; it describes the control too. Under the control only
  what changes or must be seen before it's done: an error (`destructive`), a live value (`help`, the repository's
  address as it's typed), a warning of what a change breaks.
- **Code field** (`ui/CodeField.tsx`): where a founder types or pastes code (never a `Textarea` for code): line numbers
  in an `ash` gutter (the widest number, 10 each side), the code coloured as the Code view colours it (shiki,
  `highlight.ts`'s `--color-code-*` theme; plain until its colours are in), monospace 12/18, unwrapped and scrolling
  sideways, 8 in top and bottom; the field's `bg-pill` on its `pill-edge`, radius 8, a `focus` edge while typed in. It's
  a real textarea (its text transparent over the coloured copy, the caret `paper`), so the caret, selection, paste and
  undo are the browser's own; it grows with its text up to the max its class gives, then scrolls, the colours and the
  gutter with it.
- **Details** (`ui/Details.tsx`): an error a founder sees is one plain sentence and a way out (Retry, Ask Claude);
  the raw log goes under "Show details", a quiet disclosure opening a 140px mono 11/16 box with Copy.
- **Presence / FaceSwap** (`ui/motion.tsx`): see Motion.
- **Skeleton**: `skeleton` (theme.css) on a box at the real size of what loads, in place of "Loading…" text. Its sweep
  (1.2s, ease-in-out) is drawn 30 times a second along that curve, not every display frame: it often sits under a
  backdrop blur (the Designing card), which is redrawn with each step.

- **Primary button**: `bg-primary text-primary-foreground` (#fcfcfc / black), radius 8px, padding 6px 12px, 14px / 400.
  A page-level CTA ("New Form", "Invite", "Create workspace") may use 16px text.
- **Ghost / secondary button**: `bg-white/3 shadow-edge text-paper`, radius 8px, padding 6px 12px, 14px / 400
  ("Data", "Analytics", "Cancel", "Create New Workspace").
- **Raised button** (Figma "Buttons [1.1]", e.g. Manage People / Settings in the workspace switcher):
  `bg-raised bg-linear-to-b from-white/7.5 to-transparent border border-white/8 shadow-raised text-paper`, radius 10px,
  padding 8px 12px, 13px / 400.
- **Destructive button**: `<Button variant="destructive">` (#fb2c36 fill, white 14px / 500 text, lit 1px top edge,
  1px drop), radius 10px (`rounded-[10px]`), height 32–40px. Never recolor `variant="primary"` with `[--btn-bg:…]`: the
  button's inner surface overrides it.
- **Quiet destructive button** (template view's Delete template, Archive's Empty archive / Delete … forever): no solid
  red. `danger-wash` (7%; the Archive's `-soft` 5%) fill, a 1px `danger-edge` (25%; `-soft` 15%), 16/19 `danger-ink`.
  The solid coral button is for the confirm itself.
- **Loading buttons** (`LoadingFaces`, `@forms/ui/loading-faces`; every button that waits on a request): the button keeps
  the colour it has and the label stays. At rest it is the label's width. Loading, a 12px spinner and an 8px gap take
  their own room, so it widens by 20px, keeping its padding, and the width glides there and back (`useWidthTween`) once the
  spinner has faded. Never lay the spinner over the label, and never draw your own spinner. A button that can't change
  width (a fixed `w-*`) gets a `min-w-*` plus padding instead (Collaborators / Project settings Invite
  `min-w-[64px] px-[10px]`, Settings `min-w-24`).
- **Template gallery** (Figma 346:16832): modal `bg-carbon border border-smoke rounded-gallery shadow-gallery` over the
  dialog scrim, header 20px `text-paper` with a `border-smoke` rule, three-column masonry (gap 14px) of cards
  `border border-field rounded-card` whose name bar is `bg-plate p-2.5` with a `bg-carbon rounded-lg` use-count chip.
- **Template view** (Figma 3413:52695; admins 3413:54487; `ExpandedTemplatePreview`): a tile opened in the gallery. The
  preview: header 16px down, 14px in: Go back 102 × 39 (`bg-bone/8`, `white/8` edge, radius 12, 18px chevron 4px before
  16/19), then at the right, 12px apart, the web / mobile switch 84 × 35 (`void` track 2px in, 40 × 31 segments, 16px
  icons, `segment` pill) and Preview 109 × 35 (the raised button at 16/19, 18px eye; opens /template-preview in a new
  tab). 14px under it, the stage 16px in from the sides and bottom: radius 12, `bg-plate`, `smoke` edge. A 1px
  `white/5` line, then the 280px panel (16 / 12 / 12 in): the name 24/29 medium, 32px under it Get this template (35
  tall, 10px sides, `snow`, 16/19 medium black, 16px ↗); admins have Delete template at the foot (256 × 35, `danger-wash`
  fill, `danger-edge` 1px, 16/19 `danger-ink`). Icons are Figma's, in `public/template-view/` (drawn with `rail-icon`).
- **Editor left panel** (Figma 379:21780): 282px pane `bg-carbon border-r border-smoke`. Tab bar block 56px
  (`p-[10px]`, `border-b border-smoke`): track `bg-void rounded-[12px] p-[2px]`, segments 14/15 `text-fog`, active
  `text-paper` on the sliding `bg-segment rounded-[10px]` pill (`useSlidingPill`, `.t-tabs-pill`). Elements tab: one
  card per step, 12px apart, `bg-carbon rounded-[8px] shadow-card-rest`; header 34px `bg-white/10` (grip `text-grip`,
  title 13/21 wght 449, 3px `bg-fog` dot, count chip `bg-white/10 rounded-[30px]` 12/19 `text-mist`, a 24×20 "+", an
  8.4×6 chevron); rows 44px with a `border-smoke` rule between them: a 32×24 pill in the field type's Insert Element
  tint holding a 16px glyph, then a 13/21 `text-paper` label; selected row `bg-row-active`, hovered `bg-white/[0.03]`.
  Under the cards the quiet pill button "New Step" (`bg-pill border-pill-edge shadow-pill rounded-[46px]`, 16/20
  `text-fog`). Motion: the card body opens and closes as an accordion (grid rows, 250ms) while the chevron flips.
  Layers tab (Figma 122:2966): rows run edge to edge, 28px (6 + 16 + 6), 2px apart, 6px above and below the list. A
  node that holds others: a 7×5 `text-disclosure` caret at 14 + 20 per level, then its 16px glyph, then the name; a
  field or content node: a 14px glyph 22px further in, no caret. Names 13/16 `text-fog` in every state; selected row
  `bg-white/4`, hovered `bg-white/[0.025]`; the caret turns 90° in 150ms.
- **Canvas bar** (Figma 411:23134, above the canvas column): 56px `bg-carbon` with a `border-smoke` rule; centred: a
  28px phone-width toggle (`text-caret`), the step picker (178×34, `bg-bar-field border-smoke rounded-[12px]`, 14/20
  centred label, `text-grip` caret), a 28px Preview eye; right: Share (62×33) and Publish (72×33), on the editor tab
  only (the Database and Analytics tabs have no header Share). The step picker lists the form's views: every step,
  then "Submitted" (the after-submit screen); choosing one shows it on the canvas. **Step tabs bar**
  (Figma 411:23452, under it, closed by default): 50px, a 24px hide chevron, then centred step tabs 31px tall (current
  `bg-segment rounded-[10px]`, others `bg-bar-tab rounded-[8px]`, 13/15), 6px apart: pages only, no Submitted. A 30px
  `bg-pill border-pill-edge rounded-[10px]` "+" sits 4px after the last tab and shows only while the row is hovered or
  focused (always on touch); on a single-page form it adds a page and makes the form multi-step. Tabs drag to reorder
  (`useReorderRow`; Alt + arrow keys, announced), the dragged one lifts on `shadow-float`.
  A 28×24 tab with a down chevron hangs under the bar's left end while it is closed. Motion: the tabs bar slides down
  from under the canvas bar (grid rows, 250ms), the canvas width eases to 390px for the phone toggle.
- **Canvas rings** (`canvas/rings.ts`): an element's ring is white in the difference-blended indicator layer and sits
  6px outside it in every state (`ELEMENT_RING`, `outline-offset-[6px]`), so it never lies on the element's own border
  and hover → select changes only the stroke: hovered 1px dashed `white/70`, selected 2px solid, typed in 1px dashed
  `white/40`, parts open 1px dashed `white/40`. A part's ring (label / input / help) is `parts` (Signal Orange), drawn
  unblended beside that layer so white always means the element and orange a part: the open part 2px solid, the part
  under the pointer (the one a click would pick) 1px dashed `parts/70`, both 2px out, 2px clear inside the element's
  ring. An Address part's frame is 2px out too. A peer's frame goes outside both, at 10px. One outer ring per state,
  never two stacked. What rides on the ring ("+", the logic and Hidden tags) is centred on its line, 7px
  out; rows above an element (Add logo / banner, Address "+ part") start 12px up, clear of it.
- **Inspector** (Figma 379:22133, the editor's right panel, 283px = 282 + its 1px left line): sections from
  `@forms/ui/panel`; a section body is 12px sides and 10px above and below with its rule drawn inside (inset shadow).
  A label + control row (`PanelRow`) is 43px: 4 + a 35px control + 4, label 13/14 `text-paper` in a 110px column, 12px
  gap; anything else in a section gets 8px above and below. A choice with a label goes in one row (`SelectControl
  inline`), never label above select. Each element's "Basic" section ends with the "Canvas handles" switch (shows or
  hides the arrows / drag handles on the selected node). The page has ONE Background control (theme panel); colour
  fields in a section share one popover that glides between them (see Motion).
- **Switch** (`@forms/ui/switch`, Figma 411:23234 on / 696:7202 off): track 28×16, thumb 12px and 2px from the edge
  when off, 13px and 1.5px when on (an optical correction: the black thumb on white reads smaller at 12), centred.
  On: `--color-switch-on` (white) track with a `--color-switch-on-thumb` (black) thumb; off: `--color-switch-off`
  (#0a0a0a) track with a `--color-switch-off-thumb` (#3e3f42) thumb; each state has its own track and thumb shadow
  (`--shadow-switch-*`). Hover shifts the track 8% towards the other end. Motion is the component's own: the thumb
  springs across, stretches on hover, squashes on press and can be dragged; colours change in 80ms.
- **Pill select** (`@forms/ui/pill-select`, Figma 544:16393 trigger / 544:17022 panel): a 27px pill `bg-chip
  rounded-[20px]`, 8px / 6px padding: a 12px icon (`text-fog`), a 12/15 `text-fog` label, the 12px up / down carets
  (`text-caret`); with no value a 6px `bg-destructive` dot and the placeholder ("Unlinked"). 97px wide on a question row.
  Panel `bg-switcher border border-smoke rounded-[12px] shadow-float`, 4px side padding, min 164px: a 12/19
  `text-pewter` header, then 29px options (16px `text-bone` icon, 13/21 `text-paper` label, a 16px check on the selected
  one), unavailable ones at 50%. At most 300px tall: the header stays, the options scroll under it with `scroll-fade`
  and no scrollbar. Motion is the menus': it grows from the trigger, and one `bg-white/8 rounded-[8px]`
  highlight slides between options; the pill presses to 0.96.
- **Insert Element** (Figma 427:24543, icons 515:6994; the editor's "+"): modal `bg-carbon border-[1.562px]
  border-smoke rounded-insert shadow-gallery`, 1083.124px wide; header 20/24 `text-paper`, 20px / 16px padding, ✕ 20px
  from the edge; then FIELDS / CONTENT / LAYOUTS groups (label 16/26 uppercase `text-fog`) of 256.939 × 54.743 rows in
  four columns, 2px apart: a 48×36 full pill holding a 20px glyph, 12px, then a 20/32 `text-paper` label. Each field
  type has its own pill tint (`bg-insert-<type> border-insert-<type>-edge text-insert-<type>-ink`); content, layout
  and untinted field types use the neutral pill (`bg-insert-neutral shadow-tile text-fog`). Motion: the menus' one
  sliding highlight (`useMenuHighlight` + `MenuHighlight`, radius 14.057px) follows pointer and keyboard, rows have no
  ring; pressing a row scales its pill to 0.96 (150ms `ease-glide`); open / close is the shared Dialog's.
- **Card**: `bg-card border border-smoke rounded-card p-3`; title 16px `text-paper`, meta 13px `text-fog`.
- **Active item** (nav row, settings list, tab, menu item): 36px tall, `px-2.5 py-2`, `rounded-[10px]`, 14px;
  active `bg-active text-foreground`, inactive `text-mist`, hover `bg-hover`; its group label
  12px / 500 uppercase `text-fog`, 8px above the list, rows 2px apart.
- **Sidebar**: `bg-sidebar` with a right `border-border`; nav rows 14px `text-mist`, active row
  `bg-active shadow-selected text-paper`; section label 12px uppercase `text-fog`; account chip `bg-obsidian`
  rounded 10px; Templates link `bg-white/3 border border-border` rounded 10px.
- **Menu / popover**: use `@forms/ui/menu` (`Menu`, `MenuTrigger`, `MenuContent`, `MenuItem`, `MenuSub`,
  `MenuSubTrigger`, `MenuSubContent`, `MenuLabel`, `MenuSeparator`; Radix underneath, so keyboard, typeahead and
  submenus work). Panel `bg-popover border-smoke rounded-menu shadow-float p-1.5`, items 2px apart, 14px
  `text-foreground`, `p-2 rounded-[10px]`, highlighted `bg-white/7`, open submenu trigger `bg-white/10`, ▸ chevron 12px
  `text-fog`; submenu header 12px `text-fog`; trailing meta 12px (`text-fog`, done/disabled `text-ash`). Motion: grows
  from the trigger with a 4px drift from its side (`animate-menu-in` 250ms from 0.96, `animate-menu-out` 150ms), and
  one `bg-bone/10` highlight slides between rows (200ms, `useMenuHighlight`, follows keyboard too); none under reduced
  motion. An action row that creates something ("New folder…") leads with a 14px `+`. A destructive row (Delete, Remove; `MenuItem destructive`) is `text-menu-danger` (#ff6666), not the buttons' coral. A ⋮ trigger: `text-fog`, hover `bg-hover`, open `bg-white/10 border-white/8`, press 0.96, hit area
  ≥36px via an `after:` inset.
- **Tooltip** (Figma "Tooltip [1.1]" 1506:23512; `@forms/ui/tooltip`, `SpatialTooltipGroup` for an icon rail): one
  look everywhere, from `lib/tooltip-look.tsx`. A `bg-tooltip` (#222425) box, radius 6, its 1px `smoke` edge inside
  (`shadow-tooltip`, with the soft drop), 4 × 10 padding, 14/20 regular `text-fog`, wrapping at 240px, and a 12 × 6
  tail pointing at the trigger ("Fill" = 38 × 28 + 6). `sideOffset` is the gap to the tail's tip (4). Don't restyle
  one with `className`, and use it for a control's hint instead of a native `title` (keep `title` only to reveal
  truncated text).
- **Toast** (`toast()` from `@forms/ui/toast`; Kobra's toast in our colours; one `<Toasts />` draws them): a pill on
  `bg-toast` (= the popover surface) with a `smoke` edge and `shadow-float`, 39 tall, at most 512 wide, 16/19 words, a
  status mark (Pulse Green success, Coral Red error, warning, info), an optional action (31 tall, 12px sides, 12/16) and
  a muted 14/20 description that opens it taller. Bottom centre by default; pass `position` for another corner
  (`notifyArchive` in `archive-ui.ts` uses `"bottom-end"` for restores and deletes: one stack per corner asked for).
  Pointing at, focusing or holding any toast pauses them all; a swipe dissolves one. Don't hand-build a toast, a
  snackbar or an inline "Saved!" line; for a result the person caused, call `toast()`.
- **Embed** (`EmbedDialog`; the Publish popover's Embed row under Link Settings): a full-window stage with no surface of
  its own (`max-w-[1240px]`, 16px off the window; a click on a gap closes, and so does ✕, a 28px `bg-onyx` round button
  level with the toolbar). It holds the real published form in the one iframe the code makes, on a mock website.
  **Toolbar** (the dock): centred, `bg-onyx border-smoke rounded-[14px] p-[5px] shadow-dialog`, 48 tall, controls 8px apart
  with 20px `smoke` dividers: Desktop | Mobile segmented control (14px icons, 15px line), "Height" 13/16 `fog` + Fit |
  Fixed (Fixed adds an 84px px field, `PanelNumberInput`, 10 per step), the Transparent switch (13/16), then the
  `</>` raised button (33 wide, 14px glyph) that opens the code (560px popover on `bg-onyx`, a `bg-obsidian` code box,
  mono 12/18) and the white Copy code (33 tall, radius 10, 14/17). **Stage** (`HostPage`): `rounded-[12px]` with a `smoke`
  hairline and `shadow-dialog`; a 36px browser strip (three 8px dots, "yoursite.com" 12/15, and three 14px page-colour
  radios Dark / Grey / Light at the right, `bg-card` / `host-page-grey` / `host-page-light`, 10 apart) over a skeleton site
  (nav 56, hero, the form, three cards, footer) in `host-*` colours that cross-fade 200ms; Mobile is 390 wide, the stage
  eases 300ms. Fit grows to the height the embedded form reports; Fixed shows a 40×4 `ash` drag grip under the form's
  bottom edge (`ns-resize`, arrow keys 10, Shift 50) with an `onyx` "N px" tag beside it while dragging. Transparent
  draws a dashed `ash/60` outline. The frame starts at opacity 0 and fades in, so the page shows through a load, never a
  white skeleton. The preview is `preview=1` (not counted as a view).
- **Dialog**: `bg-carbon border border-smoke shadow-dialog`, `rounded-menu` (settings), `rounded-dialog` (form dialogs:
  26px padding, ~345px content, title 20px / 500 `text-paper`, description 14px `text-fog`, 26–30px between blocks,
  one full-width primary button, a quiet text action like "Skip for now" under it on the right) or `rounded-sheet`
  (confirm, with an action footer `bg-obsidian` and a top `border-white/8`); close ✕ top-right in `text-fog`.
- **Confirm sheet**: use `ConfirmSheet` (apps/web/src/components) for every "are you sure": title, description, an
  optional error line, Cancel and one action (`tone` destructive by default, `pending` while it runs, its label a
  `LoadingFaces`). Don't hand-build another. Delete form (`DeleteFormDialog`) adds a caution strip under the title:
  `bg-notice-amber text-notice-amber-ink rounded-[10px]`, 8px sides, 14/20, a 16px mark 6px before the words. One line
  (32 tall) says the form moves to Archive and can be restored for the archive's days. A **published** form's strip is
  two lines (6 + 40 + 6 = 52, the sheet 20px taller than Figma's 2999:48066): the public link stops working now, and the
  form and its responses (when the count is known) can be restored for those days.
- **Project Settings** (Figma 529:13900 / 529:15454, `ProjectSettingsDialog`; the editor's Settings button): 938×568,
  `rounded-[14px]`, `bg-carbon`, its edge an inset shadow. Left: a list of 204×36 rows (14/20, `rounded-[10px]`) with
  one `bg-segment/50` pill sliding between them; right: the chosen page (Project: name, description, delete; Manage
  Collaboration: the Collaborators window's invite row, members and link access). Fields 39–40px `bg-field
  border-field-border rounded-[10px]`.
- **Conditional logic** (Settings → Conditional logic, `LogicSection` / `LogicSettings` in `form-editor`; a block's menu
  has "Add conditional logic", "/" and "+" open a rule there, the inspector's rule is the same rows). Never a card on the
  canvas.
  - **List**: the Notifications section's look. A `bg-settings-card border-graphite rounded-[12px]` card of rows
    (`bg-panel-field`, an inset `graphite` rule under each): a 14px `Split` icon and the rule's name (14/20, `fog` while
    unfinished) at 14px in, then what it does as chips 4px apart (the action "Show / Hide / Jump to" in `bone`, then up
    to a few targets and "+N more"; chip: 5% white, 24 tall, 8/2 in, 12/20), a ⋮ at the top right (Edit / Delete menu,
    160 wide). A rule with blocks above its question shows a 12/16 `paper` warning line ("2 fields are above its
    question"). "+ New logic" at the card's foot (graphite edge, `carbon` fill, 14/17); the empty state is a 9px-radius
    card with "No conditional logic yet", a 12/15 line and that button. Unfinished rules are never listed and are dropped on
    close. A rule checks one answer or several ("and" / "or"); the list says so in the row's name ("A is X and B is Y").
  - **Popover** (440 wide, `rounded-[14px]`, opens above "+ New logic" or the rule's row, steady while it's edited; a
    press anywhere outside it closes it, its own menus, tooltips, dialogs and toasts don't count; a press on a rule's
    row that just closed it doesn't reopen it): a 44px header ("Conditional logic" 14/17 medium `paper`, a ghost ✕, an
    inset `popover-divider` rule), 16px body, a 16px foot with "Delete rule" at the left (a 14px bin, `page-seg-danger`
    13/18, a plain text action) and the primary Done at the right. The body is the notifications' "When to send" rows
    (Figma 2611:49430): 31.146px pills (`bg-data-button`, `shadow-data-condition`, radius 8.899) of segments with a
    1.112px `white/8` seam, text 14.754/20.022 `data-value`, a 10px caret after the words. In order: one **When |
    question | is / is not | answer** row per condition, each led by "When", with the AND / OR join between two rows (a
    `smoke` line 28.101 in, a `bg-data-cell` pill, a line; one choice for the whole rule); "+ Add condition" (14/19.672
    `fog`) right under the conditions, a bin on a row when there is more than one; then **Then | show / hide / jump to |
    Fields ▾** (jumps go from the question's last page). Lead words are `fog`. The pickers are list selects
    (`variant="list"`, non-modal). The **Fields** segment ("Fields ▾" / "3 fields ▾") opens a list in PillSelect's panel look
    (`bg-onyx`, `shadow-select-list`, 33px rows, `bone` words, a tick each, scrolling past six); the picked fields also sit
    as tags beside "Then | show", wrapping onto more lines, each in the rows' own pill with a 14px `fog` ×. A field above
    the rule's last question is greyed and can't be ticked: the app's Tooltip says why ("Place it below “Q” to use it") and
    a **Move below** button beside it puts it straight under that question, ticks it, toasts and rings it on the canvas
    (one undo step). A rule still holding one shows the list row's warning. The question itself and a section holding it
    are left out of the list.
  - **Canvas mark** — "Logic applied" (Figma 3529:55360): a 12px icon (1px round lines) 4px before 12/15 words, 15 tall, at
    the label row's right on the label's first-line baseline (the label keeps room for it), in the form's own text
    colour (words 60%, icon 72%). The rule ("Shown if Plan is Pro") is a Tooltip on hover and while the block is selected;
    a press opens the rule in Settings. A hidden question's tag follows it; with no rule it stays on the top edge.
  - **Settings flash** (`settingsFlash`, the Inspector's panel): the panel's `panel-indicate` fill fades, and over it a
    1.5px `paper` inset stroke blinks twice and fades with it (`animate-panel-stroke`, 1800ms,
    `motion-reduce:animate-none`; the fill alone was easy to miss). Opening a rule doesn't flash it.
- **Import Data** (Figma 800:21072, `ImportPickerDialog` + `useImportPicker`; what the Import button opens): 496×408
  (1 + 56 + 350 + 1), `rounded-dialog`, `border-smoke`. Header 56px as the Collaborators window's. Body 18px padding,
  20px gap: a 255px drop zone (radius 10, `border-smoke`, fill carbon + 1.5% white = #1e1f20) holding, centred and 20px
  apart, a 26px upload icon (`text-fog`), "Import records" 16/24 wght 430 over two 14px `text-fog` lines, and a
  118×39 ghost "Browse a file" (radius 12, 16/19); under it one 74×39 white Import (radius 10, 16/19 medium),
  disabled until a file is chosen. States: file chosen (its name and size replace the first two lines, the button
  reads "Choose another file"), dragging (`border-paper/60`, `bg-white/[0.04]`), error (replaces the last line,
  `text-destructive`), reading (zone inert at 60%, Import loading, the window can't be closed).
- **Import Records** (Figma 848:10235, `ImportDialog` in apps/web): the 496px window of Import Data continued. Two
  60px cards (`bg-import-card`, radius 14; name 14/20, "N rows • M columns" 12/16 `text-fog`) joined by a dashed
  `import-dash` connector with a 22px chevron disc; a dashed divider; grey groups (`bg-white/10`, radius 12, 36px
  header 14/20 `text-fog`) over a `bg-carbon` list (radius 10, `border-smoke`, rows 49 or 45 with the line inside);
  selects 29px (`bg-onyx`, radius 8, 9px sides, 14/17, `shadow-data-select`, 10px chevron); one white Import, 35 tall.
- **Archive** (the data page's, `TrashDialog`; Figma 3439:71563 one row, 3435:70277 / 3447:54366 several, 3439:70864
  empty). The toolbar's Archive button reads "Archive · N" when it holds rows. Dialog: 670 wide (431 empty), `bg-carbon
  border-smoke`, **22px** radius, Figma's drop (`0 4px 4px black/12` + `shadow-dialog`) and a 0.5px top light; no ✕ from the
  shell, its own 14px `fog` ✕ (white on hover, a `bg-hover` wash and a 13px wider hit area), 83px header with its rule
  inside. Body 18px in, 20px between: a `bg-data-header` card (radius 12) with a 36px header row (Responses 200 wide,
  Deleted on 120, Expires 120, 48 apart; 14/20 `fog`, select-all checkbox in a 20px slot) over a `bg-data-cell` list
  (radius 10, `smoke/40` edge) of 44px rows (14/20 `bone`, the response medium, checkbox 10px in, Restore and Delete forever
  as 36px `fog` icon buttons 8 apart, each with a Tooltip; Delete forever turns `danger-ink` on hover). Five rows show
  (226px), the rest scroll under a 77px fade to `data-cell` with the 4px `data-scroll` thumb (`archive-scroll`;
  `useMoreBelow` decides whether the fade shows). A row with 3 days or fewer left reads `destructive`. Footer, right
  aligned, 10 apart: Empty archive (or "Delete 3 responses forever" once rows are ticked) as the quiet destructive 35px
  button (`-soft` wash, radius 10, 12px sides, 16/19 `danger-ink`) and Restore all (or "Restore 3 responses") on `snow` (35
  tall, 14px sides, 16/19 medium black); both act on the ticked rows when there are some, else on everything. Deleting for
  good asks `ConfirmSheet`; a restore or delete shows a bottom-right toast. Phones drop the Deleted on column. Empty: a
  tile, "Archive is empty" 16/24 medium and a 14/21 `fog` line (289 wide) saying rows wait here for the archive's days.
  The buttons, the 20px checkbox slot and the toast are shared in `archive-ui.ts`.
- **Settings → Archive** (`ArchiveSettings`; the data Archive's tools in Settings' rows, for projects, folders and
  workspaces): a Select all checkbox (12/20 medium `fog`, 13px in) above rows 10px apart, each with its checkbox slot,
  name · kind, days left, Restore and a 16px trash; the list scrolls between the heading and the footer under the same
  77px fade (to `carbon`) with the 4px thumb sitting 7px right of the rows, and the pane doesn't scroll as a whole. The
  same footer buttons are pinned at its bottom right. A restored row slides shut (`ArchiveExitRow`) as the list closes
  up.
- **Collaborators window** (Figma 434:26675, `CollaboratorsDialog` in apps/web; the editor header's Invite): 496px,
  `rounded-dialog`, no padding on the shell, three strips. Header 56px (16px padding, title 20/24 `text-paper`, a bare
  14px × in `text-fog`, the rule an inset shadow in `smoke`). Body 24px padding, 20px between blocks: "Invite
  collaborators" 16/19, a 40px `bg-field` field (email 14/20 + role menu 14/17) beside a 64×40 white Invite (`min-w-[64px]`:
  busy widens it by the spinner, see Loading buttons), a 12/15 `text-fog` line saying what the role allows (the error
  takes its place), then "Members with access" 16/19 `text-fog` over 40px rows 14px apart: the owner first (name
  16/19, "owner"), members 14/17 medium `text-bone` with a role menu. Footer 79px `bg-sheet-footer` (rule inset,
  white/8): a 39px `bg-field` access field (padlock, 16/19, caret; radius 12) and a 97×39 raised Copy that becomes a 110×39 "✓ Copied!" for 2s
  (Figma 529:13674: the width glides 250ms, icon and label swap; the field beside it gives up the 13px). The access field opens PillSelect's list panel (Figma 529:13757): as wide as the field, 115
  tall with three 33px rows, each a 16px `text-fog` glyph 10px before its label, a tick on the chosen one. The field shows the chosen option (its 18px glyph cross-fades, the label text-swaps):
  `LinkAccessSelect`, shared with Project Settings.
- **How did you find us?** (`HeardFrom`, onboarding; asked once, right after sign-up, before the walkthrough): the
  496px windows' build (Collaborators, Import Data): `rounded-dialog bg-carbon border-smoke shadow-dialog`, no padding on
  the shell. Header 56px (16px in, title 20/24 medium `paper`, inset `smoke` rule), body 24px with the answers as chips
  8px apart (X, Instagram, YouTube with their 16px brand marks, then Referred by, Others, AI Recommended…), a 79px
  `bg-sheet-footer` (inset `white/8` rule) with one full-width white Submit (39 tall, radius 10, 16/19 medium) that waits
  for a pick. **Chip** = the ghost button at a dialog button's radius: 36 tall (20 line + 7 + 7 + the 1px edge), `bg-white/3
  border-white/8`, radius 10, 14/20 `paper`, 11px sides, a real radio under it (arrows move the pick); hover `bg-white/5`,
  picked `bg-active shadow-selected`, keyboard focus the 1px `ring-focus`, press 0.96. "Others" opens a 36px text box
  (the dialog input, 12px under the chips) and Submit then waits for words too. 1 + 56 + 128 + 79 + 1 = 265 tall. It
  can't be closed except by answering (no ✕, no Escape, no outside click).
- **Feedback pill** (`FeedbackButton`; the dashboard only, the editor and data page have panels there): fixed bottom
  right, 20px in, on the sidebar's fill (`bg-sidebar border-smoke/40 shadow-float`). Closed: a 36px full pill (11px
  sides, 16px lightbulb 8px before "Feedback" 14/20 `mist`; hover `bg-white/7`). A click grows the same surface into a
  340px card, corners 18 → 14 (one surface on a spring, not a modal over a pill). Card: a 48px header (16px icon, title
  16/20 medium `paper`, a 28px ghost ✕ at 10/10), then 14px sides and 12px between: a 13/18 `fog` line, Suggestion | Bug
  segmented control, a 13/18 medium `bone` label over the dialog text input (88 tall, radius 10, 14/20), and a 32px
  primary Send (radius 8, 12px sides) at the right with the error to its left. Screenshots are pasted into the box or
  dropped on the card (no picker button), 48px thumbnails (radius 8, `smoke` edge) with a spinner while they upload and
  a 18px ✕ on the corner. Sent: an 8px `success` dot with a 15% halo, "Thanks, it's sent." and "Send another" as a
  `fog` underlined link. Esc, ✕ or a click outside (only while nothing is typed) closes it and focus returns to the pill.
- **Person / item row**: 40px round avatar (or `bg-obsidian` icon tile), name 16px `text-paper`, detail 14px
  `text-fog`, status or role on the right (14px `text-fog`, or a role badge).
- **Text input**: `bg-field border border-input rounded-lg` (10px in dialogs), padding 10px 12px, 14px
  `text-foreground`, placeholder `text-fog`. An invite row is field + role select + trailing button in one line.
- **Segmented control** (grid / list toggle): track `bg-obsidian` rounded 8px `p-0.5`, active segment `bg-active`
  rounded 6px with `shadow-selected`.
- **Count pill**: `bg-white/10 text-fog rounded-full px-2 py-1`.
- **Table**: frame `border border-smoke rounded-lg`, header row `bg-muted` 14px `text-fog`, rows 48px, dividers
  `border-border`, cells 14px `text-fog`. Row selection uses `Checkbox` (`@forms/ui/checkbox`, 16px).
- **Data toolbar button** (Figma 431:25250, selected 729:8572; `ToolbarButton`): 30px tall (18px line + 6 + 6), 10px
  sides, 8px between a 14px `text-fog` icon and a 14/18 label, radius 10, `bg-data-button` under a white 1.6% → black
  1% sheen, edge `shadow-data-button` (inside, adds no size), hover `bg-white/[0.06]`, press 0.96. **On** (a filter,
  sort, colour, hidden field is set): only the fill changes, `bg-data-button-active`; the label stays the plain name
  ("Filters", "Sort", "Color", "Fields") and the detail ("Sorted by 2 fields") goes to the tooltip and the accessible
  name, so nothing after it moves. **Two-part button** (`toolbarSegmentClass`; Group when grouped, Height always):
  left half the name in `text-data-heading`, right half the value + the 5.6×4 caret on `bg-data-button-active` with
  `shadow-data-button-seam`, 8px sides each, value half as wide as its value (Height | Short ▾ = 59 + 66.6). Its
  wrapper uses `useWidthTween`, so a new value glides the width instead of jumping.
- **List select** (Figma 620:14177, restyled 3423:68261; `PanelSelect variant="list"`, `DataSelect` on the Database tab:
  every select there uses it, and a filter's answer suggestions): panel `bg-list-panel` (#1d1f20, flat) in a 1px
  `border-smoke`, `rounded-[10px]`, no shadow, 6px in counting the edge (`p-[5px]`), at least as wide as its trigger, at
  most 280px; rows 33px (8px padding, 14/17 `text-bone`, optional 16px icon 10px before the label; the chosen one a
  16px ✓, stroke 1.1), 2px apart, one
  `bg-option-hover` highlight sliding between them. An optional footer under an inset `smoke` rule holds a toggle that
  belongs with the choice. After a pointer pick focus does not return to the trigger (no ring left behind); after a
  keyboard pick it does.
- **Height menu** (Figma 628:15663; `RowHeightMenu`): Short / Medium / Tall / Fit Content, nothing else (no Extra tall,
  no Wrap headers). Panel 142.6 wide: 1px `smoke` edge, `bg-switcher`, radius 10, 6px padding, `shadow-select-list`;
  rows 35 tall, 8px sides, radius 8, 2px apart, Figma's 14px glyph 8px before a 14/19 `text-bone` label, a 14px tick on
  the current one; `bg-option-hover` highlight (`MenuContent`'s `highlightClassName`).
- **Kanban** (Figma 884:12947 / 904:14051; `KanbanView`): lanes 291.75 wide on `bg-data-canvas` (Figma's at 1197 with
  four), however few, a 1px `smoke` line right of each, then the "+" column (Add group; 30 min, it takes the rest so the
  header line runs to the edge); Expand makes one lane the whole width. A new kanban comes with its own empty Status
  field, so it opens straight onto one "Uncategorized" lane holding every record. Lane header
  55 tall: 12px around a 30px tag, a 4px `bg-fog` dot and the count (14/15 `text-fog`) 10px apart, a `smoke` line under;
  More (tag colour) / Expand / Add record as 28px icon buttons on hover. Body 18px around, 14px gaps; an empty lane
  says "No record" (14/15 `text-fog`) 30px down. Card: `bg-onyx`, 1px `smoke` edge, radius 10, 10/8 padding, 14/20
  white title (38 tall alone), `shadow-record-card` (Figma's soft drop: the one resting-card shadow); fields 12/20 `fog`
  label over a 13/20 white value (a long answer too: Figma says 150% but lays it out 20px a line). "Add record": no fill, `drop-shadow-kanban-add`, 118 × 34. Tags (`TagPill`): radius 28,
  1px edge, 10px sides, 16/20 in a header (30 tall), 13/21 on a card (25). Tag colours are data colours (`TAG_STYLES`
  in `OptionPill.tsx`, picked per group like row colours): grey, yellow, red, green are Figma's; orange, blue and
  purple follow their recipe. "Uncategorized" (no status) is always first and grey. A header tag is at most
  "Uncategorized"'s width (132) before it truncates; the hover icons overlay the header's right end, taking no room.
  Cards start folded (title only, 38); a click unfolds the fields (grid rows 0fr → 1fr, 200ms `ease-glide`; empty
  ones show "—" in `text-ash`), Open (`PanelRightOpen`: the record sidebar), Move to and Delete (a red bin; the page's delete confirm) show
  top right on hover. No side panel on the board: on an unfolded card a
  double-click (or F2 / Enter) edits the title or a value in place with `CellEditor`'s `card` mode (same type, a
  textarea as tall as the text), so nothing moves. Dragging (904:14739): the card tilts −2.7°, its place closes up,
  the lane under it (its own too) takes `bg-paper/2` (#161717 → #1b1c1c) and, in another lane, a 1.5px white
  line (4px in) marks the gap where it lands.
- **Gallery** (Figma 916:15078; `GalleryView`, `RecordCard`): cards on `bg-data-canvas`, 18px in and 18px apart, as
  many across as fit at ≥254.75 (four at 1197: 276.75 each), all one size. The card is built from the kanban's parts
  (`recordCardClass`, `CardField`, `CardValue` from `RecordCard.tsx`): a one-line title, then fields 12px apart (user:
  even gaps, not Figma's extra 20px after the first) in Figma's order (`galleryFields`): a description (first long
  answer, else first field), the status as its tag, one more field, and last the created time ("Submitted at" /
  "Created"). Each field has fixed room (status 25, long answer 2 lines, the rest 1, "…" past it), so every card is
  279 with Figma's fields. Toolbar: Filters, Sort, Color, Group, Fields (Height stays the grid's). Color = the grid's
  3.5px bar down the card's left edge; Group = the grid's 45px group header (`GroupHeading.tsx`, shared) over each
  section's cards, foldable. A click anywhere opens the record. "Add row" is a dashed `smoke` card outline.
- **Record sidebar** (`RowDrawer`, no Figma frame: built from the data page's parts): 420 wide, `bg-data-canvas`, a
  `smoke` left edge, `shadow-panel-popover`. Header = a kanban lane header (55 tall, `smoke` line under, 18px in): 14/20
  title, a 4px `fog` dot, "3 of 25" 14/15 `fog`; 28px `fog` icon buttons (delete, ✕; no ↑ ↓, the keys still step) and the toolbar's Edit
  button; editing, a ← before the title goes back to the details. Body 18px in, sections 24 apart: a 12/19 `pewter` heading over a gallery card of fields (12/20 `fog` label,
  13/20 white value shown whole, a status as its tag). In the gallery a card click opens it, the next click on any
  card closes it; in view mode a click anywhere outside it (not its menus/dialogs) closes it too.
- **Create a view** (Figma 916:16104; Create New / the Views "+"): the view "…" menu's panel (`DataActionMenuContent`,
  radius 14, 6px in, 2px gaps) 193 wide, no header, opening to the trigger's right (6px off, tops level); rows 179 × 36, 10px sides, an 18px Figma glyph (`newGrid`,
  `newGallery`, `newKanban`) 12px before a 16/20 `bone` label: "Grid view", "Gallery", "Kanban" (no List: no such view).
  Picking a type opens the **Name** box in its place (922:20441, 266 × 128, same panel, 12px in, 20px gaps): "Name"
  13/16 `bone` over a 240 × 32 panel input (radius 10, "e.g. Hiring pipeline"), Cancel (61 × 25, 14/17 `fog`) and
  Create (64 × 28, `bg-snow` 14/20 medium black, `shadow-snow-button`) 4px apart at the right. Empty = the suggested name.
- **Choose a Stacking Field** (922:20592 / 922:21044; `StackFieldPicker`): a kanban whose field was deleted shows
  this card centred on `bg-data-canvas`, toolbar hidden: 409 wide, 1px `field` edge, radius 14, `switcher`; header 12px
  around an 18px white title over a `smoke` line (47); body 12px in, 18px gaps: 16/24 `fog` description, the
  single-select fields no other board stacks by as 31px rows 12px in (8px around a 14px circle 10px before 14/15 white; chosen = `bg-white/10`,
  filled `switcher` circle with a `smoke` edge and `shadow-radio`; others a white/7 ring), 2px apart, then "+ Create New"
  (14/18 `data-ink`), then Done (59 × 32, `snow`). Nothing starts chosen: Done with no pick
  goes on to the new-field card. 273 tall with two fields. Another board's field is never listed (picking it would copy
  that board); Duplicate is the way to that.
  Create New swaps the card for 922:21232 (351 × 181, same edge and fill, no header, 12px in, 18px gaps): "Go Back"
  (18px ‹ 4px before 14/21 `fog`, 29 tall; Escape too), 13/16 `bone` "Field name" 6px over a 325 × 36 input (radius
  10, 9px in, "e.g. Tag"), Done at the right. It makes a single select with no options and stacks the board by it.
- **Views list** (Figma 270:39216, the Database tab's sidebar): 36px rows (20px line + 8 + 8), 10px sides, a 16px
  `text-fog` icon 10px before the name; the current view sits on one `bg-segment/50 rounded-[10px]` pill that slides
  vertically between rows (`useSlidingPill(id, { axis: "y" })`).
- **Create New Form** (`NewFormButton`, Figma 3121:62000's window): 344 × 324, 20px corners, three rows of 68 (42px tile, 16/19 title, 13/20 line), asking how people will answer: Normal form (`start-scratch`), Voice chat (`start-voice`), Chat (`start-chat`). Normal form opens the editor, whose blank canvas offers AI and templates.
- **Chat builder** (`EditorShell`'s `builder`, `builder/`: `BuilderPanel` (script), `BuilderInspector`, `QuestionCard`, `script.ts`; every chat or voice form, the only place they're built): no canvas and no full editor. Three columns after the rail: the chat (the left pane, resizable 282 to 480 on the shared width cookie, `smoke` right edge), the script (`minmax(0,1fr)`, `bg-background`) and the inspector (320, `bg-carbon`, `smoke` left edge). All three headers are 56 with their line inside. **Chat**: "Build with AI" ("Chats" in the full editor), 16px around the messages and composer, body text 14 instead of 13, no pick button. **Script**: header `bg-carbon` with an inset `smoke` hairline, 20 / 12 in: a 26px `white/7` tile (6 round) with the solid white mic or bubble (never the kind's colour), "Call script" ("Chat script") 14/17 `paper`, then on its baseline a 13/16 `fog` meta ("6 questions · 6 required · ~2½ min", or the publish blocker, or "No questions yet"; under 900 of pane "· N required" goes before it truncates), a 22-tall "Building" pill (`white/5`, a pulsing 6px `paper` dot) while a reply runs, and Preview and Publish portalled in at the right. The body scrolls and fills the pane edge to edge, at least its height: every band is one pane-wide grid (`SCRIPT_GRID`) of 56 (the time, 12/22 `fog` tabular, right-aligned 20 in) | 22 (the marker) | the form's lane (flex, 10 short of the gap) | the person's column (`minmax(260px,30%)`, its words 24 in), 14 apart. The person's column runs the script's whole height, lane header to bottom: a `builder-card` fill under the turns and a 1px `graphite` left edge over them (a selected turn included). A sticky 44-tall lane header ("The agent says" / "The caller", for chat "The chat says" / "The person", 12/15 `fog` with 14px icons, `bg-background`, `smoke` hairline under) sits over the turns. Under 600 of script the person's side goes under the form's (8 down) and the column's fill and edge go. A turn is a full-bleed band, no radius: its columns centred, 16 over and under, an inset `graphite` hairline under it; it's its own height at least and grows to 112 while the script is shorter than the pane (`flex-[1000_0_auto] max-h-[112px] min-h-min`, CSS only), then a slack between "Add a question" and the ending takes what's left, so the ending and the end mark sit on the bottom edge; with more than fits it scrolls and the slack is 0. The line is 1px `smoke` through the markers' middle, drawn per row (`MarkerCell`: pieces above and below each marker run past the row, which clips them), so it's unbroken through rows of any height: solid from the first marker, dashed from "Add a question" through the slack, solid through the ending to the end mark. Markers are 22 round `obsidian` (opaque, so the line stops at them), 12/15 `mist`. Hover `bg-hover` across the band; focus an inset `focus` ring. A question: the question as asked (`chatQuestion`, 15/22 `paper`, up to two lines) over "Short answer · Required" (or "Optional") 12/15 `fog`, plus "Shown if …" when logic decides; the person's lane has the kind's 14px icon and how it's answered (13/16 `mist`), then the options as 24-tall `white/6` chips with a round or square mark (6 then "+n more") or a scale's or rating's numbers as 24-tall `white/6` cells. Selected: the whole band `builder-card-open` with an inset 1px `smoke` ring, its marker `paper` with black text. It drags to reorder (`DropMark`, on the band's own edges; a `grip` handle at the gutter's left on hover). "Opens with" first and "When they finish" last (and "Says" between) are a 12/15 `fog` caption over 15/22 `paper` words, their marker and time on the words; a click turns them into a box there, saved on leaving; the person's lane says "They press Start talking / It speaks first" and "The call ends / Their answers are saved". "Add a question" (14/22 `fog`, a dashed `smoke` marker, "Or ask for one in the chat" 12/15 `fog` beside it; 12 over and under, no hairline, never grows) sits on the line before the ending, which has a hairline over it too. The end mark, in a 56 band at the bottom, is a 7px `smoke` square at the total, "Times are estimates, if they answer every question". Times come from one `timeline()` (rough seconds per answer type plus the words spoken, or read in a chat), so the header, the gutter and the total agree; the header rounds to the half minute. Empty: a sample conversation in chat bubbles fading out by a mask, "Your call starts here" (or chat) 14/18, a 13/18 `fog` line and "Or add a question yourself", centred in the pane. Empty space deselects; ↑ / ↓ step between questions and Esc deselects when focus isn't in a text field. **Inspector** follows the selection (the store's `selectedId`): a question in the script opens its editor, anything else shows the form's settings. Nothing selected: "Form settings", with the kind ("Voice" or "Chat", 12/15 `fog`, its 14px glyph) at the right. On a voice form a section 12 in: "How the call behaves" (12/15 `fog`) and five read-only facts (16px `fog` icon, 13/17 `mist`, an optional 12/15 `fog` line), all true of the call today. Then `ConversationAccessPanel` (password, closing, limit, duplicates, emails and notifications). Voice or chat is chosen in New project and isn't offered here. A question selected: "Form settings › Question N" ("Form settings" a `fog` button that deselects, a `crumb` chevron, N `paper`) with ↑ / ↓ 28px icon buttons at the right. The editor's sections are 12 in, split by `smoke` hairlines: "The agent asks" with the question in a growing box ("Asked as …" under it when the words differ; a question added by hand comes focused with its words selected), "The caller answers" with Answer (a 196 × 34 select: A short answer, Pick one, A score on a scale…; only said for kinds with their own stored shape), the kind's few settings (options via `OptionRows`; a scale's range and ends; a rating's top number; a number's limits; Yes / No's words) and Required, then a foot: Ask Ranobi (secondary, 32 tall, filling the row; Tooltip "Change this question with AI"), Duplicate and Delete (32px icon buttons with Tooltips, Delete's hover `danger-ink`). Delete removes the question at once and toasts "Question deleted" with Undo (the store's undo, while nothing else has changed since). Preview's Tooltip says the preview is typed and voice works on the published link.
- **Voice screen** (`VoiceScreen`, `f/[slug]`; a voice form's public page, so it's in the form's own colours in form-kit.css, which are this file's on a new form's Dark theme): opens with the page, and a press starts the call. One shape through every state: a 168px round `currentColor` 4% disc with a hairline edge holding five 6px `accent` bars (88px when a question's input is up, 120 under 680px tall), the words under it. Ready: the form's name 24/32, 15/22 `muted` line, a 44-tall white "Start talking" (radius 12, 16/20 medium), "Prefer to type?". Microphone prompt: "Allow your microphone". Connecting: it has to read as "wait", never as their turn: two slow rings leave the disc and the bars stay down as dots that travel, whatever they say, under "Connecting…" and "Just a moment. It will speak first, then it's your turn."; only Type shows, and it stays there until the agent speaks. Live: its words 24/32, what's heard or the status 15/22; thinking is the bars as a travelling dot wave, speaking is the bars moving at their own paces, listening is their voice with the disc's outer ring following it. Foot: 52px round Mute (once it's live) and Type with 12/16 labels, then the 12/16 AI line. There's no End: the call ends when the form is sent, and Type is the way out before that. Nothing here animates on load, and reduced motion stops it all.
- **Form chat link chip** (`chat/link-chip.tsx`; a link in a sent message): drawn as a mention, not an address: the form
  builder's 14px favicon (round; a 14px `Link2` in `fog` when it won't load) 4px before its name in medium `paper`,
  radius 4, the whole address in a Tooltip (320 max), a new tab on click, underline on hover, 1px `ring-focus`. Typed
  text that has no link is left as it is. The chat's prompt deck: a new prompt rises into the bottom place without
  fading in; only a card leaving for the deck fades (`animate-prompt-rise`, 450ms).
- **Admin tables** (admin analytics → Published, Feedback, Voice; `PublishedView`, `FeedbackView`, `VoiceView`): a plain table on the panel,
  rows divided by an inset `border` shadow (`shadow-[inset_0_-1px_0_0_var(--color-border)]`, none on the last), scrolling
  sideways rather than squeezing a link (`min-w-[920px]` / `[900px]`). Published: title, public link (new tab), time
  published (hover: first publish and versions), the owner's email (truncated, whole on hover), and Responses with an eye
  beside a count above 0 that opens them; 30 a page with the Data page's pagination bar across the foot; two cards above
  (forms live, their responses, each with the change against the previous period). Voice: four cards (spent, calls, per
  call, per minute), then each call's form, start, length and four costs with the total last, a `~` on an estimated total. Feedback: when, who, the message in
  full, and an Assets column of 44×32 screenshot thumbnails (radius 6, `smoke` edge, up to four in 228px). **Responses
  dialog** (`PublishedResponsesDialog`): `size="xl"`, `rounded-menu`, at most 640 tall; a header with 16px/20px/56px padding
  and an inset `smoke` rule, then a table (Name, Email, Location, Submitted; latest first, 500 at most, saying so when
  there are more) that scrolls under its sticky header; loading rows are 28px `bg-card` pulses. Days in analytics are IST.
- **Empty state**: centered 32px icon tile (`bg-obsidian` rounded 8px), title 14–16px `text-foreground`, body
  `text-fog`, a primary button below.
- **Splash** (OriginKit Builder, `Splash.tsx`, splash.ts; the builder UI prototype's `/splash`, 30 Nov 2026): the whole
  window while the app opens, over everything (z 100), on `home-panel`: Home's flame (`FlameBackground`) filling it, and
  centred the emblem 48px (`emblem.svg`, the prototype's logo with its inner light), 14 to "OriginKit" 44/44 600 −1.98px
  `font-home` `home-fg-1`. **Entrance**: the fire fades up (2s ease-in-out), the emblem grows into focus (from 0.9 and a
  3px blur, 1.4s after 0.2s), the word slides out from behind it (6px, a 2px blur, 1.4s after 0.45s), both on
  cubic-bezier(0.16, 1, 0.3, 1); it plays in a window not in front too. **Exit**: 2.6s at least (1.2s with reduced
  motion, which draws it all at once and still), longer until Home's list has come, 8s at most; then the whole splash
  fades off the app under it in 450ms (`ease`). A click, Escape, Enter or Space skips it. The macOS window opens on its black.
  The prototype's "Updating to v…" line and bar aren't built: the app quits to swap an update in, with no window to
  show them in.
- **Project view, the prototype's look** (the owner's call, 30 Nov 2026; the builder UI prototype's /draft and /draft/new,
  antonyraphy23-coder/originkit-builder). It is drawn as said here; the sections named below say what each part does, and
  where their sizes or colours differ from these, these hold. **Roles**: everywhere in the app (theme.css `.dark, [data-look="project"]`; "Which tokens a surface takes")
  every chrome role takes Home's greys
  (`paper` `home-fg-1` … `ash` `home-fg-4`, `app-panel` `home-1`, `overlay` and `popup` `home-2` with a `home-line-3` edge,
  `pill` `home-3`, `rule` `home-line-1`…). In a project's tab (`[data-look="project"]`, set by ui/TabPane.tsx `look`, the
  tab's own menus and popovers included) the font is Inter at -0.15px. **Frame**: the window is `home-0`; the
  panel `home-1`, radius 12 (14 with the Layers card open), its 1px `home-line-2` edge drawn over its content and kept clear
  of it (1px padding), right under the 44px strip (the prototype's is 40; the traffic lights are centred on 22). **Tabs**:
  220 wide (120 at least), 15/20, the strip's whole height; one behind is its name alone, `home-fg-3`; hovered, `home-fg-2` on
  a faint chip (white/4, 28 tall on the name's line, radius 8, 6 clear of the tab's ends whatever is in front; the owner's
  reference, 30 Nov 2026), one for the row, which fades in where the pointer comes in and slides with it from tab to tab. A 16px `home-line-3` line **only between two
  tabs behind** (the owner's call, 30 Nov 2026): none at the row's ends or beside the tab in front, and none beside a hovered
  one; the one in front runs into the panel: `home-1`, a `home-line-2` edge, radius 10 at the top, 7 down and
  28 tall, two 10px inverted feet (`tab-feet`) to the panel's top edge, no line under it (the strip is over the panel's edge; the Layers card, over the strip, keeps its own line whole; the owner's call, 30 Nov 2026); every tab's ✕ (20px, radius 4, a 16px glyph at 1.4 in `home-fg-4`, `home-fg-1` on `home-4` under the pointer; 10 from its edge, 4 inside the hovered chip all round) only on
  hover; its status in its view glyph's place (Tab strip). New tab is 8 after the last tab, in front or not; none on Home. The first
  tab is 18 after Home, in front or not: no tab ever moves with a switch (Tab strip). **Top actions** (in the strip's slot, 6 apart, 8 from the right): 30 tall, radius 6, 12 in
  by words and 10 by a glyph or dot, 13.5/18, 8 between parts, 16px glyphs; `home-1` with `shadow-edge` (hover and open
  `home-3` with `shadow-edge-strong`); GitHub alone is its mark in a 30px square with no edge or fill (`home-3` hovered and open); Share has the people's 20px avatars, else the
  account's own flame disc, 8 in; **Publish** is white (`home-action`, `home-action-hover` hovered and open), 500 `home-action-fg`, no edge, no dot once live; on an empty site it's held
  ("Build something first"), grey `home-3` with `shadow-edge`, its words `home-fg-4`. **Rail** (Activity bar): 56 wide, 8 from the panel's top; the 26px flame
  (hover or focus: the back arrow on a 36px `home-2`), 20 to the views, 6 apart: 36px squares, radius 6, 18px glyphs (stroke
  1.6), `home-fg-3` (`home-2` / `home-fg-1` hovered; on, `home-3` / `home-fg-1`): Layers, Canvas, Database, Assets,
  Analytics (the owner's order, 30 Nov 2026; Code left the rail for the canvas bar on 1 Dec); a 24px `home-line-2` hairline 10 either side, then Settings (the dialog). Plugins is the status bar's.
  **Layers card** (Outline panel; a codebase's outline has the same card, `ui/PanelHeader.tsx`): 264 wide from 1280
  of window (240 under), `home-2` with its own line laid over the panel's at the left, top and foot, a `shadow-edge-strong` ring over what's in it, not a border (`PANEL_CARD`, ui/PanelHeader.tsx; the owner's call, 30 Nov 2026), radius 14 but for its bottom right. Its header 48: the title 500 13.5/20, 26px icon buttons (14px glyphs,
  `home-4` hovered), no line under it (the owner's call, 2 Dec 2026). Body 6 in. A group's label is 32 tall, 6 over
  it, 10 in, 500 12/18 `home-fg-3`, its + on hover. **Pages**: 28px rows, radius 6, 10 in, a 14px file glyph 8 before 13.5/20
  a quieter grey, halfway from `home-fg-2` to `home-fg-3`, its glyph `home-fg-4`: a step down, never a fade, as the other
  pages aren't disabled (`home-4` and `home-fg-1` hovered; the owner's call, 3 Dec 2026, in place of half opacity), the
  one in view 500 `home-fg-1` on `home-5`, a press shows it; a `home-line-3` line 8 under them
  (`ui/PageItem.tsx`; an imported codebase's page also has its address, 400 12/16 `home-fg-4` at the right, which gives way
  to the title and to the ⋯ drawn over it on hover, and a page under another's address 14 further in). At the
  card's foot, under the scrolling list, the project's framework (`FrameworkNote`; the owner's call, 3 Dec 2026, in place
  of a mark in the status bar): "Built with" `home-fg-4` and the framework's name `home-fg-3`, 12/16, 40 tall, 16 in
  (with the group labels), a `home-line-3` line on top; no hover, it only says. Its name only, never a logo: most
  frameworks' logos aren't licensed for a commercial app, recoloured least of all (the owner's call, 2 Dec 2026). Then
  the page in view's own label and its tree (ui/Tree.tsx), **as Figma's layers** (the owner's call, 1 Dec 2026, in place of
  the prototype's gaps, grip and in-view bar): 28px rows, none between, 14 a level from 4, an 18px chevron slot
  (shown only while the tree is pointed at or has the keyboard), 4, a 14px glyph, 8 to the name, a group line down what each open row holds ("Trees"); a section's glyph
  (# for one written for the site, the component's for a library one) and 500 name, under it its **layers**: a frame `hash`,
  a stack `rows-3`, text `type`, a link `link-2`, a picture `image`, a component `component`, each 400 with its chevron when
  it holds more; all closed to start with (the page's label has, on its hover before its +, **Collapse all**
  (`chevrons-down-up`; ⌥L in the tree), which keeps open what holds the picked rows, and with nothing else open **Expand
  all**); Add section (an empty page only), Forms. **What's picked is one block**: its row `home-5` and `home-fg-1`, every row shown inside it
  `home-3` straight under, rounded (8) at the block's ends alone, rows picked side by side joined. Only it and the section
  in view are `home-fg-1`; every other row is muted `home-fg-3`, `home-fg-1` while pointed at (all bright, the row at work
  didn't stand out); hover `home-4`, the row of what a tool points at in the page an inset `home-line-4` line, ⋯ 22px. A
  drag's line is 2px `highlight` from the names' column with a ring at its left end. Renamed in place: a 22px field
  (`home-1` in a `highlight` border, radius 4), its words selected. How it behaves is docs/agents/workspace.md "Outline".
  A project with sections opens with the card open, a blank one shut. **Canvas bar** (Preview toolbar): 48,
  10 in, over a 1px `home-line-1` rule (none with the card open), its middle centred. Middle, 6 apart: the **device**
  (a 28px square, a 15px glyph in `home-fg-2`; `home-3` with `shadow-edge` hovered, `home-4` pressed); the **address**
  (200×28, radius control, `home-2` with `shadow-edge`, `shadow-edge-strong` hovered or open, its parts 1px inside so
  no fill covers the line: the page's name 12/16
  `home-fg-1` 10 in, its path 6 after it in `home-fg-3` (the owner's call, 2 Dec 2026: the active page shown by name), 8 to a 13px chevron in `home-fg-3` that turns as the menu opens (202 wide); a 14px `home-line-3`
  rule; a 28px Reload, a 13px glyph in `home-fg-3`, `home-4` hovered); and, 2 more apart, the **open pair** (the same box:
  two 30×26 buttons, 15px glyphs, round a 14px rule: Open in browser, Full preview). At the end, **⋯** (32 square, a 16px glyph, `home-3` hovered, `home-4` open; its 240 menu: **Code** (checked while the
  Code view is up; the owner's call, 1 Dec 2026: no button of its own), Pause animations or Play animations ("Paused" at
  its right), and Version history).
  **Chat**: 340 wide from 1280 (320 under), `home-0`, a 1px line at its left (`home-line-2`; `home-line-1`
  with the card open); its header 48 (10 in left, 8 right) with 30px tabs (radius 6, 11 in, 13.5/20; chosen
  `home-3` with `shadow-edge`), the 32px + and All chats (a chevron). Messages 18 in; a sent bubble is radius 12, 14 / 10 in,
  `home-2` on `home-line-2`, 15/21.75. **Composer** (`PromptInput` `size="panel"`): 12 from the dock's sides and foot, radius
  22, 12 / 12 / 10 / 14 in, `home-2` on `home-line-3` (`home-line-4` with the cursor in it; the prototype's edge,
  2 Dec 2026), flat; its text 15/22; 6 under it a 34px row, 4 apart: three round 28px tools on `home-4` (`home-fg-2`
  glyphs, stroke 1.6): **Add** (a 15px `plus`) and **Add from OriginKit** (a 15px grid and plus), both "Add menu",
  `home-5` and `home-fg-1` hovered, `home-6` with an inset 1px `home-line-4` while what they open is
  up; and the **mode picker** (a 14px `mouse-pointer-2`; hovered or open `home-6` with that ring). With a tool on it's
  a 28-tall pill, `home-6` with the ring, coming in from 90% over 160ms: 8 in, the tool's 14px glyph, 6, its name 13/16
  `home-fg-1` ("Select", "Ask", "Edit"; glyph and name are still the menu), 2, and a 22px round × (a 12px glyph,
  `home-4` hovered) that turns it off, 2 from the end. **Tool status** (`chat/ModeStatus.tsx`; the owner's call, 1 Dec 2026): while a tool is
  on, a row on the tab over the box ("Tab row and its card"): the tool's glyph, the words shimmering while the tool waits
  and `paper`, still, once there's a pick: "Select an element on the preview", "Drag over an area of the preview",
  "Select what to edit on the preview" ("…of the canvas", "…in the design", "Select a design first" over the Canvas), then
  "1 element selected", "3 elements selected" or "Area selected". Under Claude's progress when both are up. **View offer**
  (`chat/ViewOffer.tsx`; the owner's call, 2 Dec 2026: Claude's work never moves the operator to another view, but for a
  request for versions or a playground): when a send changed the page while the Canvas is in front, or made a design
  while it isn't, a row on the same tab: a `success` check for a change ("Changed Hero 05") or sparkles for designs
  ("Made 1 design", its name in the words' tooltip; "Made 3 designs"), the way there (**Layers** or **Canvas**, with the
  view's glyph; tooltips "Show it in Layers", "Show it on the Canvas", "Show them on the Canvas") and the ×. Pressing
  either lets it go, and so does going to that view.
  **Command note** (`chat/CommandNote.tsx`): what a / command answered (/cost, /context, /compact), a row with the slash
  glyph (SquareSlash), a few words ("$0.42 spent over 7 messages", "84k of 150k tokens used", "Compacted. Next starts
  fresh", the whole sentence in their tooltip when there's more) and the ×; the next send lets it go. **Command menu** (the box's / at its start, $ after a space: `chat/MentionMenu.tsx`, the @ menu's
  box): the @, / and $ menus share one row, `ui/Menu`'s chrome row (`MENU_ROW`: 32 tall, 10 in, 13/20, 13.5 in a
  project): a 16px glyph in `fog` (`MENU_GLYPH`; a command's own, `chat/icons.tsx` `CommandIcon`; a catalog entry keeps
  its picture), the name in `paper`, and a short note at the right in 12/16 `fog`, at most half the row. A command's note
  is what it does, in a few words; a skill has none in the row (its words are a sentence): they show in an `info` tooltip
  beside the menu while its row is lit. Opened with nothing typed, / lists its commands under This message, History,
  Chat and Session and $ its skills under Yours and Built in, each a Menu label (26, 12/16 `ash`); once typing narrows
  them, no labels. Inside an @ kind the way back is a 26px label row, ‹ and the kind's name in `ash`, "⌫ to go back" at
  its right in `fog`. A / or $ that matches nothing typed after it opens nothing ("/src", "$20" stay text). The owner's
  call (2 Dec 2026): the three menus felt chaotic, so they took one calm row and lost the boxed glyphs and long notes.
  Then the model (10 in, 13.5, 8 between), the 34px round Send or
  mic. **Status bar**: Home's, 28, its first words on the panel's left edge and its last on its right. **Blank draft**
  (`BlankCanvas.tsx`): nothing built on any page. Over the preview (which starts and runs under it) the flame in grey in a
  100px tile (`home-art-tile` in `home-art-edge`), four soft rings round it, each 34 wider and fainter (`home-art-ring`),
  breathing 4s (`animate-ripple`, still with reduced motion), then "Paste an image to use as a reference" 500 15/21 `home-fg-2`, 6 to "Or describe what you want in chat"
  14/19.6 `home-fg-3`; an image pasted there goes into the chat's box; the empty chat says "Your conversation shows up here."
  (13/19.5 `home-fg-4`, centred), its box "Describe what you want to design…"; it goes once Claude starts building. **Add
  page** (`AddPagePopover`): 340 wide, 6 under the button it opened from and 10 to its left, `home-2` on `home-line-3`, radius
  12, 6 in: "New page" (32, 12/17 `home-fg-3`), a 40px field (radius 8, `home-1` on `home-line-2`), the common pages as 40px
  rows (radius 8, a 15px file, the title, its path 12 mono `home-fg-4`, a 16px radio; `home-4` hovered, picked `home-5`), and
  past a `home-line-2` rule the address (12 mono; Edit makes the path a field) and Add page (30, 13 in, `shadow-edge-overlay`,
  500 13.5). **Assets** (`AssetsPopover`): beside the rail's button (10 right, 6 up), 440 × 560 (less in a short window),
  radius 12: a 48px header (Assets, the count, ✕; no Upload button), the search (32, `home-1` on `home-line-3`)
  over a `home-line-2` rule, then 12 in the 52px dashed drop row and three pictures across (4:3, filled, radius 6, 10 / 12
  apart) over their names (12/17.4 `home-fg-3`). **Left out of the prototype**, having nothing behind them here: the Layout
  tool, Split view, "Up to date" (Sync shows only when there
  is something to sync) and the + menu (New tab opens the switcher).
- **Settings** (`SettingsDialog.tsx`; the builder UI prototype's settings window, 30 Nov 2026): the shared Dialog in Home's
  look (`look="home"`: `home-2` with a 1px `home-line-3` ring over what's in it, radius 14, `shadow-home-dialog`, Inter at -0.15px,
  over a black/60 scrim, no blur), 600 × 520 edge and all (24 in from the window's sides, 80vh at most), 12vh from the
  top; text 13.5/20.25 `home-fg-2`. **Rail**: 52 wide with its 1px `home-line-1` right edge, `home-0`, 10 over its 34px
  buttons, 4 apart, radius 6, a 16px glyph at lucide's own stroke, `home-fg-3`; hovered `home-2` and `home-fg-1`; the
  section in view `home-3`, `home-fg-1` and an inset 1px `home-line-2`; each named by a Tooltip at its right. **Header**:
  44, 18 in on the left and 8 on the right: the section's name `home-fg-3`, a 30px × (`home-4` hovered). **Body**: 4 / 18 /
  20 in, scrolling. Account's **rows**: 10 over and under, 2 in, a `home-line-2` rule under each, 12 apart inside: the
  account's 36px flame disc (its initial 600 15/18 white) or an agent's 20px mark, the name 500 13.5 over its state 12
  `home-fg-3` (both 1.35), and its button, 30 tall, 13 in, radius 6, `shadow-edge-overlay`, 500 13.5
  `home-fg-1`, `home-4` hovered. A **caption** (Connected agents, Sounds) is 12/18 `home-fg-3`, 2 in, 14 over and 8 under. Under Sounds one row,
  "Finished sounds" over "A chime when a reply ends while you're away", with the Switch (on by default, kept as
  `originkit.sounds` in localStorage). Usage:
  the **agent switch** (44: `home-1`, `shadow-edge`, radius 8, 5 in and 4 between; two equal 34px halves, radius 6,
  a 16px mark, the name and its plan in a 22px `home-5` pill; on, `home-fg-1` over a `home-5` fill that slides to it as
  the press lands, 180ms `ease-out-soft`, a transform turned back from where it is by a press half-way; the words' colour
  120ms, the panel under it fading in 160ms; all still with reduced motion), its line (14 over, 6 under),
  the **meters** (52 each under a `home-line-2` rule; 150 / the rest / 44, 12 apart: the window `home-fg-1` over its reset
  12 `home-fg-4`; a 6px bar, `home-fg-1` on `home-5`, `home-warning` from 80%; the percentage at the right, tabular; not read yet,
  8px skeletons for the reset and the percentage), and
  the **split** under its caption: an 8px round bar, 2 between parts (`home-fg-1`, `home-fg-3`, `home-6`, `home-line-2`), 10
  over 30px rows 2 apart, each an 8px square (radius 2), 10 to its name `home-fg-1` and its share at the right; then, 14
  down, Manage … plan ↗ (`home-fg-3`, `home-fg-1` hovered, a 14px arrow 4 after).
- **Log in** (OriginKit Builder, `LoginScreen.tsx`, login.ts; the builder UI prototype's `/login`, 30 Nov 2026): Home's
  place while no one is signed in to OriginKit, over the whole window (z 45, under the dialogs) with Home, the tab strip
  and the status bar inert, or, with a project open in the window, Home alone under the tab strip, so the project stays
  in reach (`coversWindow`; then on `home-0`, the panel right under the strip). `home-dim`, 12 in, then one `home-panel` panel, radius 18, a 1px `home-line-1` edge, 44 / 24 /
  48 in, in `font-home` with tracking 0, Home's flame filling it (it **surges** as Log in is pressed). At the top the
  emblem 44, 12 to "OriginKit" 44/61.6 600 −1.98px `home-fg-1`; in the middle, 40 above centre, "Launch something bold"
  28/39.2 600 −1.5px and, 10 under it, "Design and ship websites by chatting with AI" 17/23.8 `home-fg-2`; at the foot a
  320 × 169.6 box (the prototype's two buttons and legal lines) with **Log in**: 320 × 50, radius 12, 17/23.8 500
  `home-action-fg` on `home-action` (`home-action-hover`, scale 0.98 pressed), a 0/6/18 black/45 shadow. It is OriginKit's
  own browser sign-in, and goes on here: **opening** (no page from the CLI yet), "Opening your browser" / "Getting the
  sign-in page from OriginKit", the glass row saying "Connecting" and **Cancel** under it; then **waiting**, "Finish in
  your browser" / "Come back here once it says you're signed in", a 50px glass row (`home-glass`, an inset `home-line-3` edge, 10px blur) with the Spinner and "Waiting for
  the browser", once the CLI printed the link a glass **Open the page again** 14 under it, then **Copy link** (its tooltip
  says when to use it) and **Cancel**, underlined 13/20.8, 16 apart; **failed**, "Couldn't log you in" over its reason,
  and Try again; **done**, "You're signed in" / "Bringing up your projects…" and the row with a drawn check. Signed in, it
  fades off Home in 450ms (`ease`). A known update's pill sits 20 over its foot. No Sign up (there's one browser sign-in), legal
  line (no pages to link yet), theme switch or split screen: the prototype's, not built.
- **Builder home** (OriginKit Builder, `HomeView` + `HomeSidebar`; the owner's call, 28 Nov 2026: Home takes the look of
  the OriginKit builder UI prototype, antonyraphy23-coder/originkit-builder, its tokens and its home-projects screen; the
  project view followed on 30 Nov 2026). **Its own tokens** (theme.css, `home-` prefixed, the
  prototype's tokens.css): `home-0` … `home-6` (#131314 the shell: canvas, sidebar and projects sheet; #1e1e1f raised,
  the prompt; #242426 cards and quiet hovers; #29292b controls and selected rows; #2f2f31 their hover; #363638 / #3d3d40
  controls on an overlay and their hover), `home-inset` (#0f0f10, a card's picture well), `home-panel` (#0a0a0a, behind
  the flame), `home-dim` (#0e0e0e), lines `home-line-1` … `home-line-4` (#2a2a2c dividers, #303032 the default edge,
  #404041 emphasis, #4e4e51 control edges on an overlay), text `home-fg-1` … `home-fg-4` (#ebebeb titles, #d3d3d5 body,
  #8a8c90 meta, #77777a disabled and the version), the status washes (`home-success` #5cc98a on its 14% wash,
  `home-warning` #e8b04a on its 14% wash and 28% edge), the account disc's `home-flame-1` / `home-flame-2`; one family,
  **Inter** 400/500/600 (`font-home`, rsms.me's files in packages/ui; see "Words and glyphs"). The elevation rule: a
  control sits two steps over its surface, or one and a line. Brand orange is the flame's and the logo's only. **Frame**
  (`AppFrame look="home"`): the canvas `home-0` and the font on everything in it, the panel 8 in (none on the sidebar's
  side), `home-panel`, radius 12, a 1px `home-line-2` edge drawn over its content (an `after:` inset shadow, z 40, so
  the flame never covers it); the status bar at every width under it (the prototype's has one since 28 Nov 2026; the owner's call, 30
  Nov): the panel ends right on it, and the sidebar runs on beside it to the window's foot (the
  version 28 over it). **Sidebar** (`HomeSidebar`, from 1100px
  of window, 260 wide, 22 / 8 / 20 in, and every container's content 9.75 in from there (its outline takes none of it), so all of it shares one
  line at each side, 17.75 from the sidebar's (the owner's call, 30 Nov 2026; the prototype's sides are 24), 15/20, a row `home-fg-3` until it's pointed at or open (the designer's softer unselected, 2 Dec 2026); under the window's tab strip, no drag strip of its own): the
  **top row** (30 over what follows): the flame 18px, 8 to "OriginKit" 16/20 500 `home-fg-1` (−0.01em), and at its
  right a **Beta** pill (22 tall, 9 in, 12/16 `home-fg-2` on `home-2`, a `home-line-2` edge). No New project button or Blank draft row (the owner's call, 28 Nov 2026: a project
  starts from the hero's prompt or its tray's buttons; Join with a code is the accounts menu's). Then the **nav rows**,
  all 36 tall, radius 6, a 17px lucide glyph (stroke 1.6) 10 before the words, hover `home-2` and `home-fg-1`:
  **Search** (the command menu, ⌘K: its key as **Kbd** caps at the row's end), **Components** (the OriginKit picker for the hero's prompt, the sheet sliding away
  and the prompt **glowing** once, `animate-prompt-call`: a ring white/35 → 14px and gone, 0.9s, none under reduced
  motion; its picks are the first message's chips) and **Plugins & skills** (the Plugins and skills page, over Home; `home-3`
  while it's open). While every tab is taken, Join makes nothing: the prompt takes the cursor and says why (tabs.ts'
  `tabsFullLine`), as its own buttons do. 24 down, **Pinned** (pins.ts,
  only with one) and **Projects** (the first six of Recent: last opened from Home first, then by their last change), each
  a 13/16 `home-fg-3` label 10 over its rows, Projects with **View all** at its right (12/16 `home-fg-4`,
  `home-fg-1` hovered and while the sheet is parked), which parks the sheet; a row is the project's 18px **mark** (below)
  and its name, its ⋮ the card's menu (Open in new window, Rename, Duplicate, Export, Pin, Move to Trash) at its
  end. **In a short window** only Pinned and Projects scroll, between the nav and the foot (no bar, a 24px `scroll-fade` at
  an end with more; 96 tall at least, under which the whole sidebar scrolls). **The project mark** (`ProjectMark.tsx` over
  `projectMark.ts`; the owner's pick, 30 Nov 2026), wherever a project is named (these rows, the Running popover, "On this
  Mac", the switcher, the tab menus, the command menu): an 18px radius-5 tile with a 1px `white/8` inside edge
  (`white/18` with its row hovered, 150ms). It's the site's own icon (Site settings' favicon, else its icon file) on a
  `home-fg-1` plate, else an emblem picked from the project's folder: one of 16 flat 10px glyphs in one of five tones
  (violet, blue, green and rose from `avatar-*`, and `mark-sand`; no orange, no red). Here colour only says which
  project it is, as a person's avatar tone does. **The foot**, at the bottom (18 over it at least): the **Running row** while any project has live runs (a
  nav row with the Spinner and the count in the live chip's `agent` tint, 10 over the rest; its Running popover as
  before), **Getting started** (below), the
  **account row** (10 down, 43.5 tall: 9.75 all round its disc, its gear's glyph 9.75 in too; `home-3` with Getting started's
  corners, `rounded-surface` (the owner's call, 2 Dec 2026: a pill read too round beside it): the account's photo, or its initial 600
  11px white, in a 24px disc, `home-flame-1` → `home-flame-2` at 135°, 8 to "My account" 15/20 `home-fg-1`, a press opening
  the **accounts menu** (AccountsMenu.tsx, 272 wide: under "Accounts" OriginKit, Claude Code, Figma and ChatGPT with their
  status Badges, each opening its account popover; Join with a code; Manage account; Sign out); at its end the notification bell and the **Settings gear** (one look: 28px round, 8 apart: 17px, stroke 1.6, `home-fg-2`; `home-5` and `home-fg-1` hovered or while it's open); its button is every account popover's trigger while on
  screen, so they hang above it) and **Version 0.2.x** (12/16 `home-fg-4`, 6 under it, `home-fg-2` hovered: Check
  for updates, the update popover above it, `data-update-trigger`). **Getting started**
  (`GettingStarted.tsx`, home.ts' `startSteps`; the prototype's): a `home-1` card, radius 12, a `home-line-2` edge.
  Folded, a 47.5px card (`home-1`, `shadow-edge`), 9.75 all round its 28px line: an 18px progress ring (2.5 strokes, `home-line-3` track, `home-fg-1` arc
  turning 400ms), "Getting started" 500 14/20 `home-fg-1` ("You're all set" with all done), and at its right "2 of 4"
  13px `home-fg-3`, which gives way on hover to a 28px `home-3` square with a ›. Open (9.75 over, the chevron's glyph 9.75 in; its rows 2.75 from the edge all round and 6 in them): the title, a 28px
  ⋯ (the shared Menu: **Hide setup**) and a 28px fold chevron (both `home-fg-3`, `home-3` hovered); a 6px progress bar
  (12 / 6 / 8 in, `home-fg-1` on `home-3`, its width 400ms); the steps, open ones first and done ones sinking under them:
  each a row 40 tall at least, 8 over and under, radius 6, 12 apart inside: an 18px round check (a 1.5px `home-line-4` ring;
  done, filled `home-fg-1` with a `home-0` tick), the step 14/19 `home-fg-2` (`home-fg-1` on `home-2` hovered; done,
  `home-fg-4` struck through), its 16px mark at the right (Claude's for **Connect Claude Code**, a skill's shapes for **Add
  a skill**, GitHub's for **Import from GitHub**; **Build your first page** has none). A step is done by what's true, never
  by a press: Claude Code (or ChatGPT) ready, a project with a section on its page, a skill of the founder's own
  (`skills.list`'s `custom`, asked again each time Home is back in view), a project imported from GitHub (an imported codebase,
  or an import that went through on this Mac: `originkit.home.imported`); a press on an open step goes there (the Claude Code popover,
  the prompt, the Skills tab, Import from GitHub). It starts folded until it's opened (the owner's call, 2 Dec 2026); folded or open, and hidden, are
  this Mac's (localStorage `originkit.home.start`). **Panel**: the main column scrolls inside the panel (`overscroll-contain`).
  The **hero** is the panel's whole height, pinned (`sticky top-0`) while the projects sheet rises over it, with the
  **flame** behind it (`FlameBackground.tsx`, the prototype's FlameBackground: six flame bodies rising from the panel's
  foot, swaying and flickering, between #0a0a0a, #8a1a04, #e8440c, #ff8e1a and #ffcf55, ordered-dithered with a 4×4 Bayer
  matrix at a 3px cell, drawn pixelated; the prototype drew it pixel by pixel on the main thread, here it's a WebGL2
  fragment shader with the same sums, `flameBodies` / `flareAmount` in home.ts, stepped 24 times a second (`EMBER_FPS`)
  only while it moves: Home watched, the hero not fully covered, motion allowed, `emberMoves`; one still frame otherwise;
  no WebGL2, the panel's black) and a **dim** over it (`home-dim` at 55% × how far the sheet has covered it,
  `sheetProgress`). A project starting from the prompt makes the flame **surge** for 1.6s (taller and stronger, a fast
  rise and a soft fall). Under 1100px, with no sidebar, the flame mark and "OriginKit" sit in its top 44 (the drag
  strip), 80 in. The heading, "What are you launching today?" 34/40 600 −1.5px `home-fg-1`, balanced, centred, sits
  170 down (18% of the window's height in a short one, 40 at least); under it, while a plan is near its limit, the
  **usage chip** (home.ts' `usageChip`, the prototype's `.su-chip`: 20 down, 36 tall, a pill on `home-warning-wash` with a
  `home-warning-edge` ring (a shadow), 13 in on the left and 7 on the right, a 15px `home-warning` gauge, 8 to "**Claude session 85%
  used** · resets in 2h 10m" 13.5/18 `home-fg-1` (or "Claude limit reached"), a 26-tall **Details** pill on white/10 (the
  account's popover, with its usage meters) and a 26px ×: the first plan, Claude's then ChatGPT's, whose 5-hour session is at
  80% or more or whose limit is reached, read as Home is shown (the server keeps a reading a minute; asking spends nothing);
  dismissed, that reading stays hidden until its window starts over). While Claude Code is missing or signed out, 24 down a glass pill (`bg-glass shadow-glass`,
  4px in, 14 on its left): an `attention` dot, the reason 13/20 `mist`, and its way out as a sm Button. 28 down (18 under
  that pill) the **prompt tray** (the prototype's: at most 700 wide, radius 26, 7 in, white/5 inside a white/10 inset line,
  blurred 18px and saturated, a 0 18 50 black/45 drop), holding the **prompt box** (two lines' room at least) on the shared Composer surface (chat/ComposerShell.tsx), its behaviour, labels and line
  unchanged; the model and effort pills show once something is typed. It takes **inspiration shots and documents** (a
  brief, a deck: PDF, text, Markdown, CSV) as the Claude panel's composer takes them: the row's paperclip, before **Add
  from OriginKit** ("Add menu"; typing adds no
  line after the tools, the owner's call, 30 Nov 2026: the name the project will get isn't said), a paste into the box, or files
  dropped on it (the box shows the shared drop layer over itself, radius 32: see Claude panel, Dropping files); each a
  chip at the start of the text (the composer's chips: an image's 28×20 thumbnail, a document's page glyph, its name
  12/16, a 20px ×), and why one couldn't be taken in 12/16 `destructive` under the line. With files the placeholder is
  "What it makes and who it's for (the files set the feel and the facts)"; files alone start the project too, as
  "Untitled site" (Start waits while they're read). The new project's first message carries them, its bubble the words
  under "Inspiration · 2 images" and the documents as chips. 4 under the box, inside the tray, one centred row of
  **quick-start buttons** (the prototype's `.quick-btn`: 34 tall, 12 in at each side, radius 10, 2 apart, 500 13.5/16 `home-fg-2`
  with a 16px `home-fg-3` glyph 8 before, both `home-fg-1` on a white/7 hover): **Import from GitHub** (GitHub's mark; a
  Tooltip naming a few frameworks), **Upload a folder** (the desktop app only; the Mac's folder picker, its message
  saying the app works on a copy; "Importing…" with the Spinner while it copies, and a failure is a small dialog,
  "Couldn't import that folder", the reason, Close and Pick another folder) and **Blank draft** (a project at once,
  below). The prompt box itself is the shared Composer in the tray's look: radius 22, `home-1` on a `home-line-2`
  edge, 14 in all round, a 0 2 10 black/35 shadow, its text 15/22, 8 further in, with 52 of room, and its tools row 32 tall
  6 under it, so 120 tall with up to two lines (`size` "lg", only Home), every tool's hover fill `home-3`, the mic and
  Send 32 with 16px glyphs, the model's name 4 before them. No example briefs here any more (the owner's call, 26 Nov 2026: the row is for starting another
  way; the briefs are the sheet's example cards, with no projects and on its Examples tab). Import from GitHub which opens **Import from GitHub** (Vercel's import list's shape): the shared Dialog in
  Home's look (`look="home"`, as Settings; bare, 560 wide, `centred` (the owner's call, 30 Nov 2026), 20 sides), its title 500 15/20 `home-fg-1`
  with GitHub's mark at 16, 4 under it "Pick a repository, or paste any GitHub link. Any web framework works." 13.5/20.25
  `home-fg-3`, then 14 down a 36-tall field (radius 6, `home-1` on a `home-line-3` edge, `home-line-4` with the cursor
  in it, a 16px `home-fg-3` search glyph 11 in and 8 before 13.5px `home-fg-1`); under it **the panel**: radius 8,
  `home-1` on a `home-line-2` edge, 338 tall edge and all (six rows) and scrolling inside, each row 56 tall, 12 in, with
  a `home-line-2` rule between rows and `home-3` on hover: the owner in `home-fg-3` and the name 500
  `home-fg-1` (13.5/20, a 12px `home-fg-4` lock after a private one), under it one 12/16 `home-fg-3` line,
  "Next.js · apps/web · 4h ago" (`repoAge`: just now, 5h, 3d, 4mo, 2y ago; the description is the row's title), and at
  its right Import (30 tall, 12 in, radius 6, `shadow-edge-overlay`, 500 13.5 `home-fg-1`, `home-4` on the
  row's hover, `home-fg-4` while another imports), or "Importing…" with the Spinner; a press anywhere on the row imports
  it, the others held. Loading: six skeleton rows. Signed out, failed and no match are centred in the panel (500 15/20
  `home-fg-1` over 13.5/20.25 `home-fg-3`; signed out with Connect GitHub, 34 tall, radius 6, `home-action`).
  A pasted link or owner/repo (`githubSource`) is one row of its
  own ("Its folder examples/blog-starter, from its link"), the panel keeping its height so the centred dialog stays put; Enter imports it. The foot: the count
  ("43 of your 70 newest repositories can run here") or the trust line, 12/16 `home-fg-3`, and Cancel (the rows' outlined button). While it imports
  the foot says "Closing this doesn't stop the import." and Cancel reads Hide: closing goes on importing (the hero's
  Import from GitHub pill shows its Spinner and Importing…), and opening it again shows the row importing. An imported codebase's card is its initial on the tile (no picture yet) and on its meta
  line the framework and the repository ("Vite · vitejs/vite") instead of where it's published. In the project: the
  preview, its tools and the top bar are a site's, the page switcher's Add, Rename and Delete asked of Claude, no page plan on the
  stage while Claude works, and a codebase's own suggestions in the empty chat. **Projects sheet** (the prototype's home-projects sheet): 16 in from the panel's sides, 170 up over the hero's foot,
  exactly the panel's height less 16, so the panel's own scroll stops with the sheet **parked** 16 from the top; its cards
  scroll inside it only once it's parked (`overflow-y-hidden` until then), so the first scroll always raises the sheet;
  leaving its spot puts its cards back at the top. `home-0`, a `home-line-2` edge with none at the foot, radius 14 at the
  top, 20 in, a 0 −20 60 warm shadow. **View all** (the sidebar) and ⌘F park it (⌘F then puts the cursor in its search);
  New project slides it away. Its **header row** sticks to its top (18 / 20 / 14 in, `home-1`, a step over the sheet), its rule (`home-line-1`)
  and a 0 8 20 black/45 shadow showing once it's parked, 20 over the cards: the **search** (260×36, radius 6, a
  `home-line-2` edge, `home-line-3` with the cursor in it, a 16px `home-fg-3` glyph 8 before 15/20 `home-fg-1`, placeholder
  `home-fg-3`; Escape empties it), the **tabs** (36 tall, 13 in, radius 6, 15/20 `home-fg-3` with the count 4 after in
  `home-fg-4`; on: `home-3` with `shadow-edge`, `home-fg-1`, its count `home-fg-3`; off, `home-2` hovered) **All**
  (the first, and on as Home opens: the account's own and those shared with it, by when they changed), **My
  projects** and **Shared with me** (without an OriginKit account only My projects, every folder here); then at its right the **sort** (the shared Menu, 180
  wide: Last edited, Name, Status with a tick on the one in use; its trigger 36 tall, 11 in by the arrows and 9 by the chevron, whose box has more room, a 16px `home-fg-3` arrows
  glyph 8 before 15/20 `home-fg-2` and a 14px chevron, `home-2` hovered; home.ts' `sortProjects`: Last edited keeps the
  list's own order, Status puts the published first, ties by name). The order is this Mac's (localStorage
  `originkit.home.view`); the projects are always a grid, with no list view.
  Under 1100px, with no sidebar, Join with a code, Plugins and
  Skills sit at the row's end. With no projects the row holds "Start from an example" instead; while loading with nothing
  kept, their skeletons. **Loading** is quiet: Home shows the list it kept for the signed-in account at once and refreshes
  it in the background, changing only what changed; skeletons only when nothing is kept, or when the account check takes
  over 300ms. The **cards**: three columns, two under 1100px of window, 24 across and 32 down; a card is its page
  and its name, no box, `isolate` (so is the "On this Mac" list: what's drawn over a card's press, its chip and faces,
  never comes out over the pinned bar it scrolls under): the picture 16:10 (the capture's own
  shape, so a page's sides are never cut), radius 14, on `home-inset` with a `home-line-2` edge (`home-line-4` hovered or
  while its menu is open): the real first screen (`.originkit/thumb.png`, covering, top-aligned; Home's kept copy first,
  swapped only when the server's differs), a skeleton while it's asked for, or the OriginKit mark in grey (34px, 30%) on
  `home-1` for an empty page, one not yet seen or one not on this Mac; a "Not on this Mac yet" / "Open on …" glass pill at its
  top left (10 in, 26 tall, `bg-glass-strong`, 12/16 `mist`), where a project with live runs shows instead the same pill with
  the Spinner before "Building…" or "Restyling 2"; the ⋮ at its top right (28px round, black/55 blurred, fading in on the
  card's hover or focus, staying while its menu is open: the shared Menu with the project's name as its header, Open in
  new window, Rename, Duplicate, Export, Pin, a hairline, Move to Trash). Under it, 16 down, the name 16/22 `home-fg-1`
  over "Edited 2 hr ago" 14/20 `home-fg-3` (`projectAge`; after "View only · " when that's all the account may do; an
  imported codebase says its framework and repository instead; who shared it, only the faces say), and across from both the **status** (24 tall, 8 in, radius 6, 13/16):
  **Published** `home-success` on its wash (its address in the tooltip) or **Draft** `home-fg-2` on `home-3`; an imported
  codebase has none. Before the status, 8 apart, a shared project's **faces** (`cardFaces`): the others on it who joined
  (its owner first when it's someone else's), the first three as 20px `Avatar`s over each other as Share's are, then
  "+2" 12/16 `home-fg-3` 4 after. Each face has a `Tooltip` of its own (`CardFaces.tsx`): the photo at 28, 8 before the
  name 13/18 medium (with "Owner" 12/16 `fog` 6 after it on the owner's) over the email 12/16 `fog`, 2 in above and
  under; "+2" lists the rest the same, 4 apart, then "and 2 more". A screen reader gets the line instead ("Shared with
  Dee, Sam and 2 more", "Shared by Dee, with Sam").
  The unclaimed folders ("On this Mac, not in your account") keep their own look. **Empty states** (Recently viewed with nothing,
  a search with no match, a list that failed): a faint well (radius 20, white/2, a white/5 inset edge, 220 tall), a 36px
  glass circle with the glyph, the title `text-heading` `paper`, a 13/18 `fog` line, at most one Button and, for a
  failure, Show details with the raw words (never on the surface: "Couldn't read your projects", one plain sentence, Try
  again). With no projects: "Start from an example" `text-title`, 16 above three example cards (radius 18, white/3,
  `shadow-card-soft`, 18 in: the name 15/22 medium, the brief's first sentence 13/19 `fog` up to three lines, "+ Use this
  brief" 12/16 `mist`), which the Examples tab shows too. "On this Mac, not in your account" sits in the sheet, 48
  under the cards: its title `text-heading`, a 13/18 line, Add all, and the folders as rows (48 tall, radius 14) in a faint
  well (radius 20). With no OriginKit
  account, Home gives way to the log in screen (see Log in).
  **Blank draft** opens no dialog (the owner's call, 2 Dec 2026): it makes a project named "Untitled site" (numbered
  from 2 when that's taken) and opens it, its glyph a Spinner and the button held meanwhile; a failure is a small
  dialog, "Couldn't make the project", the reason, Close and Try again.
  Home's other dialogs (Rename, Opening, Move to Trash) are the shared glass Dialog with pill Buttons. **Status
  bar** (`StatusBar look="home"`, the prototype's, 30 Nov 2026), at every width: 28px on the canvas, 12/16.8, its
  items 16 apart and the last one's words on the panel's right edge (8 in), each a 6px dot, 6 to its name in `home-fg-2`
  (`home-success` connected; `home-2` hovered, `home-3` open): OriginKit, Claude Code (its plan in `home-fg-4`), Figma,
  ChatGPT and GitHub, their words in the tooltip, each opening its account popover (GitHub's the account face alone,
  Connect GitHub or Import from GitHub with Disconnect); then, while an update is known, its item ("Update 0.2.25"; a
  13px Spinner, a 1.08px stroke in `home-fg-2`, and "Updating v0.2.25"; "Restart to update"), opening the update popover. Nothing at the left. Plugins
  and the version join it only under 1100px, where there's no sidebar. No project count: the sheet's tabs carry it. Integrations sits in the projects sheet's
  header, not here. **Update chip** (`UpdateChip` in `Update.tsx`, pure parts `updateChip` in
  session.ts; the owner's call, 1 Dec 2026, in place of the pill at the sidebar's foot, which moved the foot by 46 and was
  on Home alone): in the tab strip, in every view, while a newer release is known (Later puts it off). With no tab open,
  from 1100px, it ends the strip's short form, 8 from Home and 8 from the edge (its right edge the account row's), the
  drag strip and the slot giving up their place; otherwise it's before the slot. **60 × 26 in every state**, `rounded-control`,
  12/16 500, so nothing moves. **Quiet** (`update-surface`, the `update-edge` inset, `update-button` hovered):
  "Update" in `update` (named Update to 0.2.3, or Download 0.2.3 when the app can't update itself; a press starts it);
  downloading, a 14px ring (2 on screen, `update` at 25% under the arc) and the percent in `home-fg-1`, at most 99%;
  preparing or restarting, the ring alone, turning; on its way it only shows that, with no hover, press or popover (the
  owner's call, 1 Dec 2026), Cancel being in the version's popover.
  "Restart" while Claude works is quiet too, and a press asks first (the popover's Claude working face). **Solid**
  (`update`, `update-ink`, `update-hover`): "Restart" with nothing running: the one time it calls for a press.
  **Failed** (`update-failed` on `update-failed-surface`, `update-failed-edge`; `update-failed/30` hovered): "Retry". Its tooltip is one
  line: the version and what's next ("Updating to 0.2.3"), or why it failed. A live region beside it says each
  phase, never the percent. It fades in (a transition, 150ms); not under reduced motion. **Update pill** (`UpdatePill`, the
  owner's reference, 25 Nov 2026): the log in screen's alone since the chip, that screen covering the strip.
  40 tall, radius 12 (6 in, so its controls are 28 tall), `bg-update-surface` with the `update-edge` inset and a soft drop, rising in
  (`animate-panel-in-up`). **Offer**: 6 in, a 16px down arrow in `update`, 8 on "An update is available" 14/20 medium
  `paper`, then Download (28 tall, 12 sides, 13/20 medium, solid `update`, `update-hover`; named "Update to 0.2.3" when
  the app updates in place, which it starts there, else "Download 0.2.3", which opens the download) and a 28px ghost
  close, 4 apart, 6 from the end. **Downloading**: the pill glides narrower (its width follows its face, 300ms on the
  toast's curve, each face fading in): a 20px ring (2.5 stroke, `update-track` under the `update` arc, filled to the
  download, 200ms), "Downloading update" `paper`, the percent `mist` tabular and, on hover, a × that stops it.
  **Preparing** / **Restarting**: the ring turning as the Spinner does, "Preparing update" / "Restarting…". **Ready**: a
  check, "Update ready", Restart and the close. **Failed**: "Update didn't finish", Try again and the close (the reason is
  the words' tooltip). Under reduced motion it neither rises, glides nor turns.
  **Projects in the account** (`cloud.ts` in apps/web for the words): when projects live in OriginKit accounts and
  no one is signed in, the **log in screen** takes Home's place (see Log in). A card of the account's that isn't simply here carries a **badge** at the picture's top left (8 in, 24
  tall, `bg-popover border-smoke rounded-[8px] shadow-float`, 8px sides, 12/16 `mist`): "Not on this Mac yet" or "Open
  on <Mac>". Its ⋮ menu has **Rename** (pencil) first, then **Duplicate** (the copy glyph; the copy, "<name> copy", lands
  first among the cards, the original's card showing the "Duplicating…" chip meanwhile, a failure one 13/18
  `destructive` line over the cards), Export and Move to Trash; a project not on this Mac shows
  Rename and Export without picking ("Open it on this Mac first."). Rename opens a small dialog: "Rename
  “Name”", the name field (selected) and the white **Rename**. Move to Trash on one of the account's says "It leaves your
  account, so it's gone from every Mac's Home." (and that this Mac's folder goes to the Trash, when it has one).
  **Opening one** is usually quick (claimed, nothing to download: about 150ms), so it starts quiet: after 200ms its card
  says **Opening…** in the live chip's place (the 12px Spinner, `fog`, 6px before the words; a second press does
  nothing); only after 1s, or at once when it downloads or stops (another Mac, a failure), the dialog. That dialog is a
  small progress moment: the shared Dialog 360 wide in the window's middle over a plain dim
  (`bg-black/30`, no blur, so Home stays readable), no ✕ (Escape or Hide closes it; no scrim press). On top the
  project's own card picture, 96 tall, radius 12, `shadow-card-soft` (its page, else its blank tile), 16 above
  "Opening “Name”" `text-heading`; then the step 13/18 `fog`, "Checking your account…", "Downloading 3 of 18
  files…" (tabular), "Getting it ready…" once the files are in, with the download's percentage at its right in `ash`
  while it counts (no Spinner: the bar is the progress); 12 under it a 4px bar on `white/10`, `rounded-full`:
  `bg-paper` by `scaleX` (eased 200ms) while a download counts, else a 30% sliver sweeping (`progress-sweep`, 1.2s;
  still with reduced motion); at the foot a quiet pill Hide (md): it closes the dialog and the opening goes on, its card's
  chip saying how far ("Downloading 40%", the same Spinner) until it's ready, when the card is this Mac's (it doesn't
  open by itself); a press on the card brings the dialog back where it is. When another Mac has it, the same card as an
  alertdialog: "<Mac> is editing “Name”", "Open it here? <Mac> stops syncing it, and its later changes are kept in
  History.", Cancel and the white **Take over here**; any other failure "Couldn't open “Name”", one plain line
  (`openFailureLine`: the account out of reach, or this Mac's folder), the server's reason under **Show details**
  (`Details`), Close and **Try again** (md pills). **On this Mac, not in your account**: under the
  cards (40px down, in the 1104 column) a 14/20 medium `paper` heading and a 13/16 `fog` line ("Add them to open them on
  any Mac you sign in on."), with "Add all 3 to my account" (32 tall, ghost) at the right when there's more than one;
  then one `bg-card border-smoke rounded-card` list of 48px rows (12px sides, inset `border` rules between): the
  project's mark, its name 14/20 `paper`, its card's meta 13/16 `fog` ("7 sections · Editorial", never the
  folder's slug), and at the right a `secondary` sm **Add to my account** (the Spinner + "Adding…" while it uploads; Home
  keeps one white button, the prompt's); a failed add says why in `destructive` over the list.
  **Offline**: a 13/16 `fog` line 24px under the hero, "Couldn't reach your OriginKit account, so these are the
  projects on this Mac. Changes sync when you're back online."
- **Taken over** (`TakenOverDialog` in ProjectView, on `Dialog` with `dismissable={false}`): when another Mac takes the
  open project over, an alertdialog over the whole window (no ✕, Escape or scrim press): "“Name” is open on <Mac>",
  "This Mac stopped syncing it, and anything changed here is kept in its History. Open it from Home to take it back."
  and the one white lg **Back to projects** (focused).
- **Project view on the frame** (the redesign, 20 Nov 2026; `ProjectView` on `ui/AppFrame`): **Drawn as "Project view, the prototype's look" says.** the activity bar sits on
  `bg-app-canvas` (no fill, no rule) under the top bar, which is on the canvas too; the status bar runs across the window's foot; the one inset
  panel (`bg-app-panel rounded-panel shadow-panel`, right under the top bar, 8px in at the right and foot, none on the
  activity bar's side) is **one connected
  grid**, IDE-style, every line in the one `rule` colour (white/8) and every line meeting another line or the panel's
  edge: the columns,
  [the open sidebar view (`SidebarViews`: Outline, Files)] | the stage column | the Claude panel, each parted by a
  full-height 1px rule from the panel's top to its foot (the view's on its right edge, sliding with it; the
  stage column's on its right, under the catalog when that covers both); each column's header 48px at the same y with an
  inset bottom rule across just that column (the view's header, the preview toolbar, Analytics' or the Code view's
  header in its place, the Claude panel's), so together they read as one line broken only by the vertical rules. Lines
  are inset shadows (`shadow-[inset_0_-1px_0_0_var(--color-rule)]`) or 1px `bg-rule` pseudo-elements, never borders,
  so no header grows. The site frame fills the stage column edge to edge under the toolbar's rule; nothing else is
  boxed. The traffic lights sit in the top bar's row, at its left.
- **Tab strip** (`TabStrip.tsx` over `tabs.ts`, App.tsx; since 26 Nov 2026, browser-like tabs after Onlook's): **Drawn as "Project view, the prototype's look" says.** the
  window's top row on the canvas, 44 tall (the traffic lights' row, x16 y16; the window's drag strip wherever nothing
  sits), always shown, on Home too (the prototype's tab bar, 28 Nov 2026; from 26 Nov it waited for a project's tab). With **no
  tab open**, from 1100px of window (the owner's call, 30 Nov 2026), it's only Home's sidebar wide (260), over the sidebar,
  and Home's panel starts 8 from the window's top, its own top 36 the drag strip (16 once the sheet
  is nearly parked); not on Windows, whose window controls are in that row. It sits
  on the canvas of the view in front (`home-0` on Home). It starts with **Back** and **Forward** (the
  strip's icon buttons, the prototype's, in every view: 30 square, radius 6, no edge, a 16 glyph; `home-fg-4`, `home-fg-2`
  on a `home-2` fill hovered, `home-line-4` and no hover with nowhere that way), side by side, then **Home** (the house,
  off while Home is in front, as they are: `home-line-4`, no hover, pointer or tooltip, since it goes nowhere; the owner's
  call, 30 Nov 2026), 10 after them: Back and Forward walk the window's trail of places
  (Home or a tab, tabs.ts' `Trail`, 50 at most; a closed tab drops out of it). AppFrame draws no title bar of its own, a view's `titleBar` going into
  the strip's slot at its right end while its tab is in front (the project's GitHub, Export, Sync, Share and Publish;
  nothing of Home's), and the panel starts right under it. **Every tab has one place, whatever is in
  front** (the owner's call, 30 Nov 2026): the first is 18 after Home (8 and the foot's 10, kept whether it's in front or
  not), each 220 after the one before, its name 15 in at 13.5/20 (15/20 until 2 Dec 2026), its ✕ 10 from its end, and New tab 8 after the last. Short of room they
  are all the same width (a grid, 120 at least), and Home keeps the room the last project's actions took, so they're as
  wide there. Home or any other tab coming to the
  front changes how a tab looks, never where it is, so the one just pressed stays under the pointer and a tab is always
  found in the same spot. (From 26 Nov the row started where the panel in front did, past Home's sidebar, when tabs were
  chips of their own; it moved 82 on every way Home. No glide either: it read as lag, and the target would still move.)
  Back starts 84px in, clear of the traffic lights (12 in full screen and the browser-only UI); the tablist ("Open projects"): **Home** first, pinned, only while a project is in front (on Home
  itself it says nothing; ⌘⇧H still goes there), the 16px `home-2`
  glyph in its button (the fill only while hovered; "Projects" with ⌘ ⇧ H as caps), then the project tabs, 4 apart, each 30 tall, radius 9, 200 wide down to 120 as the row
  fills (then the row scrolls sideways, no scrollbar, the wheel scrolling it too, faded over 32px at each end with more
  tabs past it), 10 / 8 sides: the 16px glyph of the view it's on 8 before the name (the views menu's, the gear while Site settings
  are open), or its status in that glyph's box while it has one (`StatusMark`; the owner's four states and their place, 1
  Dec 2026: never at the tab's end, which is the ✕'s): the 12px Spinner while Claude works there; a question mark in a
  circle (`home-warning`) while a chat asks something or waits for an OK, in front or not; an alert (`home-danger`) once
  work there failed, and a tick (`home-success`) once it ended well, each only while none of the project's tabs was in
  front, until one is; the name 13/18 medium across the rest of the tab, faded over its last 28px (never
  an ellipsis); while the project has another tab here, where this one is comes first and the name after a " · " in
  `ash` (`fog` on the tab in front), as a browser tab's "Page · Site": "Analytics · Acme", "Canvas", "Database", a page's
  title, "Code" (the tab's view: tabs.ts' `tabPlace`), so what tells them apart shows when the name is long; and a 20px
  close (the 12px ×, radius 6, `pill-hover` on hover) 5 from the tab's right edge over the name's faded tail, on the
  tab in front and on hover (the name then fades out by the button's leading edge). The tab in front is
  `bg-app-panel` with an inset 1px `app-panel-edge`, `paper`; the others `fog`, `bg-pill` and `paper` on hover. Then
  **New tab**, not on Home (the owner's call, 30 Nov 2026: its prompt, projects and Blank draft open them, and ⌘T still does; its room is
  kept, so squeezed tabs don't widen there), the same 30px button with the 16px plus, `home-fg-3`, `home-fg-1` on `home-3` hovered (the project switcher in its New tab mode, whose pick
  opens in a tab of its own, an open project's second tab included; held at eight tabs with "8 tabs are open: close
  one to open another"). The tab in front shows nothing on hover, no tooltip and no preview (the owner's call, 30 Nov 2026); its name, where it
  is, its status in words, its key (⌘1–⌘8) and "Click for its views" are its description, for a screen reader. Another tab's description is
  the same but for the last, and it shows its **preview** (`TabPreview.tsx`,
  the prototype's tab card, 30 Nov 2026): after 450ms of the pointer resting there (the next tab's at once), a 300-wide card 2 under the
  strip from the tab's left edge (8 in from the window's), `home-2`, radius 12, 8 / 8 / 12 in from its line, `shadow-home-preview` (its 1px `home-line-3` ring in it): the
  project's picture 16:9 from its top (radius 8, `home-line-1` on `home-inset`; with none, three `home-3` bars 14 and 8 tall, 100 / 70 / 45%
  of the middle 44%; empty while first read), 10 down its name 500 14/18.2 `home-fg-1`, 2 down 13/17 `home-fg-3`: where the tab is while
  its project has others here, then what Claude is doing, else "Edited 20 hr ago" (a codebase's framework and repository). It fades in
  4 down over 120ms, and out the same way. **It's one card for every tab, a window on their previews lying side by side in the tabs'
  order** (the owner's call, 30 Nov 2026: going from tab to tab feels spatial): reaching another tab, the card slides to it, the pictures
  (8 between two) slide past in it, its words come in from that side (32; the old ones gone in 60ms first), and the strip's one hover
  fill slides along behind the tabs, all 260ms `ease-out-soft` transitions together, turned back midway from where they are. Reaching
  the tab in front, the card goes as it does when the pointer leaves the tabs, and so it does when its own tab comes to the front (⌘1–⌘8). The pointer back within 120ms
  of leaving has it slide on from where it was; within 300ms it opens at once. With reduced motion it's there at once; gone as the pointer leaves, at a press, a menu, a
  scroll, a drag, Escape, or the window losing focus. A click on the tab in front (its first click: a double-click still renames; Enter,
  Space or ↓ with it focused) opens its **views**, a **Menu** (chrome, 200 wide, under the tab's start): the project's
  name as its label, then Preview (monitor: the side views shut), Outline, Canvas, Database, Code, Assets and Analytics (the
  activity bar's glyphs at 16; an imported codebase's Preview, Code, Database and Analytics), the one the tab is on checked; picking one
  shows it in that tab, as the activity bar would. A right click on any tab opens its **Menu** (chrome, 220 wide, under
  the tab's start): "Show in this tab" over the same views (the tab comes to the front on the one picked), a separator,
  Duplicate tab (copy, ⌘⇧D: another tab of the project beside it on the same view; held with the limit's words when
  full), Rename project (edit-2, F2), a separator, Close tab (close, ⌘W) and Close other tabs (minus-square, with more
  than one tab). Holding ⌘ (Ctrl elsewhere) on its own for 350ms shows each tab's key as a **Kbd** at its end, over
  the close button's place (the owner's call, 26 Nov 2026: which tab is which number), until ⌘ is let go, another key
  is pressed with it (⌘C never flashes them) or the window loses focus. A press on a tab brings it to the front (pointer-down, as Onlook's); a drag past 4px moves it
  (tabDrag.ts, 30 Nov 2026): under the pointer 1:1, never past the first place or the last (so it's never cut off), a neighbour making room
  once it's half covered (180ms `ease-out-soft`, turned back midway), the lines between tabs where they'd be if dropped now, no hover,
  ✕ or tooltip on the others; dropped, it settles from where it is (180ms; at once with reduced motion) and can be caught on the way;
  Escape puts it back; held by an end with more tabs past it, the row scrolls on; a double-click (or F2) renames the project in place (a 24px `panel-field` field, Enter
  or leaving saves, Escape puts it back, a failure its tooltip with a `danger-ink` edge); a middle click closes it; ←
  → Home End move along the tablist. Keys (the app menu's, so they work with the keyboard in the preview too): ⌘T new
  tab, ⌘W close tab (on Projects with nothing open, the window), ⌘⇧T reopen closed tab, ⌘⇧W close window, ⌘1–⌘8 that
  tab, ⌘9 the last, ⌃Tab / ⌃⇧Tab and ⌘⇧] / ⌘⇧[ next and previous (Home among them), ⌘⇧H Projects, ⌘⇧D duplicate tab, ⌘, Settings.
  Opening a project anywhere (a card, Home's prompt, Open Project, a notification, an invite) brings its tab to the
  front (the one in front, else the one looked at last) or opens one at the strip's end; a tab closed in front gives
  way to the one on its right, else its left, else Home; past five projects or eight tabs, the app's **Toast** in its error tone
  at the window's bottom centre (48 up: 16 over the 32px status bar) says it as an error line, "**5 projects are open.** Close one to open another."
  (or "8 tabs are open…"), for 6s (`TOAST_MS`), as does a project that couldn't open; never a glass pill that reads
  as news. Behind the one in front,
  every open tab stays mounted, hidden (`display: none`) and inert (ui/TabPane.tsx: its floating layers portal into
  its own layer, its shortcuts and polls hold, its preview paused by the motion gate); out of sight 10 minutes with
  nothing of Claude's running, it lets its preview go (the dev server stops) and starts it again when it comes back,
  the rest as it was. A tab from the last launch (the window the app opened with keeps its tabs in localStorage
  `originkit.tabs`, each with its view) opens on the view it had; the one in front is a name until it's opened
  ("Opening …", the Spinner, Try again), and the others open quietly behind it, one after another, so going to one is
  instant.
- **Project switcher** (`ProjectSwitcher.tsx`, ⌘O, ⌘T or the tab strip's +, on Home too; its pick opens in a tab; the
  owner's call, 1 Dec 2026): **the command menu's panel** (below), shared with it by `ui/paletteLook.ts`: Home's
  `Dialog`, 750 wide at most, centred at its full height, the 58 tall search row, 40 tall one-line rows and the 40 tall
  footer. Titled "Open a project" (from New tab, ⌘T or +: "New tab", its field's placeholder "Open a project in a new
  tab…", the footer's ↵ "New tab", no row marked as this window's, and every pick a tab of its own). Its rows, under
  "Recent" and "All projects" (New tab's: "Recent", four at most, then "Start" with the command menu's New project,
  Import from GitHub and Import a folder rows, drawn as there, their ↵ "Open" and no Views or New window; the owner's
  call, 1 Dec 2026; no Blank project since 2 Dec, New project there opening its new project's tab at once) (a search's: "Results", every project that matches, then New tab's Start rows that do): the project's 18px mark in the 20 box, its name 14/20 medium, 10
  to where it's published or "Draft" and how long ago it changed, 13.5/20 `home-fg-3`; the live chip ("Building…",
  `agent`) and, on the project shown here, "Open here" (`home-5`). The highlighted row swaps to its buttons: "Views ⇥",
  "New window ⌘↵" (the desktop app) and what Enter does ("Open" or "New tab") with ↵; the project shown here has Views
  alone. A project's **views** show in the same panel: Tab on its row, or Views, puts the project in the back chip
  before the field (a press goes back), the placeholder "Open it in a new tab on…" ("Open it on…" from ⌘O), and the
  rows its views under "Open in a new tab on" ("Open on"), each with its activity glyph and, lit, the verb and ↵
  (Preview, Layers, Canvas, Database, Code, Assets, Analytics; a codebase's Preview and Code), searched as typed ("No
  view matches …"); Enter opens the project on the one picked (from ⌘O its tab comes forward on it); Shift+Tab, Escape
  (the dialog stays) or Backspace in an empty field go back to the projects as they were. The footer: ↑↓ Move, ↵ and
  the verb, ⇥ Views (in a project's views "⇧⇥ Back"), ⌘↵ New window, and the count at its right. Loading is the Spinner
  with "Loading projects"; a failed list says why in `home-danger`; none: "No projects yet." or "No project matches
  “…”.". Arrows move, Enter opens, ⌘Enter in a new window, Escape closes.
- **Command menu** (`CommandPalette.tsx` over `palette.ts`, `paletteHost.tsx`, `paletteGlobal.tsx`; ⌘K everywhere: Home,
  a project, a field, the preview's page (its bridge passes ⌘K on); since 27 Nov 2026, Raycast's way): the shared
  `Dialog` in Home's look (`look="home"`, `bare`; the owner's call, 30 Nov 2026), `min(750px, 100vw − 48px)` wide
  (Raycast's, as are the rows; the owner's call, 30 Nov 2026) and `min(560px, 76vh)` at most, its top where that height
  would be centred (`max(48px, (100vh − height) / 2)`) so a shorter list never moves the field. A 58 tall search row on
  `home-1` over an inset `home-line-2` rule (the 18px search glyph in a 20 box, 18 in, 12 to the field 17/22
  `home-fg-1`, placeholder "Search projects, views, pages, actions, MCP, skills…" in `home-fg-3`, the Spinner while
  items still load, Esc) over a list on `home-2` that scrolls, 8 in: sections titled 12/16 medium `home-fg-3` (with
  nothing typed: Recent, This project, Projects (six), Tabs, Go to, Start, Actions; a search is one ranked list,
  "Results", then "Or" over the fallback, or "No match" over it alone), rows 40 tall, one line, radius 8, 10 in, 12
  apart: the item's 18px glyph or picture in a 20 box, bare (no tile or edge; a project's theme letter, the view's
  activity glyph, Claude's mark…) `home-fg-2`, the title 14/20 medium `home-fg-1`, 10 to what more it says 13.5/20
  `home-fg-3` (which truncates first), and at the right its key as a **Kbd** and its kind 13/16 `home-fg-3` (Project,
  View, Page, Action, Tab, MCP, Skill, Claude, Go to). The highlighted row is `home-4`, no ring (its glyph `home-fg-1`),
  and swaps those for what Enter does ("Open", "Show", "Send", 12.5/16 medium `home-fg-2`) and ↵, with a "Views ⇥"
  button first on a row that has more (a project): its buttons 28 tall, radius 6, `home-6` hovered. A row that can't run
  says why at its right in `home-fg-3`, its words `home-fg-4` and its icon grey (no fade). Tab on a project shows its
  views in its place (a 28 tall `home-3` back chip before the field, `shadow-edge`); the footer (40 tall on `home-1`
  under an inset `home-line-2` rule, 18 in, 12/16 `home-fg-4`): ↑↓ Move, ↵ and the verb, ⇥ Views or ⇧⇥ Back, ⌘↵ New tab
  on a view (its row's "New tab ⌘↵" button too; no New window here, the switcher keeps it), and "⌘K anywhere" at its
  right. With nothing matched in a project, **Ask Claude: “…”** sends the words to the chat; on Home, **Start a project:
  “…”** puts them in the prompt box. ⌘K again or Escape closes it (in a project's views, Escape goes back first).
- **Project top bar** (drawn as "Project view, the prototype's look" says; `TopBar`, on the shared `Button` / `IconButton`, pills). A viewer's (docs/agents/workspace.md
  "View only"): the name as plain text, a neutral md **View only** Badge after the switch chevron (in the tab strip, the
  first of the actions) with `viewOnlyLine` as its tooltip, and no GitHub or Publish. In the window's tab strip (every window
  since 26 Nov 2026, see Tab strip) it is only its right side, in the strip's slot: the tab names the project and
  renames it, and the strip has the lights. Without a strip: 52px at the panel's top, the window's
  drag strip on the canvas (AppFrame's `titleBar`), 44 tall so its row is the traffic lights' (x16 y16, centred at 22),
  no fill and no rule, 88px in on the left in the desktop window (clear of the lights, x16 to about x76; 64px in full
  screen and the browser-only UI), 8 on the right (Publish ends on the panel's right edge), its two ends
  apart. Left, 12 apart: Back to projects, a 28px round `IconButton` (the chevron), the project's name 15/20 medium
  −0.01em `paper`, truncating, with Switch project after it (a 28px round `IconButton`, the 14px down chevron, 8 closer
  to the name; "Switch project" with ⌘ O as caps its tooltip: the project switcher).
  Right, 8 apart (no History button since 24 Nov 2026, the owner's call: **Version history** is in the preview bar's
  ⋯, 1 Dec 2026). No Undo or Redo here since 28 Nov 2026 (the owner's call):
  they're the chat's, a reply's **Revert** and the last message's **Rewind** (see Claude panel), and ⌘Z / ⌘⇧Z, which
  work in the app and in the page outside its fields (never in a field, the composer or text being typed over), ⌘Z
  putting the copy popup's last change back first when it has one; a step done says "Undid the last change" / "Put
  the change back" as the stage's edit note (1.5s), never the version's label. First: **GitHub**, the 15px GitHub mark
  alone (`IntegrationMark`, `home-fg-1`; the owner's call, 30 Nov 2026: no button's box, and no Connect GitHub pill
  while signed out): a 30px square with no fill or edge at rest, `home-3` hovered and open, opening the GitHub popover;
  signed out, its press opens it already signing in. While the project has no repository to push to (`unlinked`:
  signed out, or signed in and never pushed; `useGithubState`: asked as the project opens, when the window comes back
  to the front and whenever the popover reads it) its tooltip and name are "Connect project to GitHub", else "GitHub"
  (an E2E run, where GitHub isn't set up, too). While the project has changes GitHub doesn't (`github.changes` over 0)
  it carries the update's 6px `attention` dot at its top right (5px in, a 2px ring in what's behind it cutting it from
  the mark) and its tooltip says "GitHub · 3 files to push"; no tooltip while the popover is open; **Export**, a secondary sm pill (16px download glyph, 9 / 11
  sides), which opens the macOS folder picker ("Export the site", Export Here, at the folder picked last); a folder
  picked exports the site's own Next.js project there and opens the Export popover under it, a cancel does nothing, and a press while
  the popover is open closes it; with nothing to export or Claude editing it's held (`blocked`: off, its reason as the
  tooltip: "Add a section first." / "Claude is still editing. Export once it's done."). **Sync**, on a shared project
  only when there's something to sync (`showsSync`: others' changes wait, a sync asked for a choice, one runs or its
  popover is open; never "Up to date", which only confused people; on a Live project, which brings changes in by
  itself, only once others' changes have waited `LIVE_SYNC_WAIT_MS`, 15s, i.e. a sync that needs a choice): the same
  secondary sm pill (9 / 11 sides), the 16px reload glyph turning while it syncs, then its word (`syncButtonLabel`:
  "Sync", "Syncing…"); with something new, a 6px `attention` dot 6px before the word and the tooltip
  `syncButtonTooltip` ("3 new from Dipesh. Sync brings them in."). A press starts the sync and opens the Sync popover;
  a press while it's open closes it (the sync goes on). **Restart server** (`RestartServerButton`; the owner's call, 1 Dec
  2026), after Sync and only once the app's server has stopped by itself: a bar button (30 tall, its glyph's side 10) with
  the 16px `RotateCw`, a 6px `home-danger` dot and its words, what happened as its tooltip (`restartFace`); pressed, the
  Spinner and "Restarting…" with no tooltip; a restart that failed, as before with the other way out. On Home, with no bar,
  it's at the sidebar's foot, 10 over the update pill's place and the account row. **Share**, the same secondary
  sm pill (11px sides), opening the Share window; once others have access, up to three 20px initials (`Avatar`, 10px
  medium, overlapping 6) sit 4px in before the word, each but the last with a 2px gap cut where the next overlaps it
  (`STACK_CUT`, a radial mask, so the pill's own fill shows through, hovered or not; never a ring in a fixed colour).
  A letter `Avatar` is opaque, in the person's own tone (`avatarTone`, cloud.ts: FNV-1a of the email over theme.css's
  `--color-avatar-*`, violet, blue, green, rose, teal: a dark fill and its soft ink), so overlapping initials never
  show through each other and a person keeps one colour everywhere.
  **The room is on Share** (the owner's call, 30 Nov 2026; it was in the Claude panel's header, where it took the chat
  tabs' room): on a shared project the faces are whoever's here now first (`shareFaces`: `roomPeople`'s order, whoever's
  Claude is working first), then the others with access, three at most (`SHARE_FACES`; no "+N", the tooltip names
  everyone here). A face is bright only while its person is here; the others are at 40% (`data-away`), Live or Sync. A Live project has a 6px
  `home-success` dot after the faces, beside them and never on one (`share-live-dot`: it's the project's, not a person's;
  no "Live" word). Its tooltip (`shareLine`) is "Live · " and `roomLine`: "Eve is
  here", "Eve and Dee are here", "Claude is working for Eve"; "Live" alone with nobody here; none on a Sync project
  nobody else has open, or while the Share window is open.
  Every `Avatar` (here, the Share window) is the person's photo filling the circle (`object-cover`) when
  OriginKit gave one on Google's or GitHub's hosts (`avatarSrc`, cloud.ts; the window's `img-src` allows only those),
  loaded with no referrer, the initial again if it fails to load. The room's names are OriginKit's first names when it
  gave a name (`withFaces`, `firstName`), else `roomPeople`'s. Another person's message in the Claude panel has the
  same over its bubble (`SenderLine`: a 20px `Avatar` and their name 6 after it, 12/16 `fog`; the face from
  `PeopleFaces`, ProjectView's people by email, through the record's `author.email`).
  Then, at the far right, the view's one primary, **Publish**: the white button, dark words (13.5/18 medium), always
  "Publish" (the owner's design, 2 Dec 2026: no green dot, no "Published"; the popover and the status bar say what's
  live and what isn't, and a screen reader hears it). While there's nothing to publish (a blank draft) or Claude is
  editing it's held: a grey `home-3` fill with `shadow-edge`, dim words, its reason as the tooltip, and it can't be
  pressed. While a publish goes on with the popover closed, the Spinner and "Publishing…" ("Updating…"); a publish
  that failed with it closed, a 6px `home-danger` dot until the popover is opened and closed. It opens the Publish
  popover. No session clock.
- **Notification center** (Notifications.tsx, pure parts in notifications.ts): Arc's notification-center
  (uiarc.dev, `pnpm dlx shadcn@latest add @uiarc/notification-center`, in `components/arc/` as the registry ships it,
  MIT), its rows' behaviour and motion kept but its look the app's (the owner's call, 26 Nov 2026: it had Arc's own
  tokens, a lighter surface, a 20px heading and its own popover), the OriginKit look since 30 Nov 2026: the panel is
  `data-look="project"` (Home remaps nothing itself), and its stylesheet keeps Arc's token names, each set to the app's
  token; a name that look also says (`--accent`, a fill there) isn't leaned on. The trigger at `triggerSize="sm"` is the bell alone, the same as the Settings gear beside it (the owner's call, 30 Nov 2026): lucide's
  `bell` 17px, stroke 1.6, `home-fg-2` in a 28px round, `home-5` and `home-fg-1` hovered or open; its badge 16px ringed in `home-3`, at the right end of Home sidebar's account row (in place of its chevron, x 218). The panel is the app's **DialogPopover** (inside Presence: its
  surface, shadow edge, radius 12, popup motion, Escape and an outside press; a press on the bell toggles it), 360
  wide, centred on the bell and 8 from it, under it, or over it where there is more room there (Home's bell sits at the sidebar's foot: `anchoredPlace`, kept 8 inside the window, measured as it opens and as the window resizes; fixed and portalled to the tab's popup root, so the sidebar's scroll never clips it), at most 560 tall (radius 12, `home-2`, the popup's ring). One header row, 52 tall (16 in, 11 at the right), ruled off the
  rows by a `home-line-2` line (screen readers still hear "N new updates" / "You're all caught up"): "Notifications"
  14/20 500 `home-fg-1` with, only when something's new, the rolling count 12/16 `home-fg-3` in a 22×20 `home-4` tag
  (6 corners); at the right, 4 apart, a quiet **Clear all** (words, while there are rows), in the desktop app a ⋯
  (`PanelIcon`, "Notification options") whose one row is **Send a test notification** (held while it goes: a debugging
  action isn't a header button), and ✕. **Clear all can be undone**: a foot ruled off, 44, "Cleared 5 notifications"
  12/16 `home-fg-3` and **Undo** (a `home-5` row button), until the panel is next opened or closed by the bell; access
  requests stay (they wait on an answer). Read by opening (the owner's call, 26 Nov 2026): opening the panel marks
  every row read, so the badge goes at once and there's no Mark all read, All / Unread or a row's Mark read. **Every
  word keeps 4.5:1 on its ground, seen or not** (names `home-fg-1` new and `home-fg-2` seen, the rest `home-fg-3`;
  never a fade): what was new this time (`fresh`) has a 6px `home-fg-1` dot before its time. **The rows** (the owner's
  call, 1 Dec 2026, after a critique of a reference's cards, which said each thing twice): edge to edge, 12 above and
  below, 16 at the sides, ruled apart: a 32px round slot, 10, the name 14/20 500 with the time 12/16 `home-fg-3` at the
  right, and under it up to two lines 13/19 `home-fg-3`; buttons 10 under. The slot means one thing: a person's face or
  initials (`home-5`, a `swatch-edge` ring), else **what happened**, a 16px glyph (`CircleCheck` on
  `home-success-wash`, `TriangleAlert` on `home-warning-wash`, `MessageCircle` a question, `CircleArrowUp` a version,
  `Users` joined; the last three `home-fg-2` on `home-4`). A row that opens something is **one press over all of it**
  (`home-3` hovered, its words `home-fg-2`; "Open project: <name>", "See update"), no card, arrow or expanding; a ✕
  takes the time's place under the pointer or the keyboard (**Dismiss**, 20px, 4 corners, `home-5` hovered). **A
  failure still standing** (a warning with nothing newer about its project, `needsLook`) comes first among the kept
  rows, its words `home-fg-2` and its name `home-fg-1` though seen. Buttons under a row's words are a list row's (28
  tall, 12.5/16 500, 6 corners): the main answer white (`home-action`), another `home-5` with `shadow-edge-overlay`
  (`home-6` hovered); held, words `home-fg-4`; waiting on an answer, the Spinner and its look kept. They cascade in and
  collapse out on Arc's springs. Empty: centred in 160, a 36px tile (8 corners, `home-4`, `shadow-edge-overlay`) with
  the bell 17 `home-fg-3`, 12 over "You're all caught up" 13.5/20 500 and "Invites to projects and new versions show up
  here." 12/18 `home-fg-3`, at most 220 wide. The rows:
  while the system has the app's notifications turned off, **Notifications are off** first (the warning tone, no time:
  "OriginKit can't show notifications, so you won't hear when Claude finishes while you're in another app. Turn them on
  in Settings, then send a test."), with **Send test** (Sending… while it goes) and a white **Turn on** (System Settings
  > Notifications at the app); it goes once a notification shows, and a dismissed one comes back with the next refusal.
  Then **invites** to someone else's project (the sender's name and face, "Invited you to “Toothly”. Open for 13 more
  days.", sent 14 days before it ends), with **Decline** and **Accept** (Accepting… while it goes; the panel stays open
  and the row becomes "Toothly", "You joined. It's under Shared.", opening it; a refusal in the row's text).
  Then what this Mac kept, failures still standing first and the rest newest first (`orderEvents`): Claude's work in a
  project that ended while the window was behind others (the project's name over one clean line, "Finished: …",
  "Couldn't finish: …", "Page shows an error: …" or "Question: …", `workLine`; the ask's own quote marks go, in the
  macOS notification too), a project that got ready with nothing showing it (its name over "Imported. It's on Home."),
  each opening the project, and a new version (once per version), opening the update. Read, dismissed and the kept rows live in localStorage
  (`originkit.notifications`, 50 rows), so every window shows the same list. Under 1100px of window (no sidebar)
  there's no bell yet.
- **Access requests in the Notification center**: an owner's pending edit-access requests come first, each under the
  person's name, "Asks to edit “<project>”. They can view it now.", with Deny and a white Approve; answered, the row goes.
- **Share window** (`ShareWindow` in Sharing.tsx, pure parts in share.ts; the top bar's Share; the designer's Share
  popover, 2 Dec 2026, in place of the seat "room"): a `Dialog` in the top bar popovers' surface (`TOP_SURFACE`, see
  "Top bar popovers"), 420 wide, 4 under the Share button and kept 8 inside the window (`below`), centred when there's no
  button to hang on; its body scrolls in a short window. **Header**: "Share project" 600 16/21, the 32px **How
  collaboration works** (the help glyph, `collab-guide-open`) and ✕. **The way in** (`share-add`): one typing field
  (`data-share-door`, `home-inset`, border `home-line-2`, 36 tall) holding the chat's `ComposerField` with **the people
  about to be invited as its @ mention tags** (`inviteField.ts`) and the role they'll have as a 26px picker inside it, the
  white 36px **Invite** beside it, on once every word typed is an address (its Spinner while it sends). An address is a
  tag from the comma, semicolon, space or new line after it, or Enter; the box grows to three lines and then scrolls.
  What happened is said 12/17 under it (a refusal in `danger-ink`). **The people added before** (`RecentPeople.tsx`)
  list under the field once it's pressed, typed in or ↓ is. A viewer has no field: an eye and one line (`share-view-only`)
  in a `home-2` card. **Requests** to edit come next, the owner's, one row each (`share-request`) with Deny and Approve.
  **People with access**: a list (`share-person`, `share-invite`; about three rows, more scroll under a fade), each a 28px
  face, the name 500 `home-fg-1` ("(you)" `home-fg-3`) over the address, an invite's with its state after a dot
  ("Invited 18h ago", or "Not emailed" `home-fg-1`) and its face inside a dashed ring; at the right the role, a 32px
  raised picker where the caller can change it, plain words where not. **A role's list** (`Menu look="pop"`, 220): Editor
  and Viewer, each over what it lets them do, the check ahead of the chosen one; after a rule what else the seat takes,
  words alone: a person's Make owner and Remove access (danger), an invite's Copy invite code (only while this window
  holds it), Invite again and Cancel invite (danger). **Make owner** confirms over the window. **How you work together**
  (`collab-mode`): a `home-3` card with a 32px swap tile, the title over `collabLine`'s, and the `inset` `Segmented` Live /
  Sync for the owner; anyone else reads the mode's name, `COLLAB_MODE_OWNER_ONLY` its tooltip. **The foot**, under an
  inset hairline: who the link lets in (`share-access`, `accessLabel`), for the owner a picker (a pop list, 260: "Only
  those invited" while there's no link, "Anyone with the link" to view, "Anyone with the link can edit", each with its line;
  Reset link after a rule, confirmed over the window), and **Copy link** at the right (turns the link on at Viewer when
  there's none; "Copied" with a green check; held with its reason while the list can't be read). When it can't read who
  has it, one line by why (`share-unavailable`) with its way out (Add to my account, Sign in to OriginKit, Try again).
- **Step guide** (`ui/StepGuide.tsx`; the idea from Onlook's tour, github.com/onlook-dev/onlook, Apache-2.0, our own
  words and drawings): a feature explained a step at a time, the shell both guides share (Working together, below;
  the OriginKit picker's How to use AI search): what follows for Working together is its look, and a step may add a
  28-tall chip under its words (`pill` on a `pill-edge`, 12/16 `mist` and a 12px ›) that does what it says.
- **Working together guide** (`CollabGuide.tsx` in the Step guide, its words in `collabGuide.ts`): collaboration
  explained a step at a time. The
  Share window's header always has **How collaboration works** (the help glyph),
  which opens it over the window (the Share window `covered` meanwhile; closing it goes back there). A bare centred
  Dialog 520 wide: a 232-tall stage on `obsidian` with a `rule` under it, holding the step's drawing (the app's own
  parts small: mini windows on `card` with three dots, pills, `Avatar`s of made-up people, Sam and Maya, never a real
  address), fading in per step, and the ✕ `IconButton` at its top right; then 24 in "Working together · 3 of 7" 12/16
  `fog`, the title 16/22 medium `paper` and a line or two 13/20 `mist`; then the dots (6px, the step's 16 wide
  `paper`, the rest `white/20`) and Skip (quiet, first step) or Back (secondary), and Next / Done (primary). ← and →
  step through (`stepAfter`, never while typing), Escape closes. The seven steps: Invite people, Everyone works on
  their own Mac, Sync, When changes overlap, Live, One Claude at a time, Nothing gets lost (with who can do what);
  their words say what the app does now (docs/agents/cloud.md), so change them with it.
- **Live on the stage and in the panel**: others' changes that came in by themselves show for 6s (`ARRIVED_MS`) in
  the hint pill's place at the stage's foot (the same glass pill, a 6px `success` dot, `arrivedLine`: "Eve: Edited the
  text in Hero 05", truncated), never over a tool's hint. Someone else's send is a turn like any, read only: their name
  12/16 `fog` over the bubble (`turn-by`), no Stop, Try again or Continue, its steps streaming while their Mac runs it.
  A send waiting for their Claude says "Waiting for Eve's Claude to finish…" in the queued line's shimmer. While this
  Mac's Claude works without the turn (`outOfTurnLine`: someone took it while this Mac was away, or the account couldn't
  be reached), a second glass pill sits 8 above that one (bottom 56, min-height 32, 8/14 padding, wrapping, a 6px
  `warning` dot, 13/16 `mist`, `preview-out-of-turn`) until the turn is this Mac's again; Share's tooltip says the same. While someone else's Claude has the turn, the Select tool's lines on the page are its blocked grey with
  "Eve's Claude is working on the page. Edit it once it's done." (`remoteEditBlocked`).
- **Invites on Home** (`InviteRows`): over the projects sheet's search row, 24 above it, the "On this Mac" list's
  build (a white/2.5 card, 6 in, radius 20): a 48px row per invite, its sender's 28px photo or initial, "<sender> invited you to
  <project>" 14/20 (names `paper`, the rest `fog`), then sm Decline and a white sm Accept (which opens the project);
  a failure under it in `destructive`. **Join with a code** (off for now, `JOIN_WITH_CODE`) is a tool, not a tab: the first of the sheet header's
  right-hand tools (`JoinTool`, `SHEET_TOOL` like Plugins and Skills: a 16px `fog` key glyph, the words 13/20 `mist`, no
  fill, `pill` on hover), shown for an account's list; also in the sidebar's account menu and as Shared's empty
  state's action ("Nothing shared with you yet", the key glyph). Its dialog, **Join a project** (`JoinDialog`): the 400
  Dialog, the line "Paste the code from your invite email", one lg mono field labelled Invite code that formats as it's
  typed or pasted (`formatCode`: uppercase, dashes put in, XXXX-XXXX-XXXX), its refusal under it in `destructive`,
  Cancel and a white Join enabled once the code is whole; joined, the project opens.
  A shared project's card shows who shared it as its faces, its badge says "<email> editing" while someone has it, and
  its ⋮ (and the sidebar row's) says Leave project, confirmed as "Leave “<name>”?" (it stays theirs; this Mac's copy
  goes to the Trash). The tab pills are only tabs: **All**, My projects and **Shared with me** (with their
  counts; shown for any account, empty or not); My projects is the account's own.
- **Invite request** (`InviteRequest`, App's, over Home or a project; an invite opened with `originkit://invite?code=…`,
  or a share link with `originkit://join?link=…`, which says "<owner> shared “<project>”", what the link lets them do,
  and a white lg Open that joins; a gone link says so with Close):
  the Dialog at 440. Signed out of OriginKit: "Sign in to OriginKit to accept your invite", a `fog` line, Not now and a
  white lg Sign in to OriginKit; while the browser is out, "Finish signing in in your browser. Your invite waits here.",
  a Spinner and "Open the sign-in page again" (a `mist` underlined button) at the foot's left, and Cancel; a failed
  sign-in's words in `destructive` with Try again. Signed in: "<inviter> invited you to “<project>”", a `fog` line,
  Decline and a white lg Accept (its Spinner while it goes); when the account isn't the invited address, a 13/18
  `attention` note saying so and that accepting adds it to this account. Not open: the reason as the title (expired,
  cancelled, already accepted, sent again, the project gone) with one Close; already theirs, Open. While it looks the
  invite up: "Opening your invite…", a Spinner, Close.
- **Invite page** (supabase/invite-page/index.html, https://invite.originkit.app; not the app's chrome): the invite email's
  look (email-shell.ts): `#0f0f10` page, OriginKit's logo and 26px wordmark, a 560 `#1b1c1d` card (radius 20, 36 in;
  18 on a phone), Inter, a 22px semibold title, 16/1.4 text, one full-width orange `#fa7319` 48px primary with "→",
  quiet `#292a2c` secondaries side by side under it, 14px `#b7b7b8` lines, and the email's footer (© year Originkit |
  originkit.dev | Privacy Policy). Its one link is Download for Mac: no face opens the app.
- **Export popover** (`ExportPopover`, on `StatusPopover` with `side="below"`: 300 wide, 12px in, under its trigger
  (the top bar's ⋯ beside Publish), 6px down, growing in from the top left; Escape or a press outside closes it, focus
  back on the trigger). It opens once a folder is picked. Every popover's foot is `Actions`: md 32 buttons at the right, 8 apart, the primary last, a 12/16 `fog` note at the
  left; faces swap with `FaceSwap` (crossfade, height tweened); errors are one plain sentence 13/18 `destructive`
  (`Failure`) with the way out as the primary, a raw log under `Details`. **Running**: "Export the site" 14/20
  medium `paper`, the Spinner + "Exporting…" 13/20 `mist`. Closing it while it runs ends the export: no folder is made. **Done**: a drawn 12px `success` check + "Exported" 14/20 medium; under it, 20px in, the folder's own name 13/18
  `mist` in full (sans, never mono) and "in Downloads" `fog` (its parent; the full path is `data-path` and Show in
  Finder's); "The site's own Next.js project: its README says how to run and deploy it." 12/16 `fog`; the sections
  left out as attention rows (a 12px warning triangle, 12/16 `attention`); then **Show in Finder** (secondary).
  **Failed**: "Couldn't export the site", the reason, and the white **Try again** (off while Export can't run).
- **Top bar popovers** (`ui/TopPopover.tsx`; the designer's GitHub, Share and Publish popovers, 2 Dec 2026): one shell,
  360 wide (Share 420), 4 under its button, 16 in, 16 between parts, `rounded-surface` on `home-1` in a `home-pop-edge`
  edge with a deep shadow (`shadow-home-pop`), 13.5/19.6 `home-fg-2`. **Header** (`PopHeader`): the title 600 16/21
  `home-fg-1` over a 12/17 `home-fg-3` line, ✕ (32) at the top right; a face reached from another has ← before the title
  instead. **Buttons** (`PopButton`) are 36 tall, `rounded-control`, 13.5 medium: `go` the white one, `secondary` raised
  `home-5` in `home-line-4`, `danger` washed red; off, a grey fill with dim words; busy keeps its look under a Spinner.
  **Band** (`PopBand`): the foot, under a hairline 8 in from the edges: the main action over a quiet 32px way out
  (`PopLeave`, red on hover). **Parts**: `PopFacts` (what a confirm changes, a glyph per fact, in a `home-2` card),
  `PopCard` (a raised `home-3` card), `CopyField` (an address in a recessed 32px field, pressed to copy), `LivePill`,
  `PopMessage` (a washed row, red or amber). A list open over one is `Menu look="pop"` (`home-3`, `shadow-home-list`,
  6 in, the check ahead of the chosen row, its `description` under its words). **Corners** are the app's ("Corners"):
  cards, messages and typing fields `rounded-field`; buttons, rows, pickers and `CopyField` `rounded-control`; a button or
  tile inside a field or card `rounded-chip`.
- **GitHub popover** (`GithubPopover`, under the top bar's GitHub button, a top bar popover). From the status bar's
  GitHub item (`view="account"`) it's the account instead, above the item at 340 as the other accounts' are: GitHub's
  mark, its status Badge, a line, and Connect GitHub, Cancel, Try again, or **Push to GitHub** (which turns it into the
  push form) with a quiet Disconnect. It opens on the status it read last for the project and stays unseen until GitHub
  answers (400ms at most). **Not connected**: "Push to GitHub", "Keep this site's code in a repository you own.", the
  white **Connect GitHub** with the mark. Opened from the top bar while signed out it starts the sign-in at once (once).
  **Signing in**: "Connect GitHub", the Spinner and "Waiting for the browser…", Cancel and Open GitHub again.
  **New repository**: "Push to GitHub"; "Repository name" over a 36px typing field holding the login and a slash ahead of
  the name (`github-identity`); "Who can see it" over the `inset` `Segmented` Private / Public; the band's **Create and
  push** over **Disconnect GitHub**. A name already taken: the field's line red, a red message with "Try instead" and a
  chip that puts `<name>-site` (or the next number) in the field, Create and push off. **Pushing**: "Pushing to GitHub",
  "You can close this. We'll keep going.", "Uploading files to <repo>" with n / total over a 6px bar. **Pushed**: "<repo>
  is on GitHub" ("Changes pushed", "Already up to date"), an amber message when it replaced commits made elsewhere, the
  repository card (owner / repo, Private or Public when this push made it, branch and when, its address to copy) and
  **Open on GitHub**. **Linked**: "GitHub", "Linked to your repository.", a `home-2` card with the repository (a press
  opens it) and when it was pushed ("2h ago"), then "3 files to push" with an amber arrow or "Everything here is on
  GitHub" with a check (`github-changes`); "Use another repository" under it; with something to push, "What changed
  (optional)" and the band's **Pull** beside the white **Push 3 files**; with nothing, **Pull** alone; **Disconnect
  GitHub** under either. Both are held while Claude edits, with why above them. **Disconnect GitHub?** (← back): what stays
  on GitHub, that OriginKit stops pushing from every project, that you can reconnect; Cancel and the red Disconnect.
  **Pull held**: "Pull from GitHub?" with `heldLine`, Cancel and Pull anyway. **Pulled**: how many files, the card, Open
  on GitHub. **Failed**: "Couldn't finish with GitHub", the reason in a red message, **Try again**.
- **Publish popover** (`PublishPopover`, under the Publish button, a top bar popover; the designer's, 2 Dec 2026).
  Nothing we don't have (domains, plans, visitor counts) is shown. **First publish** (`data-face="name"`): "Website URL",
  16 down one card in a 1px `home-pop-edge` line (brighter while typing): a 36px `home-0` row with the flame, the name
  typed in place (prefilled from the project's name, slugified) with ".originkit.app" `home-fg-3` after it, the name's
  check as a small Badge (`publish-name-badge`: Checking, Available, Yours, Taken, Can't use, Couldn't check) and the
  pencil ("Edit address"); under a hairline, a 36px `home-2` row, "Visible to anyone with the link" (or "password"). Why
  it can't be used is 12/17 under the card (`publish-name-line`). Then the white **Publish**, full width (**Sign in to
  OriginKit** when signed out). **Publishing** (centred, ✕ alone: "Close: publishing goes on"): the flame in grey,
  "Publishing your site…" 500 15/22, the address to copy, a 200×4 bar, its unfilled part hatched, filled by the steps the
  server has reached, and the current step under it (`publish-steps`). **Live**: "Your site is live" over "Anyone with the
  address can visit."; a card with the address (`publish-link`, opens it) beside the green **Live** pill, "Published 2
  hours ago" (`publish-updated`) and the address to copy; the band's **Visit site** over **Unpublish**. With changes the
  live site doesn't have it's "Publish changes", "Your live site doesn't have your latest changes." and **Update site**
  (never "live" over changes that aren't, #28); an update keeps this view, its button busy ("Updating…") and the step in
  the card. A search note (`publish-seo-note`) is one quiet line over the band. **Unpublish site?**: what goes offline,
  what stays, that it can be published again; Cancel and the red **Unpublish**. **Failed**: "Couldn't publish", the reason
  in a red message, the log under Details (`publish-log`), **Try again** or Sign in to OriginKit.
- **Optimize website** row (the Publish popover's First publish and Live faces, last, under an inset hairline;
  `publish-optimize`): 48 tall, a 16px chart glyph, "Optimize website" 500 13.5/20 `home-fg-1` and "Speed and
  accessibility" 12/17 `home-fg-3` at the right. It opens the Optimizer dialog.
- **Optimizer dialog** (`OptimizeDialog`, on the shared `Dialog`, 480 wide, 120 from the top, its body scrolling past
  the window less 160): "Optimize website" and its line (Lighthouse on every page, mobile and desktop; Claude fixes
  what fails without changing the design; Lighthouse again). Once the first audit is in, the **scores**: a grid of a
  48px row-label column ("Before", "After" 12/16 `mist`) and the four categories (Performance, Accessibility, Best
  Practices, SEO 12/16 `fog`, centred) over 48px **score rings** (a 4px `border` track, the score's arc over it from
  the top, round caps, the number 14/17 medium tabular inside, all in the band's tone as Lighthouse bands it: 90–100
  `success`, 50–89 `attention`, 0–49 `destructive`, not scored `ash` with "–"; the arc eases 700ms `ease-glide`, still
  under reduced motion); the After row once done, each ring with its change under it 11/14 `fog` tabular ("+12",
  "−3", "±0"). Then the **steps** 16 down, 3px apart: a 16px mark (the Spinner `paper` running, a `success` check done,
  a `destructive` ✕ where it failed, a 6px `ash` dot waiting, `hairline` skipped) 8 before the step 13/18 (`paper`;
  `ash` waiting or skipped) with its line 12/16 `fog` under it: Auditing ("Home on mobile"), Issues found ("3 issues
  to fix · 1 up to the hosting", "Nothing to fix"), Fixing (Claude's activity · "2 files changed"), Retesting. Done:
  why the change was taken back 13/18 `attention`, the run's note 13/18 `fog`, "Fixed 3 issues" (what changed in Claude's words, each colour change among them, else the issues' titles) and "Files changed"
  (13/18 medium `mist` headings over 12/18 `fog` lists, the files mono, 96 tall at most, scrolling). Failed: the
  message 13/18 `destructive` and `Details` for the raw lines. The footer (lg `Button`s): idle **Start** (white,
  `blocked` by `publishBlocker`'s reason, said as the footer's note), running **Stop** with the note "Closing this
  keeps it running.", after a run quiet **Undo** (history.undo of its version; then "The optimization was undone."
  12/16 `fog`), **Review changes** (closes this and opens Review changes on the version) and white **Run again**; no
  Undo or Review changes without a version. Escape, ✕ and the scrim close it; closing never stops the run.
- **Optimizer pill** (TopBar, just before Publish): an sm `Button` pill like Sync's (11 right, 9 left;
  its words 13/20), the Spinner `fog` while a run is live, else a 6px dot (`success` done, `destructive` failed), and
  `pillLabel`'s words: "Optimizing · Auditing" / "· Fixing" / "· Retesting", "Optimized", "Optimize failed". It shows
  while a run is live and, after one ends, until the dialog has been opened on it (a run that ended before the view
  began watching it doesn't bring it back); hidden while the dialog is open. A press reopens the dialog.
- **Version history** (`VersionHistory`, HistoryPopover.tsx; the owner's design, 3 Dec 2026, in place of the dot list of 1–2 Dec;
  the builder UI prototype's `src/components/VersionHistory/`): the preview bar's ⋯ **Version history** sub-menu, beside the menu
  on a press or the pointer resting on its row, 300 wide, radius 16, `home-1` with the popup's shadow and a `home-line-3` ring. A 40
  header over a `home-line-2` line: a 26px **Back** (radius 10, a 15px chevron, `home-3` hovered), 6 to "Version history" 600 13.5/20,
  the count 12 `home-fg-3` at the right; scrolled, the line steps to `home-line-3` with a soft shadow under it. **The list** 312 tall at
  most, 8 in (16 under the last row), newest first, as a **timeline**: one 1px `home-line-2` line down each day, the day's label
  ("Today", "Yesterday", "Nov 26") 500 11/16 `home-fg-3` sat on the line on the popover's own fill. **A row** radius 10, 10 × 12 in,
  2 apart: an 8px dot 12 before the words, by who made it (`home-warning` amber for Claude; a hollow 1.5 `home-fg-3` ring for a
  synced copy from a teammate or another Mac; `home-6` filled for you; `home-fg-1` for the current one, a `home-fg-1` ring when it's a
  synced copy), a 3px gap of the row's own fill round it so it stands off the line. The words: the title says **what changed** (never
  "Synced with…": where it came from is the second line) 500 13.5/19.5 `home-fg-1`, one line; when · who 12/16 `home-fg-3`
  ("Claude", "You", "Synced from Maya"; "Claude" with Claude's 12px mark before it in Claude's own orange (`brand-claude`, #D97757), 4 apart, here and wherever Claude is named); the sections it touched 12/16 `home-fg-4`; then, 6 under, the current one's **Current**
  pill (11/16 500 `home-fg-1` on `home-4` in a `home-line-3` ring, its 5px dot, `rounded-tag`) and a **Published** tag
  (11/18 500 `home-success` on `home-success-wash`, `rounded-tag`, its tooltip where and when it went live). Hovered `home-2`.
  **Pressed, a version is picked**: it rises as a card (`home-3` in a `home-line-3` ring) and, 10 under its words, one joined 28px
  control (`home-4`, its `home-line-4` ring drawn over its parts, parts split by the same line, `home-5` hovered, `home-6` pressed,
  12 500 `home-fg-2`, 13px glyphs `home-fg-3`): **Preview** (`eye`) and **Changes** (`file-diff`) open the version preview
  window on that version, on its picture or on Changes; **Restore** (`rotate-ccw`, not on the current one) asks in the row:
  "Restore this version? Your current version stays in the list." 12/17.5 `home-fg-2`, a quiet sm **Cancel** and a primary sm
  **Restore**, which shows the Spinner and "Restoring…" (Cancel held) before the version lands. A picked version, or its question,
  scrolls fully into view inside the list. **Small changes** between two versions are one fold row (a 14px chevron where a dot
  sits, turned 90° open; "3 small changes" 13.5/19.5 `home-fg-2` over what they touched), their rows under it when open.
  **More below**: a 64 fade from nothing to the popover's fill over the list's foot with a pill on it, "4 older" and a 13px
  chevron (24 tall, `home-4` in `home-line-4`, 500 12/16 `home-fg-2`), which scrolls a screenful; gone at the end and while a
  Restore question is open. **A restore**: a new version on top ("Restored “…”", or "Brought back Inbox Hero" for one section)
  becomes current, the menu closes, the preview shows it, and a toast at the bottom centre says what happened with **Undo**
  (6s). While loading, three skeleton rows; with none, "No versions yet. Each change you or Claude make shows here."
- **Version preview** (`VersionPreview`, VersionPreview.tsx; the owner's design, 3 Dec 2026, in place of the three-card window of
  1–2 Dec): a centred window over the scrim, 1240 × 880 at most, 24 from the window's sides; `home-0`, 8 in and 8 between its parts,
  radius 18, a `home-line-3` ring. **Left**, 300, **Version history itself** as its versions panel (`home-2`, radius 14, the same
  timeline, rows and "N older"; headed "Versions" and the count, no Back): press a version to show it; no Preview / Changes /
  Restore row in it, as the window's header has them. **The header**, 52: the version's dot, its title 500 13.5/19.5 `home-fg-1`
  over when · who · what it changed ("5 min ago · Claude · Changed Inbox Hero", Claude with its mark) 12/16 `home-fg-3`, both one line; at the right
  a **Preview | Changes** switch (the `inset` Segmented: 32 tall, 3 in, 26px segments concentric with the 12 track, 13px glyphs,
  12.5 500; Changes held on the current version) and the primary **Restore**, then ✕ (32). The window opens on **Preview** (the
  owner's call, 3 Dec 2026), on Changes only from a Changes button. **Restore** asks in a card under it (300, `home-2`, radius
  16): "Bring back from this version" 500, a radio list (**The whole page** · "As it was here"; **Only Inbox Hero** · "The rest of
  the page stays as it is now", one per section it changed), "Your current version stays in the list, so you can come back to
  it." 12/16 `home-fg-4`, a quiet **Cancel** and the primary that follows the choice (**Restore** / **Bring back Inbox Hero**;
  "Restoring…" / "Bringing back…" with the Spinner). **The picture**, radius 14 on `home-inset`: on Preview the version; on
  Changes it under the current one, cut at a 2px `home-fg-1` line with a 32 round handle (`chevrons-left-right`) you drag or
  move with ← →, labelled "5 min ago" and "Current" (12 500 on dark glass) at the top corners. **The ask line** under it, 44: the
  words ("Ask about this version"), a secondary **Ask in chat** and Send; both put "About the version “…” (5 min ago): …" in the
  chat box, not sent, close the window and leave the caret after the words. Escape, ✕ or the scrim close it. Not under 900 wide:
  the versions panel goes.
- **Version screen** (`VersionShotLayer`, canvas/VersionShot.tsx; the owner's call, 2 Dec 2026: old screens on the Canvas in a
  colour of their own): a picture node of a page as an earlier version had it, a desktop frame wide and the page's whole
  length, beside the page's live frame. Its colour is `board-version` (#7ab8ff, the avatars' blue ink; `board-version-wash`
  at 16%): its ring is 1px of it on screen (selected, the board's own 2px `board-selected`), its title History's glyph and
  its name ("Home · Nov 28, 1:16 PM") in it (`paper` selected), the version's words after them in `fog` while the bar is
  300 wide. Unselected it's one thing to press and drag. Selected, a section under the pointer is outlined 1px
  `section-line` (the preview's indigo: the blue vanished on white pages) with its name in a tag at its top left (12/20
  medium, `section-line-ink` on it, `rounded-br-tag`), picked over `section-wash`; ⇧ or
  ⌘ adds one. The bar by the last picked, at that section's top right 8 in and under its tag (28 down), reaching left past a
  screen narrower than it (never clipped by it), keeps its size on screen: a `home-2`
  `rounded-control` strip on a `home-line-2` inset line and a soft drop, the section's name (or "2 sections") 12/16 medium
  `home-fg-1`, then primary sm **Use in current version** (or **Ask Claude to bring it in**, why as its tooltip; "In the site
  as it is here" in `home-fg-3` when it's there already; the Spinner while that's asked) and secondary sm **Ask in chat**.
- **Sync popover** (`SyncPopover`, on `StatusPopover` with `side="below"` and `width` 320: under Sync, 6px down).
  While it runs: "Syncing" and the `Working` line (`syncStepLine`: "Checking for changes…", "Downloading 3 of 12
  files…", "Combining their changes with yours…", "Claude is combining 2 places you both changed…"). Done: the headline
  (`syncHeadline`: "Up to date", "Sent your changes", "Brought in Dipesh's changes", "Combined 4 files with Dipesh's
  changes"), `Line`s for what else it did (`syncDetails`: who settled the places both changed, a file kept because one
  changed it and the other deleted it, a picture taken from them), then what came in, a 13/18 `mist` line each after a
  4px `fog` dot (`syncLabels`: their versions' words, five at most, "N more" last); the foot: quiet **Undo sync** (held
  while Claude edits, as Restore), secondary **Review** (Review changes for the sync's version) and primary **Done**.
  Undo sync asks inline first, 12/16 `bone`: "Put your files back as they were before this sync? It goes to everyone on
  their next sync; this sync stays in History.", then quiet Cancel and primary Undo sync ("Undoing…" with the Spinner).
  A choice (files it couldn't combine): "Choose what to keep", the question as a `Line`, then a row per file (the path
  13/18 `mist`, truncating, over "2 places changed by both" 12/16 `fog`) with an sm `Segmented` of Keep mine / Keep
  Dipesh's (mine chosen); the foot's note "Nothing is changed until you sync.", quiet Later and primary Sync. Failed:
  "Couldn't sync", the reason as a `Failure`, quiet Close and primary Try again.
- **Try variations** (`VaryPopover.tsx`, pure parts in `variations.ts`; ported). Its entry points, the Outline's section and
  page ⋯ and a turn's footer, wear lucide `gallery-horizontal-end`, takes side by side (`layers` is the Outline's alone). A
  press says what will vary before anything is made, and there's nothing to choose: what was asked for decides it (30 Nov
  2026, both the owner's: a hero asked for and the whole page varied, then a list of sections to tick, "making things
  complex"). A `DialogPopover` 320 wide, as Add page's (7 in, rows 8 in): "Variations of **Hero**" 13.5/19 in 32, the words
  `home-fg-3` and the name medium `home-fg-1` truncated ("Hero and FAQ Section", a page's title for all of it); the preview
  outlines its sections with their names (the bridge's `highlight` with `also`), not the one selected. Then the field, two
  lines, `home-1` in a `home-line-2` border, radius 8, "What should they try? (optional)", focused (↵ starts, ⇧↵ a line);
  Takes 2 / 3 / 4 (`Segmented` sm, 4); over a `home-line-2` rule, what it costs 12/16 `home-fg-3` ("4 takes, each a run on
  Opus 5.5.", `varyNote`) and the primary **Make variations** (the Spinner while they're put on the board). It hangs 6 under
  its trigger, on the reply's button's right edge or the Layers row's left (`ui/place.ts`, so over it where there's no
  room); a second press of the turn's button closes it. Then the **Canvas** opens on them, the whole group in view and
  nothing selected (a selection goes to the composer). A take is one design, whatever it's of: several sections one under
  the other, 800 tall for each up to three. Its bar is under it, 8 off, 32 on screen at any zoom (shrinking to the room a
  set leaves it, `VARIATION_BAR_ROOM`, so it never meets the row under it), over nothing of the take, only while it's being
  made or has failed: `home-2` with an inset `home-line-2`, radius 8, 12/16: its letter in a 20px `home-4` square, radius 4
  (none for a version the chat named, whose name is its title); being made, the Spinner and what it does in `chat-shimmer`
  ("Designing", "Writing Hero"); failed, why in `home-danger` and **Try again** (24, radius 4, `home-4`, `home-5` hovered).
  Ready, the bar goes (the owner's call, 1 Dec 2026: no words under a version) and **Try on page** is in its title bar,
  beside Preview and as it is, always there: lucide `gallery-vertical` at 14 (a section with the page above and below it),
  its tooltip "Try on page" over the version's idea in `home-fg-3`. Zoomed out to where a group's titles hide (a whole set
  in view), it's in the frame's outline ("Outline tab") while the pointer is over the frame or it's selected,
  none under 90 wide on screen. While it's made its frame is the blueprint (Canvas, "A version being built"). The
  header says "Making 4 variations of Hero, 1 ready" with the Spinner and **Stop** at its left while any are. Tried, the
  page has each of its sections framed where it is, the first named; the rail shows them white and the rest to read, 8
  apart, with no page to pick, no Replace and no Insert here (it goes nowhere else). Applied or discarded, the whole set is
  in view again. A section changed since: the toast says so, sticky, with **Replace anyway**. Any design copied from a section
  still on a page has Try on page the same way (⋯ Try on page has the icon too).
- **Review changes** (`ReviewChanges`, on `Dialog` 760 wide): what a version changed against the one before it, from
  a finished chat turn's quiet sm **Review changes** (in the turn's footer row, beside Copy, once a turn that wrote a
  file or changed the page has settled) or History's View changes. Title "Review changes", the version's words as its
  description; the files in a list scrolling past 60vh, 8px apart, each a 12px-radius row with a 1px inset `border`
  edge: 40px tall, a turning 12px chevron (`fog`, 160ms), its status as a `bg-tag` pill ("Added", "Changed",
  "Deleted", 12/16 `fog`), the path mono 12/16 `mist` truncated, then "+N" `diff-added` and "−N" `diff-removed` 12/16
  tabular, and a quiet sm **Revert this file** at the right ("Reverted" 12/16 `fog` once done, a failure a 12/16
  `destructive` line under the row). Collapsed by default; open, under a 1px `border` rule, the unified diff mono
  12/18 on the Code view's `--color-code-*` colours: per hunk its "@@ -a,b +c,d @@" header in `ash`, then each line
  with its old and new numbers (44px gutters, `ash`, tabular), a 16px sign column ("+" `diff-added`, "−"
  `diff-removed`) and the code, an added line on `diff-added-wash`, a removed one on `diff-removed-wash`; scrolling
  sideways inside the row. A file that isn't text (or over 512 KB) says "Not shown: it isn't text, or it's too large."
  12/16 `fog`. Loading: three 40px skeleton rows; a failure one `destructive` sentence and Try again; nothing to review
  says why in 13/18 `fog`. The footer: the summary ("3 files changed · +24 −6") as its note, a quiet md **Close**, and,
  while the version is the project's latest, a secondary md **Undo this turn** (from History: **Undo this version**),
  which asks in place: Cancel and a danger md "Yes, undo this turn" ("Undoing…" with the Spinner), then "Undone. It's
  a version of its own in History, so it can be undone too." as the note. On an older version the note says Undo is
  only for the latest change and to revert files one by one. While Claude edits, Undo and Revert are held (`blocked`,
  "Claude is still editing. Undo once it's done.").
- **Brief popover** (`SessionPopover`): 360 wide, strong glass (`bg-glass-strong`,
  `backdrop-blur-glass`, `shadow-glass`, `rounded-glass`, no border: near-opaque, so a white site behind it doesn't
  wash it out to grey), 16px in; the colour popover over it
  `bg-glass-strong`, and its rows, presets and wells radius 12 on `pill` fills. It hangs from its top-bar pill like
  History and Publish: its left edge on the pill's, 6px under it, kept 8px inside the window (the starting card's Write
  the brief opens it there too), its height capped to the window with the content scrolling inside; it opens and closes
  as a menu does (Motion), from its top-left. Switching between them swaps the content in place
  (`animate-view-in`); none of it moves with reduced motion. A menu or colour popover it opens is a `data-ui-layer` on
  the body, which doesn't count as a press outside. Opening puts focus inside (the chosen preset, else the first
  control; the Brief's field), and Tab goes round its controls, as in every popover. It closes as every popup does
  (`useDismiss`: Escape, a press outside it, the preview's too; the starting card's buttons that open it toggle it),
  and focus goes back to the pill;
  closing (or switching away from) the Brief saves it at once.
- **Preview toolbar** (drawn as "Project view, the prototype's look" says; `PreviewColumn`, over the stage): 48px on the panel's fill, level with the Claude panel's header (its sizes: "Project view, the prototype's look",
  "Canvas bar"): three
  groups (Show layers and the issues; the device, the address and the open pair, centred (no zoom readout: the owner's
  call, 24 Nov 2026); ⋯, which holds Code). Pausing animations is in ⋯ (off for the project, remembered; the full preview still
  plays). The tooltips of Reload and Open in browser name their keys, the app menu's ⌘R and ⌘⇧O (the owner's call, 30
  Nov 2026), as the full preview bar's do; the device's says its width and the next one. **It fits by measuring, never a
  fixed width** (`useToolbarFit`, Stage.tsx: after each render, when a group would run under another, one step more;
  back a step once the toolbar is as wide as that step needed): 1 the address 140 wide; 2 the
  groups packed left to right (the middle no longer centred, the address taking what's left). Nothing ever overlaps or
  clips. Then, while the page reports
  any, the **issues pill**: 28 tall, `rounded-full`, a 1px `attention/30` edge on `attention/8` (`attention/15` on
  hover and while open), 10px sides, a 6px `attention` dot 6px before 12/16 `attention` ("1 issue", "3 issues", or
  "Page error" when the page didn't load), fading in (`animate-menu-in`). It opens a 300-wide dialog 6px under it
  (`bg-popover border-smoke rounded-menu shadow-float`, 12 in): "The page has 1 issue" / "The page didn't load" 13/18
  medium `paper`, the error the page logged 12/16 `fog` (its first line, at most 300 characters; else a plain line),
  and 12 down the white md **Ask Claude to fix**, which puts the error and a check_preview instruction in the Claude
  panel's composer (not sent). Escape or a press outside closes it. Next's own dev overlay never shows in the frame.
  While a change is being made (Claude's chat send or a match, the reload after them, a direct edit saving) the pill
  doesn't show: an error then is the change half-done, and the run's own check says what's left (`issuesView`).
  The preview's tools are the chat box's **mode picker** (`chat/ModeTool.tsx`; the owner's call, 1 Dec 2026), shown
  while the preview is in front (the Code view over it too; a pick brings it back), not for a viewer; inert until Live. Over the Canvas the box has it too: **Ask** (an area of the board, as C and the Canvas's
  header Ask do) and, on a site, **Select** and **Edit** inside the one design selected (the owner's call, 1 Dec 2026):
  the preview's pick outlines and prompt line by the element, which follows the board as it moves or zooms; no Motion.
  With no one design selected, a `home-3` pill at the board's foot says "Click a design, then an element in it". An
  imported codebase's canvas offers Ask alone. Its menu (196 wide) has three rows of one line, each its 16px glyph, its name and its key cap:
  **Select** (`mouse-pointer-2`, V), **Ask** (`message-square-dashed`, C), **Edit** (`pen-line`, T; Figma's Move, Comment and Text keys);
  what each does ("Pick elements, ask Claude", "Drag over an area", "Change text and style by hand") is for screen readers
  only (`MenuItem`'s `description`). No check and no Turn off row: the one on sits on the lit fill (`active`). A row
  turns its tool on, the lit row or the picker's × turns it off. Escape closes the menu first, then (with it shut) ends
  the tool. A press on the picker or its menu while Ask is on is no click away from the area. V and T (in the
  app or the page, not in a field; Figma's keys, the owner's call, 27 Nov 2026) toggle Select and Edit; C opens an area with or without either (⌘K is the command menu). Nothing in the toolbar truncates or clips at any
  window from 1100 wide, Files sidebar open or shut. The frame also reloads by itself, with no sign, when a check finds the page renders but the frame is
  stuck on Next's error page.
- **Prompt line** (PromptInput's `line`, chat/ToolLine.tsx; the owner's arena pick, 27 Nov 2026): the one bar of the
  preview's three tools, Select, Ask and Edit; it supersedes what "Select tool" and "Area prompt" below say of their bars'
  own rows, chips and esc chip. **min(560, stage − 16)** wide, **stacked** (PromptInput's `stacked`; the owner's call,
  28 Nov 2026, the same in Select, Ask and Edit): the words across the whole bar, 8 in from the 5px padding (the +
  glyph's edge), 6 over and under, then a row of the tools under them, so 84 for a line of words (1 ring + 5 + 6 + 28 +
  6 + 32 + 5 + 1), growing 20 a line to 6, `rounded-[22px]`, `composer-box`, a 1px `composer-ring` (`composer-focus`
  while focused), `shadow-composer-solid`. The row, in order: **+** at its left (a 32px quiet
  `ComposerTool` opening a 228 Menu: Attach files, Add from OriginKit ⌘I; the paperclip and grid+ leave the row), then
  at its right the model picker (the Claude panel's quiet one, the same stored setting, Select's too now; the area bar's Add
  to chat glyph before it), then `SendOrDictate` at 32 (the white disc is the mic while nothing's typed; Send, or Queue
  while Claude works, with words). No esc chip: Escape still lets go of the pick or area, then ends the tool. **What was
  pointed at is the text's first tags** (`MentionTag`), and **@ opens the Claude panel's mention menu** (the same
  kinds and search; 28 Nov 2026), over the bar, or under it when there's more room there ("Placement"), its rows scrolling when it's short of room: its tags
  stay in the words (`useToolLine`), and the ask says them as the panel's send does (`sentText`), a catalog entry going
  as a reference and a canvas item as an attached frame too: one pick "Heading · Hero 05"
  (the kind in `paper`, " · Hero 05" in `fog`, every tag's name split so), its 12px glyph by what it is (text, pressed,
  block, drawing) or a picture's own thumbnail; two to four picks one tag each, "Heading", "Link", their glyph a 12px
  `iris-violet` badge with the number their outline wears on the page; five or more one "5 elements"; an area "Area ·
  Hero 05" with its screenshot as the thumbnail (the Spinner while it's taken, the struck picture in `ash` when none
  could be). Taking a tag off (its ×, Backspace or Delete next to it) lets that pick go (the bridge's `unpick`, the rest
  renumbered) or the area; the last pick's tag keeps the words for the next pick. While nothing's typed the field draws
  **"What should change?"** after the tags in `fog` (`ComposerField`'s `hint`), all three tools alike. Attached images
  stay tiles and documents chips, over the text, as in the Claude panel. **Over the line**, the tab the Claude panel's
  box has (its feet drawn for radius 16): "Sends when Claude finishes" while a run goes, Edit's
  notes ("Ask bar notes"), then errors. **Under it, Edit's shelf** (one element picked in Edit): the same tab mirrored
  (`PromptShelf`), 14 in from the line, tucked 16 under its bottom with the feet flipped into its corners, 44 showing,
  one row of 32-tall controls that never wraps: Edit text, A− A+ (26 wide), Weight (a fixed 88, so the row doesn't move
  as it changes), align ×3 (26), up to six 14px swatches on 20px slots (the current one a 1.5px `paper` ring 2 out, on
  24), then at the right end Motion and Design with their words (they open panels); rules 1 × 16 `overlay-edge`, 3
  either side. An image: Replace image, then Motion and Design; a drawing: Motion and Design. Short of room it folds,
  measured, one step at a time: the colours into the current one and a chevron (a Menu of them), then Motion's and
  Design's words (their names to tooltips); the model picker keeps only its mark under a 422 line.
- **Select tool** and **Edit tool** (`SelectLayer` in `EditToolbar.tsx`, over the stage while either is on, clipped to
  it; the template's bridge): point, then say. Both pick as Agentation does: any element inside a section, the innermost
  under the pointer (a drawing's parts are its `<svg>`), never the section's wrapper. In the frame (the bridge's own
  drawing, over the founder's colours) the hovered element is washed (the owner's reference, 1 Dec 2026): indigo at
  36% falling to 10% across it (100deg), in a 2px dotted indigo edge (dashed ones are the Ask tool's); each picked one is
  a 2px solid line, no wash, which would tint what's being edited. Both lines are drawn just outside the element and follow
  its corners (3 on a square one), held in view at the page's edges. No tag with the element's name: only "Double-click to
  edit" in Edit, white on indigo 11/14, radius 4, outside at its right end (over it, or under it with no room there); in
  Edit, in a blocked section the wash, edge and tag are `#71717a` grey and the tag says why. A click picks one; **Shift-click** adds one or takes
  it off again; a plain click starts over, a click on nothing lets them all go. **A drag picks everything its box touches**
  (the owner's call, 1 Dec 2026, in place of opening Ask there): the box a 1px indigo line round indigo at 8%, no dimming,
  each thing it would take (words, pictures, links, buttons, fields; never what only holds them; 30 at most) dotted and
  washed as a hovered one while the box is out; Shift adds to the picks. With several, each picked line has
  its number, in the order picked, in an 18px round badge on its corner. In Edit a double-click (or Enter on the one picked element) types over its text in
  place. A pick opens the **Select bar** by the last one picked,
  anchored as an area's bar is (8px under it and lined up with its left edge; above it when there's no room under, else
  inside its bottom; always 8px inside the stage): the area bar's solid `ComposerShell` (`rounded-[32px]
  bg-composer-solid`, its edge `composer-focus` while focused), 500 wide at most (the stage less 16), growing in
  (`animate-menu-in`). Its first line: a 28px chip (`COMPOSER_CHIP`, 10 in) saying what was picked, 13/20 `mist`
  ("Heading · Hero 05", or "3 elements"), then what's attached as the composer's chips (see **Ask bar attachments** under
  Area prompt), then the field "Ask Claude about this heading…" ("…these 3 elements…", 14/20, growing to 4 lines);
  Enter sends a turn about them (`askAboutPrompt`'s "In Hero 05, the heading “X”: ", or "About these 3 elements: 1. … in
  Hero 05; 2. …", and the words, their section selected when they share one; queued behind a running send, Send then
  **Queue**) and closes the bar. In Select, and in Edit with several picked, that is the whole bar: the attach tools
  and Send on the row under it, nothing else. In Select and Edit alike each pick puts the keyboard in its field, so
  typing goes there without a press (in Edit a text's pick waits 120ms, and a double-click that types over it keeps the
  keyboard in the page; Enter on the empty field types over it too). **On send**, as an area's (`AreaFlight`, below,
  with no dim), a picture of what's picked flies into the new message and stays there as its thumbnail ("What you
  picked", after anything attached), shown only here: Claude gets the words. While Shift is held with the
  pointer on the bar, it lets the pointer through (looking just the same: Shift also types capitals in its field, and
  a fade there read as broken), so a Shift-click reaches the element under it,
  whether the keyboard is in the app or the page; letting Shift go brings it back. 10px under it one row (wrapping when narrow): first the
  composer's **Attach files** (the paperclip) and **Add from OriginKit**, a rule, then the quick actions, the primitives at `sm` (`IconButton`s `fog`, hover `bg-hover paper`, on through `aria-pressed`, names as
  Tooltips; quiet `Button`s; off while a direct edit saves or the section is blocked), groups split by a 1px × 16px
  `border` rule: **Edit text** (pen glyph; text that is all its own), Smaller / Larger text (an "A" at 11px and 15px),
  **Weight** (the current weight's name in that weight and a chevron, opening the one `Menu`, 148 wide, of Regular,
  Medium, Semibold and Bold), Align left / centre / right, the site's own text colours (14px swatches of the colours app/site.css declares, at most six, each named by its
  variable with its value in the tooltip; an older project with none shows its theme's text, muted and accent); for an image **Replace image** (picture glyph, the file
  picker) in place of the text controls, and a drawing (an `<svg>`) none of them, only Motion and Design. Send (36px, white) sits at the row's right. 6px under the bar, at its left, the note ("Ask bar notes"). With nothing picked the note shows alone, 8px from the stage's top,
  centred. A **drag** in the page (6px of movement) draws an area there (a 1px white edge with a black one outside and
  the rest dimmed, the bridge's own) and, on release, hands it to the Area prompt, as if drawn on its layer. Escape (in
  the app or the page) lets the picks go first, then ends the tool; an area ending goes back to the tool it came from.
- **Copy popup** (`CopyLayer.tsx`, over the stage while the preview is Live and neither Select nor an area is on;
  the template's bridge): words selected in a section of the page (a drag or a double-click, outside fields and text
  being typed over; a drag that ends inside a word grows to the whole word, and the highlight shows it) get a small popup by them that never covers them (`besidePosition`, area.ts: 8px under the
  selection, lined up with its left edge; else above; else to its right or its left, lined up with its top; when no
  side fits it whole, the roomier of under and above with the rows scrolling; always 8px inside the stage; the side it
  opened on is kept while its rows land, capped rather than moved), following them as the page scrolls. It asks
  nothing and takes no focus as it opens: only the tones and the field, so a selection made to copy or read isn't
  interrupted. It's the **Selection bar** (below): **Ask Claude**, then
  the tones as tools, their names tooltips: **Better** (sparkle), **Shorter** (fold), **Longer** (unfold), **Punchier** (zap),
  **Friendlier** (smile), a rule, **Explain** (a bubble with a question mark). The one asked is pressed (a tone pressed again asks for more
  like these, Explain pressed again puts its answer away). Asking, its field says "Describe a change…" (up to 3 lines, Enter sends and
  Shift + Enter a new line); a send empties it. With rewrites or an answer over it it's 432 wide (the stage less 16).
  Asked, the answer sits
  over the tones under a hairline (`overlay-edge`): rewrites come in one at a time, five 36px-min rows, each a 13-radius
  row with an 11px `ash` number, the rewrite 13/18 `paper` and, on the active one (`overlay-hover`, the pointer or ↑
  ↓), a `↵` **Kbd** cap; a row not written yet is a `skeleton` bar at its height; a row fades in as it lands. Explain's
  answer is three `skeleton` lines until its first words, then 13/20 `paper` as it streams. Why the section can't be
  edited now (a Claude run on it) is a 12/16 `attention` line over them, the rows at 40%; a failure is its sentence in
  `fog` with Try again. Keys: ↑ ↓ choose, Enter or 1–5 try one, ⌘↵ applies it, a letter turns the bar into the prompt and goes into it, Escape
  (in the app or the page) closes. A pick (or a click) writes the rewrite over the words in the page only and the popup
  stays, following the new words, so another can be tried in its place; the one on the page keeps the row's fill, a 14px
  tick where its `↵` was. Between the rows and the bar a 32px line holds "Click one to try it on the page" (12/16 `ash`),
  then "Showing on the page" and **Apply / Discard**; it stays when another tone or Explain is asked. Discard, Escape, a
  press outside or a new selection put the words back. Apply writes the rewrite into the code (no Saving note);
  when the code can't take it there (text put together by code, in several places, the section busy, a change that
  broke the page) the words go back as the code has them and a quiet run on the chat's model makes the change, never
  a chat turn: the stage-top note says "Changing the text…" until it lands, then "Saved" (1.5s), or why it couldn't
  for 6s. ⌘Z (in the app outside a field, or in the page) puts the last pick back, then the one before it: the page
  follows by Fast Refresh and the note says "Undone" (1.5s), or why it couldn't for 6s (the text changed since, the
  change is too old, the section busy). Pressed while a pick is still being written, it waits for it.
- **Motion panel** (`MotionPanel.tsx`, pure parts in `motion.ts`; opened by the Select bar's **Motion**, a quiet `sm`
  Button with the clock glyph after a rule at the end of its quick actions, on through `aria-pressed` while the panel is
  open): docked 8px inside the stage's top right, not by the element, so it stays put while the page replays under it
  and the Select bar keeps its place. One solid overlay (`bg-overlay shadow-overlay`, radius 16), 320 wide (the stage
  less 16 at most), as tall as its list up to the stage less 16, then scrolling; it grows in (`animate-menu-in`). A
  44px header ruled by an inset `overlay-edge` line: "Motion" 13/20 medium `paper` alone (no section name), a Spinner
  while the code is read again after an edit, then **Replay** (an IconButton with the reload glyph, Tooltip "Replay";
  it plays the section's entrance again) right beside the close IconButton, the same size and style. There is no slow
  motion toggle (the owner removed 0.25×). Each place that animates is a ruled block, 14px sides, 12px over and 14px
  under, with no hover colour: its title 13/18 medium `paper` (truncating), what it animates in words, never a
  selector (`motionTitle`: "Desktop nav links and scroll cue", "Button transition", "Reveal on scroll"), its Tooltip
  the code's own name and file; then the quieter 12/16 `ash` trigger line, "This element · On scroll into view". A
  script's reveal, which the panel can't edit, has a `sm` **Read only** Badge at the title's right and a 12/16 `fog`
  line saying to ask Claude, and no fields. Then a two-column grid (8px across,
  10px down) of fields, each a 12/16 `fog` label over a 32px field on the app's field surface (`bg-field`, radius 8, a
  `field-border` inset edge, `smoke` on hover, focused with the global focus outline; 13/18 `paper` tabular numbers, its
  unit 12/16 `ash` 11px in from the right, the placeholder "Default" in `ash` when the code sets none; applied as typed,
  400ms after the last keystroke, and at once on Enter or leaving it; ↑ / ↓ step it, Shift ten steps; Escape puts it
  back): Duration and Delay (ms), the **Easing** picker across both columns (the same field holding the curve drawn at
  16px in `fog`, its name and a chevron; a known curve is named within 0.02, `presetName`: Tailwind's ease-out is "Ease
  out", cubic-bezier(0.22, 1, 0.36, 1) "Out quint", "Custom" only when none matches, the CSS in its Tooltip; opening the
  one Menu, 220 wide and aligned to its right, of the presets each with its curve and a check on the current one, a
  separator, then **Custom curve**), and Distance (px) and Starts at scale where the place has them. A value the code
  sets in a way the panel can't change is 13/18 `mist` text where its field would be ("4px up", "Spring"), never a
  greyed field. Custom curve opens the editor
  under the picker: a `bg-pill` box (radius 12, a `pill-edge` inset edge, 8px in) holding the curve in a 176px square
  (the 0..1 box an `overlay-edge` line, the diagonal dashed `ash`, the handles' arms `fog`, the curve 2px `bone`, the
  two handles 12px `paper` dots, dragged or moved with the arrows, Shift for 0.1), its value 12/16 `fog` centred under
  it, and Cancel (quiet) and Apply (`sm` secondary). Every field while the section is blocked is at 40% (a direct edit saving leaves them typeable: changes wait and go one edit at a time). "On the page, this element" (12/16
  `ash`) lists the pick's computed transition and animation, read only. The foot: the reduced-motion line 12/16 `fog`
  ("Honours reduced motion in its own code.", "… through the site's css.", "Doesn't honour reduced motion yet.") and,
  when it doesn't, **Add reduced-motion** (`sm` secondary), a turn to Claude. Edits report through the Select bar's
  note like the other quick actions.
- **Inspector**: removed (the owner's call). The Select bar has no Design button; its quick actions and the Motion
  panel are what remains.
- **Section actions** (`useSectionActions` in `useSectionActions.tsx`, pure parts in `sectionActions.ts`; reached from
  the Outline's ⋯ menu and right-click, see Outline panel; the preview has no hover controls on sections): **Move up**,
  **Move down** (off on the first / last section), **Duplicate** (a copy right after it, `sections.duplicate`),
  **Regenerate with Claude** (a turn "Rewrite Hero 05 from scratch…" about it, queued behind a running send), **Swap for
  another section** (the catalog over the stage filtered to its category, titled "Swap Hero 05"; the pick takes its
  place) and **Delete** (a dim, centred alertdialog: a trash tile on `danger-wash`, "Delete Hero 05?", "It comes off the
  page. Its file stays in the project, so it can go back on from the catalog.", a quiet Cancel, focused, and the `danger`
  Delete). A section a Claude run is on still moves and copies; Regenerate, Swap and Delete wait for it. A refusal shows
  as the preview's edit note.
- **Area prompt** (`AreaLayer` in `AreaLayer.tsx`, over the stage while an area is open, clipped to it: C or the
  Ask tool): a transparent layer with a crosshair cursor over the whole stage. A drag draws the area, held to the frame: a double edge,
  1px `white/90` inside and 1px `black/40` outside, so it reads on any founder palette, everything outside dimmed with
  `scrim` (one box-shadow), and 12px right / 14px under the cursor its size in the page's px, 11/14 `mist` tabular in a 22px glass pill (`bg-glass shadow-glass backdrop-blur-glass`), 8px sides
  ("412 × 180"). A click or a drag under 8px draws nothing and leaves a drawn area as it was. On release the layer draws
  nothing for a moment (the screenshot is taken then), then the box comes back with the **prompt bar**: 360 wide (at most
  the stage less 16): one pill shell, `rounded-[24px] bg-popover border-smoke shadow-float` (its lit top edge), 11px in
  at the top and sides and 9 at the foot inside the 1px edge (12 / 10 to it), no box inside it; focused, the edge steps up
  to `field-border`. 8px under the box and lined up with its left edge; above it (8px) when there's no room under, else
  inside its bottom; always 8px inside the stage. It scales in from the corner by the area (0.96 → 1 with the fade,
  160ms ease-out). The first line wraps: a 28px `rounded-full bg-obsidian` chip (4px in on the left, 10 on the right, 6
  apart) holding the capture's thumbnail, 28×20 `rounded-[6px]` with a 1px `white/10` inset outline, a button opening it
  full size (its tooltip the size in the page's px), and the sections under the area 13/20 `mist` ("Area" when none);
  while the page draws the shot the thumbnail is a `bg-onyx` slot with the Spinner, and when none could be taken a
  struck-through picture glyph in `ash` with a tooltip saying so. Then, 8px after it on the same line, the field
  itself, its wrapped lines going back under the chip (the composer's inline flow): 14/20 `foreground`, 4px over and under so it lines up with the chip, placeholder "What should change here?"
  `fog`, focused with the caret at the end, growing to 4 lines and then scrolling. 10px under it a 36px row: the
  composer's **Attach files** (the paperclip) and **Add from OriginKit**, the Claude panel's model and effort pickers (the same stored setting, so a change shows in both), and at the right Send, a 36px
  round `bg-primary` arrow (40% with no words; 0.96 on press; the Spinner while it waits for the page's shot, then it
  goes). While Claude works on a message Send is **Queue** (a lines-and-arrow glyph) with a 24px `bg-obsidian` pill
  "Sends when Claude finishes" 12/16 `fog` before it: the message waits at the Claude panel's conversation's end as a
  queued message (see Claude panel) and goes when the run ends. 8px before Send (and before
  the queue pill) an "esc" key chip: 11/14 `fog`, 2×6 inside a 1px `border` edge, `rounded-[4px]`, 20 tall, centred on
  the row; it hides rather than squeeze the pickers (under 300px of row, 440 with the queue pill). Escape drops the drag,
  then the area and what was typed, then ends the mode; a plain click (under 4px of movement) outside the box ends it
  too, on the stage or anywhere in the app (the toolbar's buttons still do what they do), keeping what was typed for the
  next bar; a click inside the box does nothing. Enter sends, Shift + Enter is a new line. **On Send** (`AreaFlight`)
  the screenshot lifts off the stage (`shadow-float`) and flies into the new message's thumbnail: 520ms, across with
  `ease-out-soft`'s curve and down with an ease-in on a nested box, so the path bends; it shrinks to the thumbnail's
  box as it crosses, its corners 2 → 6px; the thumbnail shows as it lands. The shell collapses toward the area (to 0.9,
  fading) and the dim fades out, both in 200ms. A queued message has no thumbnail to land on yet: only the shell and the
  dim go. Reduced motion: the fades alone.
  **Ask bar attachments** (`chat/AskAttach.tsx`, the Select bar's and the prompt bar's alike): the Claude panel
  composer's own pieces, unchanged: the line's + (`PlusMenu`: images and documents, the same limits and refusal words,
  the refusals over the bar in the status tray's place, as every prompt input shows them), Add from OriginKit (`useOriginKitPicker` in
  `chat/originkit.tsx`, the OriginKit picker over the window; ⌘I in the bar's field opens it for the bar), a paste into
  the bar and a drop on it (`FileDropLayer` over the shell, `rounded-[24px]`). What's attached shows as the composer's
  chips (`ReferenceChips`, `AttachmentChips`: 28px, thumbnail, name, ×) after the bar's own chip, so the bar grows
  downward from where it sits (re-measured as it grows, still 8px inside the stage). An area's screenshot is one of the
  six images: it goes first, and with six attached besides Send is held with a `destructive` line saying to remove one.
  ProjectView keeps the attachments, so a bar dismissed (a click away, a new pick) and opened again still has them, as it
  keeps an area's words; a send takes them (queued ones too) and the bubble shows them as a composer send's does, and
  Escape over a drawn area drops them with the words.
  **Picking an area for the library's search** (the OriginKit picker's "Select an area", while the preview is Live;
  `pickArea` in ProjectView, handed to every picker in the project through `PickAreaContext`): the picker hides itself,
  the preview goes full (the full preview as ⌘\ opens it, its floating bar and Exit included) with this layer over it
  in a pick-only variant: the same crosshair, drag, box, dim and size pill, and the hint pill "Drag over the part you
  want components for · Esc to cancel". On release the area is captured as an area's is (the window's capture, else
  the page's), then the full preview closes and the shot goes to the picker as its search picture; no prompt bar shows
  and nothing is sent. Escape, Exit, a plain click or no shot give the picker nothing and it comes back as it was. A
  Select bar or Ask bar open when the picker was opened waits under it, hidden, and is there again after.
- **Preview stage**: the whole stage column under the toolbar, no inset. The iframe is 768 / 375 wide (Tablet, Mobile) or, for
  Desktop, 1280 or the column when that's wider (the owner's call, 1 Dec 2026: the desktop layout whatever the column, and
  a section as tall as the screen taken for one 800 tall while it's scaled; its tooltip says the width, "Desktop · 1280"), and full
  height, centred; a device as wide as the column or wider fills it edge to edge (no radius, no ring or shadow, the
  column measured to the sub-pixel so the scaled frame meets both edges), a narrower one sits in a square wrapper with
  `shadow-card-soft`; when the
  stage is narrower than the device the frame keeps its width (so the site's breakpoints are the viewport's) and is
  drawn scaled down to fit (`transform: scale`, top left), never scrolling sideways. The frame fades in when it loads
  (opacity, 200ms `ease-glide`), over `void`, never over white. While an area is asked about (Ask), the **hint pill**
  sits centred 16px above the stage's foot, under the tool's own layer, taking no pointer events: 32 tall,
  `rounded-full bg-glass shadow-glass backdrop-blur-glass`, 14px sides, 13/16 `mist`, fading in over 160ms (`animate-fade-in`): "Drag over
  an area to ask Claude about it · Esc to finish" (Select and Edit have none: the tools' menu says what each does).
  **Full preview** (the toolbar's expand button, or ⌘\ / Ctrl+\, Figma's Show / Hide UI, in the app or the page, not in a field): the
  stage's box, the same frame in it, turns `fixed inset-0 z-50` over the whole window on `app-canvas` (only its CSS
  changes: the frame is never moved or reloaded, so leaving finds it scrolled where it was), fading in over 160ms (no
  scale, with or without reduced motion). The site is square and edge to edge at its device's width, Tablet and Mobile
  centred on the canvas. Select and Ask end as it opens and stay off; the hint pill, the tool layers and the designing
  card aren't drawn; the bridge still reports the page, so a link to another page turns the page in view. A floating bar
  sits top centre, 10 down, in the OriginKit look (30 Nov 2026): 44 tall, radius 12, `home-2` with the popup's shadow,
  4 in and 4 between, so its 36-tall, 8-cornered controls sit concentric in it. **Back** (a 16px chevron, 13.5/18 500
  `home-fg-1`, then the Esc `Kbd` cap; no tooltip, the cap says the key), a 20px `home-line-2` rule, a
  **device switch** (a track, radius 8, three 32×28 segments, a square sliding under the chosen one) on an overlay (track `home-1`, chosen `home-4`, both `shadow-edge-overlay`; Desktop's tooltip
  "Desktop · full width"), the page switcher (compact, 36 here), a rule, then reload and open in browser (36 square,
  16px glyphs, `home-fg-3`). Hovered fills are `home-4`. It hides 2s after the pointer leaves it (opacity, rising 8px;
  the opacity alone under reduced motion) and never while one of its menus is open; the pointer reaching the window's
  top 24px, or the keyboard coming into it, brings it back. Hidden, a **tab** hangs from the top centre ("Preview" and a
  14px chevron down, 12/16 500, 24 tall, 8 on its lower corners, the same surface, `home-4` hovered); hovering or pressing
  it brings the bar back. Escape (in the app, or in the page outside Select: the bridge posts `shortcut` "escape") or
  Back leaves.
  Next's own error page ("This page couldn't load", or the blank page of a compile error) never shows in the frame. A
  section that throws keeps its last look in the page (app/originkit-section.tsx; one whose module throws as it loads
  too), and a compile error keeps the page as it was. A frame that loads onto Next's error page anyway is covered in
  the frame's box (`FrameCoverView`, `bg-app-panel`, 16 in). While a change is under way:
  the frame as it last showed the page (taken just before the reload, desktop only), blurred 14px at 70% and scaled
  1.04, over `bg-app-panel` (that alone without a picture), and centred on it a 36-tall glass pill (`bg-glass
  shadow-glass backdrop-blur-glass rounded-full`, 14px sides, 13/16 `paper`, fading in): the Spinner 8px before
  "Claude is updating Hero 05…" / "Claude is updating the page…" / "Saving your change…" (`updatingLine`). Idle, the
  panel alone with the Spinner (`ash`) while the frame reloads once, 1.5s later; still broken after that, our error
  state, centred: the starting card's surface (400 wide, `rounded-[20px] bg-overlay shadow-overlay`, 24 in, growing in),
  a 6px `destructive` dot 8px before "This page has an error" (`text-heading paper`), 6 down the page's error, its first
  line at most three lines, 12/16 mono `mist` (else "Next.js couldn't draw the page, and didn't say why."), and 16 down
  the white **Ask Claude to fix** (the pill's `issuesPrompt` into the composer, not sent) and a secondary **Reload**,
  8 apart; the toolbar's pill still says "Page error". A cover goes (Presence) once the frame shows the page again.
- **Building moment** (`apps/web/src/building.ts`, `BuildSpine` / `DesigningStage` in Stage.tsx, the template's bridge):
  while Claude works (a chat send runs or a theme match runs or waits) the stage shows the build as it happens.
  - **Designing your page…**: while a chat send runs and the page in view has no sections, over the frame a
    `bg-app-panel/80` layer with a 6px backdrop blur, fading in 160ms (`animate-fade-in`), and centred in it (56 off
    the foot, like the starting card) a 380-wide glass card (`bg-glass shadow-glass backdrop-blur-glass rounded-glass`),
    20 in: the Spinner 10px before "Designing your page…" in `text-title`, 4 down one 13/18 `fog` line ("Claude is choosing a direction and
    writing the sections. Each one appears here as it's added."), 16 down a wireframe of a page on `bg-app-panel`
    (`shadow-card-soft`, radius 12, 12 in, 8 gaps) drawn in `skeleton` blocks: a nav (two 8px pills), a 72px hero, two 44px
    features side by side, a 24px call to action. The first section to arrive takes it away (120ms exit, `Presence`).
  - **The page as it's written** (`BuildFrame` in Stage.tsx, `apps/web/src/buildView.ts`): a first build's page, served
    from the build's own copy of the project, in a second frame that fills the stage over the project's own (`absolute
    inset-0`, above the frame and the card; `bg-app-panel` behind it, `bg-app-canvas` in the full preview), drawn at the
    same width, scale and screen height as the project's frame. It fades in over "Designing your page…" (opacity, 200ms
    `ease-glide`, none under reduced motion) once its page has a section and drew it, and the card is put away while it
    shows; each section is uncovered as it arrives, as in the project's frame. Read only: no tool works on it, the mode
    picker can't be used (its glyph dimmed, no hover), and only the app's own keys are taken from it. If its page stops
    compiling it fades out to the card again, never Next's error page. When the build ends it stays as it was until
    the project's own frame has loaded the page under it at the same scroll position, then fades out (`Presence`): the
    stage is never empty in between.
  - **Page plan** (the spine): 12px in from the stage's top left, 248 wide, glass (`bg-glass shadow-glass
    backdrop-blur-glass`, radius 16, no border), sliding in from the left (`animate-panel-in-left`, 200ms) and out with
    `Presence`; at most the stage less 80 tall, its list scrolling. A 40px header with no rule (14 in): the
    Spinner, "Building the page" 13/16 medium `paper`, and at the right "2 of 5 styled" 12/16 `fog` tabular. Then, 6 in,
    a 30-tall `rounded-[10px]` row per section of the page in view, in page order (`planRows`): a 16px glyph slot (a `success` check
    once styled; the Spinner while restyling, `paper` on the current row; a 6px dot for Added, `paper` and pulsing on the
    current row, else `mist`; a 6px `attention` dot; an 8px ring, `fog` waiting and `ash` to restyle), 8px, the name
    13/16 `mist` (`paper` on the current row, truncating), and the state 12/16 `fog` at the right ("Added", "Waiting",
    "Restyling", "Needs attention" in `attention`, "To restyle", "Styled"). A section reads Added for 4s after it
    arrives (`ARRIVAL_MS`), queued match or not, unless its match is already restyling it or needs attention. The current row (the first restyling, else the newest
    arrival) sits on `bg-pill`; rows fade in as they arrive (160ms); hover `bg-pill`; a press scrolls the frame to that
    section (`scroll-to-section`, smooth unless reduced motion). It shows only while there are rows and Claude works.
  - **Arrival** (in the frame, drawn by the bridge as its own overlay, never on the founder's elements): a section that
    arrives while the page is open is covered the moment it renders by a box in the page's own background colour (the
    body's, else the root's, else white), then uncovered top to bottom in 520ms (`clip-path` inset to 100%, ease-out-soft)
    with a soft grey edge riding down (a 1px `rgba(128,128,128,.45)` line over a 56px fade); while a chat send runs the
    page first scrolls it to the top of the view (smooth), unless the visitor scrolled in the last 4s. A restyle veil
    waits for the reveal to end, then fades in (200ms). Reduced motion: no cover and no wipe, the scroll instant, the
    veil there at once. Only sections that arrived under 4s ago are revealed, once each.
- **Starting card** (`StartingCard`, centred in the stage until Live, 56 off its foot): behind it a faint page
  (`PageSketch`: a nav, a 220px hero, three 120px cards and a 72px strip in `skeleton` blocks, radius 16, 920 wide at
  most, at 50% and fading out downward), so the stage never waits empty. The card: 400 wide, glass (`bg-glass
  shadow-glass backdrop-blur-glass rounded-glass`, no border), 24 in, growing in (`animate-menu-in`). At its top the
  mark: the flame (`FlameMark`, 26px) on a soft ember glow (`home-flame-base` at 30%, blurred 12px) in a 40px slot,
  breathing (scale .96 → 1.04 and its light, 1.8s each way, eased; still under reduced motion). 12 down "Starting the
  preview" in `text-heading` `paper`. 16 down the **stepper**: three 36px rows (Install dependencies, Start dev
  server, Live), each led by a 20px node on `bg-sheet`: done a soft `success/15` disc on a 1px `success` ring with its
  drawn 11px check; running a turning 1.5px ring (`white/10` with a `paper` arc, `animate-spin`, still under reduced
  motion) round a 6px `paper` dot; waiting a `pill-edge` ring round a 5px `ash` dot. A 1.5px line joins the nodes'
  centres (`white/8`), its filled stretch (`success/60`) reaching the step under way and growing over 400ms
  (ease-out-soft) as each completes. The label 14/20 (`paper` running, `mist` done, `ash` waiting) and the step's time
  at the right, 12/16 tabular (`fog` running, live; `ash` once done: how long it took). 18 down one quiet 13/18 `ash`
  line ("While this starts, write the brief. Claude writes every section's copy from it."), 14
  down **Write the brief** white (the view's one primary) while the brief is empty, else a secondary "Edit the brief";
  it opens its popover. **Failed** is the same card: the
  flame still and `ash` (no glow), "The preview couldn't start" in `text-heading` after a 6px `destructive` dot, 6
  down one plain 13/18 `fog` sentence by the reason (`previewFailureLine`: "Installing the site's packages failed.
  That's usually a network hiccup, so try again." …), 16 down the white md Retry, then the shared **Details** ("Show
  details"): the server's reason and the log's last lines, mono, with Copy. Never the raw reason as the headline.
- **Waking picture** (Stage's `RestingPicture`): a preview that slept (its tab, or the window, long unwatched) shows its
  last picture in the starting card's place until it's Live again: the page's first screen filling the stage from its top
  (`object-cover object-top`) at 70% opacity, and the 32px glass pill of the preview's notes, 16 off its foot, with a still
  6px `muted-foreground` dot and "Waking the preview…". No picture yet: the starting card.
- **Status bar** (drawn as "Project view, the prototype's look" says; `StatusBar`; the project's items in `ProjectStatus`): the window's status line, VS Code's, across the
  window's foot right under the panel (no gap: the owner's call, 26 Nov 2026, so its words sit 8 from the panel and 8
  from the window's foot alike): 32px on `bg-app-canvas`, its items centred, no edge on top (the
  owner's call, 26 Nov 2026: the panel's 8px gap already sets it apart), its left items starting under the panel (the
  first item's fill on the panel's left edge, after the activity bar in a project: AppFrame's `--frame-panel-left`), 4px
  at the right, 12/16 Inter, tracking 0. A left group (what's going on)
  and a right group (connections and the project's places), always in the same order. **Every item is a button**: its
  words in a 20-tall `rounded-[6px]` box centred in the bar (7px sides, 6px gaps), `bg-pill` on hover, `bg-pill-hover`
  while its popover is open, the global focus outline; its detail is its `Tooltip` (above it), never the bar's words.
  Marks: a 6px dot (`success` connected or live, `attention` needs a look, `destructive` failed, `ash` off), the
  Spinner, a 12px `success` check, or Problems' 13px ⊗ and ⚠ glyphs (`destructive` / `attention`, `ash` at zero). Lead
  words `mist`, the rest `fog`, quiet ones `ash`; clocks and counts `fog` in tabular figures, never the mono face.
  **The project's, left**: the preview (Spinner + "Installing dependencies" / "Starting dev server" and the time, a
  `success` dot + "Preview live" with the host as its tooltip, a `destructive` dot + "Preview failed"; a press reloads
  the frame in place, or retries a failed start); **Restart preview** beside it (a 13px lucide `refresh-ccw` alone, `fog`,
  its tooltip its name; pressed, a new dev server and the frame back where it was; always there so nothing after it moves,
  and held while the preview isn't live or Claude works: the glyph `ash`, no hover, the tooltip why, "Claude is working:
  restart once it's done"); **Problems** (⊗ 0 ⚠ 0: the page's issues as the toolbar's pill
  counts them, a page that didn't load one at least, and the sections whose restyle needs attention; quiet at zero,
  "No problems" its tooltip; a press opens the pill's dialog with Ask Claude to fix, or with warnings only goes to the
  Claude panel); Claude only while a send or a match runs (Spinner + "Claude editing Hero 05 0:12 Sonnet 5.5",
  "Claude restyling 2 sections 3:47"; idle, no item; a press shows the Claude panel and focuses its composer); the
  sync, when the project is in the account (Spinner + "Syncing", a check + "Synced", an `attention` dot + "Not synced
  will retry" with why as its tooltip, "Open on <Mac>"). **Right**: the connections, each its dot and name only, the
  state as its tooltip ("OriginKit signed in", "Claude Code not installed") and accessible name: OriginKit, Claude Code
  (its plan after it in `ash`, "Max"), Figma, ChatGPT, each opening its account popover; GitHub (grey signed out; green
  connected, in step or with no repository yet; `attention` with changes not pushed), opening the GitHub popover on its face as it
  is (signed out, its Connect button; the item never starts the sign-in itself); Plugins (`mist`,
  no dot), opening the Plugins and skills dialog; while published, a dot + "Published" and the host in `ash` (the dot
  `attention` once the project changed since), opening the Publish popover; the version, with a known update before it
  (an `attention` dot + "Update 0.2.1"; the Spinner + "Updating" while it downloads or prepares; "Restart to update"
  once staged), opening the update popover. **Narrow windows** drop names before icons, the right side first (the bar
  measures itself): under 1360px the right side's items show only their dots and numbers, under 960 the left side's
  too (1360 and 960 themselves keep the names); Problems and Plugins keep theirs, the tooltips keep the words and a
  narrowed item's accessible name, and nothing scrolls sideways. While a sign-in,
  sign-out or install runs its item says so with the Spinner. Texts swap; widths never animate. **Home's** is
  28px in Home's own look, the connections and a known update at the right (see Builder home).
- **Segmented control** (`ui/Segmented.tsx`): a `void` track 2px in, its segments 2px apart, the chosen one on the
  `active` fill in `paper` (medium), the others `fog` (`mist` on hover); arrows move and choose. `inset` is the top bar
  popovers': a `rounded-field` track 32 tall, 3 in, its segments 26 and concentric (9), the chosen one on `home-5`. `md` 32 tall (segments
  28, 12 sides, 13/18, radius 8 in a track of radius 10) for a dialog's tabs (`tabs`: a tablist, `stretch`: sharing
  the width) and choices; `sm` 24 (segments 20, 8 sides, 12/16, radius 6 in 8) for a row's setting.
- **Plugins and skills page** (`LibraryPage.tsx`, pure parts in `libraryPage.ts`; the builder UI prototype's, 30 Nov 2026,
  the owner's call: Home's sidebar opens this, the status bar the dialog below): over Home under the tab strip (z 5; Home
  inert and `invisible`), on `home-0` in `font-home`, `data-look="project"`, fading in 150ms. **Nav** 260 wide (as Home's sidebar), 12 in (16
  under), 2 apart (44 down with no tab open, clear of the strip): **Back to app** (34 tall, 14/18, a 16px arrow), then
  under 11/11 500 uppercase labels (0.66px, `home-fg-3`) **Plugins** and **Skills** (34, 14/18, `home-3`, 500 `home-fg-1` for the one
  shown, the other `home-fg-3`; its count 12/15 `home-fg-4`) and the tab's **filters** (30, 36 in, 13/17, `home-2` for the one on): All, Connected,
  Design, Content, Code, Project (`categoryOf`), or All, Yours, Built in. At the foot, over a `home-line-1` rule, what it can
  add, 30 tall: **Add plugin** (`home-5`, `shadow-edge-strong`; 11 in by its glyph, 13 by its words); on Skills Write a skill, and quiet Install from link and
  Upload a SKILL.md. **Panel** `home-1`, radius 12, 8 from the right and foot (and the top with no tab open, its first 36
  the drag strip), one scroller: a 608 column 72 down, the title 24/30 500 and its line 14/21 `home-fg-3`, the search 300 ×
  38 at the right (`home-0`, a `home-line-1` edge, `home-line-3` focused, as it is on opening), 20 over the list: one
  `home-inset` card, radius 12, a `home-line-1` edge, 8 in, its sections' labels with their counts. **Rows** 62.4: 12 in, a
  32px tile (radius 8, `home-3`, `home-line-2`), the name 14/18.9 500 over its line 12.5/17.5 `home-fg-3`, `home-2` hovered.
  *Connected* (every server added): its state (a 6px dot and 12/16.8; `stateWords`), Sign in / Reconnect when it needs one,
  and the page's 30 × 18 switch; a press opens it on `home-1` (a chevron shows on hover) to its tools, tokens and place
  (`weightLine`) over the dialog's own open row (`ServerDetails`, `RowActions`). *Available*: **Connect** (28 tall, radius
  6, a `home-line-2` edge, 12.5/16 500), its sign-in or its value asked in the row. Skills have no switch (none can be turned
  off): yours have Edit and Remove, the built-in ones their readiness. A form (a server's, a skill's, Install a skill) takes
  the list's place under its own head: back, 24/31.2 and a 13/19.5 line over a rule. Escape leaves a form, then clears the
  search, then closes the page; so do Back to app, Home's icon (on, in its usual `home-fg-4`, while the page is over Home) and going Home.
- **Plugins and skills dialog** (`LibraryDialog.tsx`, rendered by App inside the accounts, which hold its tab;
  opened by the project status bar's Plugins item, the command menu and, under 1100px, Home's sheet-header tools and status
  bar, each on its own tab): the shared `Dialog` `bare` (radius 16, no title on screen, no description, no ✕; Escape and the scrim close
  it), 680 wide, centred in the window, one height for both tabs (`min(680px, 100vh − 80px)`), 20 in at the top and sides. The tab's panel fills the rest and is its one scroller (the lists inside never cap their own height), down to the dialog's bottom edge, with 20 at its foot inside it. Scrolled off its top, the rows slide under a 20px soft blur at its top edge (3px `backdrop-blur` and `overlay` fading to transparent, masked so it fades out downward; 150ms in and out, none at the top). Its top row, 8 apart: a search pill (36 tall, `pill` on its `pill-edge`, the
  search glyph `ash`, "Search 12 plugins" / "Search skills"; focused when it opens; Escape clears it first; cleared
  when the tab changes; hidden, its place kept empty, while Write a skill's form or the custom server form is open) taking the rest, the md
  Segmented tabs **Plugins | Skills**, and a primary sm **Add** (32 tall, like the tabs beside it: "Add" and a 14px down arrow) opening a
  `Menu` (224 wide) aligned to its end with what the tab takes: Add a custom server (`code`) on Plugins; Write a skill (`edit-2`), Install from a link (`global`) and Upload a SKILL.md (`document-upload`) on Skills, held with "Custom skills aren't set up in this copy of
  the app." where they aren't. The tab's panel is 16 under the row.
- **Skills tab** (`SkillsDialog.tsx`'s `SkillsPanel`, pure parts in `skills.ts`; the dialog above, which scrolls it). Each section a 12/16 medium `fog` label 8 over its group, 16 apart; what the last add
  or removal said is a 12/16 line over them (`fog`, `destructive` for a refusal). The search keeps the skills holding
  every word in their name, what they're for or their source (`skillMatches`), and with none says "No skills match
  “…”." 13/18 `fog`. Install from a link (the Add menu) opens a row over the sections, 16 above them: a 32-tall
  `Input` ("Skill install command or link", focused, "npx skills add …, owner/repo, a GitHub or site link" as its
  placeholder), 8, a primary sm Install (held until something's pasted; the Spinner while the server looks it up or
  installs) and a quiet sm Cancel; Enter installs, Escape closes the row only. A source with one skill installs it at once;
  with several, 10 under the row "N skills from <source>: tick those to install." 12/16 `fog` over a group of rows (52
  tall at least, 10 apart: a 16px `Checkbox`, the name 13/18 medium `paper`, its description on one 12/16 `fog` line,
  "26 files" or "… · replaces yours" 12/16 `ash`, or why it can't go in in `destructive` with its box held), every one
  that can go in ticked, Install saying "Install N". An install that worked closes the row and says "Installed ui-taste."
  ("… and …", "Installed 3 skills."). With none of yours (and no search), a card over Built in, as a group's card: the
  32px page-glyph mark, "Teach Claude your way of doing things" 13/18 medium `paper` over "A skill is a SKILL.md of
  instructions…" 12/16 `fog`, a quiet sm Install from a link and a primary sm Write a skill. **Write a skill** (the Add
  menu's item, that card's button, or a row's Edit) takes the list's place, 14 apart, as the custom server form does:
  Back (a 28px round `IconButton`) beside "Write a skill" / "Edit brand-voice" 13/20 medium; Name (md mono `Input`,
  "brand-voice", focused; help "Lowercase words joined by hyphens, like brand-voice."); Description (md `Input`; help
  "What it's for and when to use it, in one line. Claude reads only this to decide whether to load the skill.");
  Instructions (the `Textarea` in mono, 240 to 360 tall then scrolling, a Markdown example as its placeholder; help
  "Markdown. …"). A field's problem replaces its help in `destructive` once it's been typed in (an edit shows them at
  once), by the server's rules: the name's shape, a built-in's or the library's name, a name another of yours has; an
  empty or over-1024 description; no instructions or over 100 KB in all. Then a save's refusal 12/16 `destructive`, and
  quiet md Cancel and primary md Save (held with the first problem as its tooltip; Enter in a field shows them all).
  Escape and Back go back to the list; a save says "Added brand-voice." / "Saved brand-voice." over it. **Yours** first, only once there are some: a group of rows as Plugins has them (one `tile` card, radius 12, an inset 1px `rule` edge and no drop shadow, rows
  parted by `rule`, at least 60 tall, 14 in, 10 over and under): a 32px round `pill` mark with a 16px page glyph, the
  name 13/18 medium `paper`, its description 12/16 `fog` (two lines at most, whole as its tooltip), "SKILL.md · 2 KB"
  12/16 `ash` ("· 12 files" for one installed with its folder), a quiet sm Edit (held for an installed folder: "Installed
  with its own files: change it at its source and install it again."), and a quiet sm Remove, which turns the row into an inline confirm ("Remove brand-voice? …" 13/18 `mist`,
  Keep quiet, Remove `danger-quiet`). The last add's or removal's words (`fog` when
  done: "Added brand-voice.", "Replaced …", "Removed …"; `destructive` for why a file wasn't taken, said before
  anything is sent: not Markdown, over 100 KB, no frontmatter, a name that can't name a folder or is a built-in's, no
  description, no instructions; for a link, its problem: not https or not a public host, a GitHub page that isn't a
  repository, folder or file, a redirect elsewhere, a 404 or another answer, a web page rather than a file, over 100 KB,
  not text, no answer in 10s). A file dropped anywhere on the dialog's body adds it too (the composer's drop layer,
  radius 16). **Built in**: a row per curated skill: a 32px mark with the 16px `star-3`, its name 13/18 medium, what it's for 12/16 `fog`
  (skill-router's words, first letter up), its licence and source 12/16 `ash` ("MIT · leonxlnx/taste-skill"; "No
  licence (downloaded, not shipped)" for one without), and at the right a 6px dot and 12/16 `mist`: `success` "Ready"
  (its files are on this Mac), `ash` "Not downloaded" (a tooltip: downloaded the first time a build needs it) or "Off
  in this copy" (no design pipeline). While the list loads, three 60px `skeleton` rows; a failure one `destructive`
  line. No new tokens.
- **Plugins tab** (`IntegrationsDialog.tsx`'s `IntegrationsPanel`, pure parts in `integrations.ts`; the dialog
  above: app-wide, since Claude's and ChatGPT's sends both get the servers; Add a custom server is the dialog's Add menu,
  no button of its own): two `tile` cards (radius 12, an inset 1px `rule` edge, no drop shadow), 16 apart, rows parted
  by an inset `rule` hairline. It follows the dialog's search over both lists (the rows holding every word; with
  neither, "Nothing here matches “…”. Any MCP server can be added as a custom one from Add." 13/18 `fog`).
  **The first card, yours**: at its top the context summary, one line 16 in and 14 over and under (the owner's call, 25
  Nov 2026: no budget and no bar): "18 tools" at the left and "6.4k tokens of context" at the right, 13/18 `fog` with
  their numbers medium `paper` (the tools not set to Off of the connected servers that are on, and their estimated
  tokens, `contextSummary`), the tokens focusable, its tooltip the estimate's words (`summaryTooltip`: name,
  description and input schema at about 4 characters a token; what the tools would add to Claude's context once loaded,
  since a plugin's tools load when Claude looks one up; a line more when a server shared no schemas). Then every server added (an
  integration whose sign-in is under way or just failed stays in the second card), each row at least 58 tall, 16 in at
  the left and 12 at the right, 12 apart: the account popover's 32px round mark tile (`pill` with its inset
  `pill-edge`, the mark 16px `paper`: the service's own logo from simple-icons, `IntegrationMark.tsx`; a letter for one
  added by hand, the folder and globe glyphs for Files and Browser), the name 14/20 medium `paper` over the status line
  13/18 `fog`: a 14px glyph and the word (`rowStatus`: `tick-circle` `success` "Connected", `key` `warning` "Needs sign
  in", `info-circle` `destructive` "Error" (the reason its tooltip), a 6px `ash` dot "Off", the Spinner "Checking…" (or
  "Reconnecting…" while its Reconnect runs) or while signing in "Opening the sign-in page…" / "Finish signing in in your browser"), `ash` " · Remote" or " · Local" (GitHub's, where the chats use the operator's GitHub CLI: " · Your chats use your GitHub CLI",
  its tools out of the summary above; not connected, its description says so and what connecting still gives).
  At the right: "5 of 6 tools" 13/18 `fog` and, 16 on, the tokens 13/18 medium `paper` tabular in a 40px right-aligned
  box ("— tools" and no number before its first answer; an Off server's own figures at 60%, or nothing); needing a
  sign-in, a secondary sm **Sign in** with the 14px key; an error, a secondary sm **Reconnect** with the 14px
  `refresh-arrow-01` (Claude Code's /mcp Reconnect: the server dialed afresh, its sign-in refreshed, a failed connection
  made once more; the old error isn't shown meanwhile; one that still asks for a sign-in signs in again; a failed
  sign-in's Reconnect signs in again); signing in, a sm Copy
  `IconButton` for the page's link (a `success` tick once copied) and a quiet sm Cancel. Last the 28px round chevron
  (`fog`, `hover` on hover, `arrow-down-02` 16 turning up while open, 160ms). Open, the row shows 60 in (under the
  name) and 12 from the right, its parts on `rule` hairlines (the owner's reference, 25 Nov 2026): an error first, one
  line at least 40 tall between hairlines, the 16px `info-circle` `destructive`, 10 on a medium `paper` lead and the
  reason in `fog`, 13/18 ("**Could not load tools.** tools/list timed out after 30 seconds": `loadProblem` /
  `plainLoadReason` say the check's words plainly, a timeout, a refused connection, an address not found, a 401 / 403
  / 404 / 5xx, a command not found, a closed connection, else the words as they came; a failed sign-in "**Could not
  sign in.**" and its reason); then **Before a tool runs** (every open row), 12 over and 10 under: the label 13/18
  `fog` at the left and an md Segmented at the right, "Ask every time" | "Always allow reads" (`allowReads`: the
  server's read tools left on Ask run without asking, in Build; writes keep their own setting); then the tools (the
  owner's call, 25 Nov 2026: no Allow / Ask / Off; each 40 tall over a `rule` hairline: its name 13/16 mono `paper` (`ash` when Off,
  its description the tooltip), then 16 apart a 64-wide tag 13/16 `fog`, Read with the `eye` glyph or Write with the
  `edit-2` glyph in `warning` (`toolKind`: the server's readOnlyHint, else a read verb first in the name), its tokens
  13/16 `fog` tabular right-aligned in 40 (struck through `ash` when Off), and a Switch: on is Ask, the chat's Approval
  card's Always making it Allow, off is Off), or a 40-tall line over a hairline, 13/18 `fog`: "Asking the server for its
  tools" with the Spinner, "Off: no chat gets its tools until it's turned on." or "Sign in to see its tools."; last the
  footer (right under the setting after an error, 12 under it; else 10 over and 12 under, over a hairline): the server's
  address (a remote one's URL, a local one's command line, `serverLine`) 13/18 mono `fog`, truncated, at the left; at
  the right a pinned 28px ⋯ `MoreMenu` (Turn off / Turn on, Change folders for an integration that takes a value,
  Edit for a server added by hand) and a quiet sm **Remove** with the 16px `trash`, its pill ending where the setting's Segmented does (12 in from the card)
  (an integration goes at once; Remove for one added by hand turns the footer into its confirm: "Remove notion? Its
  saved secrets go with it." 13/18 `mist`, quiet Cancel, danger Remove). Each row shows the server's last answer at once
  (kept beside mcp.json for the config it has now) while the tab checks every server that's on again in the background.
  With nothing added, under the summary: "No plugins connected yet. Connect one below, or add any MCP server from Add."
  13/18 `fog`, 16 / 14 in. **Not connected**: a 12/16 medium `fog` label 8 over the second card, the integrations not
  added as one flat list (no groups): the mark tile, the name 14/20 medium `paper` over what it gives the chats on one
  13/18 `fog` line (truncated), and a secondary sm **Connect**; while it signs in the line says so with the Spinner, the
  Copy and Cancel at the right; a failure is the line in `destructive` with Try again. An integration that takes a value
  (Files' folders) opens under its row on Connect (or Change folders), 60 in: the md mono `Input`, quiet md Cancel and
  primary md Connect, and under them its help 12/16 `fog`. **The form** (a server added by hand: the Add menu's Add
  a custom server…, or a row's Edit) takes the list's place, 14 apart: Back (a 28px round `IconButton`)
  beside "Add a custom server" / "Edit notion" 13/20 medium; Name (md `Input`) beside the md Segmented Kind (Local
  command | Remote URL); Command (the whole line, mono, "The whole line, as you'd type it in Terminal.") or URL (mono);
  Environment or Headers (label 12/16 `fog`, a quiet sm + Add at the right): each row a 180-wide mono name `Input` and
  a value field, masked with Show / Hide inside its right edge, or for a value the app holds "Saved in Keychain" (a 12px
  `success` tick, 12/16 `fog`, on `field`/50 with the input edge) with Replace, then a × `IconButton`; no rows, one
  12/16 `ash` line. After Test connection a card: "Connected · 6 tools" 12/16 medium `mist` and the tools ("Reached it · it
  needs a sign-in" over "Save it, then press Connect on its row…" 12/16 `fog` for one that signs in), or the error
  with Retry; an error 12/16 `destructive`; then quiet md Cancel (as Back: a server only Test saved goes again), md Test connection (secondary) and Save
  (primary) at the right. Under them, the last thing on the form, **How to add a server**, a `tile` card on its `rule` edge
  holding a native disclosure (a 40-tall summary 12/16 medium `mist`, `paper` on hover, a 14px arrow turning down when
  open, 150ms; shut until opened, so the form comes first), its steps 12 apart, each a 12/16 medium `mist` title over 12/16
  `fog` words, inline code mono on `pill` (radius 4): for Local command "A local command", Command (the example
  `npx -y @modelcontextprotocol/server-filesystem /Users/you/Documents` as a mono 12/16 `mist` block on `void`, radius 8,
  with a sm Copy `IconButton`), Environment (sealed in this Mac's Keychain, never in a project); for Remote URL "A remote
  URL", URL (`https://mcp.example.com/mcp`), Headers (`Authorization` with `Bearer <your key>`, or none for a browser
  sign-in); then After Save (each tool Allow / Ask / Off, Ask by default), Check it (Test connection, the row's state)
  and Paste a config: a mono 12/16 `Textarea` (72 to 200 tall) and a secondary sm Fill in the form at the right (held
  until something's pasted), beside it what it said, "Filled in the form from it. Check the values, then Save." `fog` or
  the problem `destructive`. A config with no name of its own fills Name from its host or package ("notion", "git").
- **Approval card** (`chat/Turn.tsx`, in a turn when a founder's MCP tool set to Ask wants to run): the not-installed
  note's card (`app-panel`, radius 16, 14 / 12 in, `shadow-card-soft`): "<server> wants to run <tool>" 13/18 `mist`
  (the server medium `paper`, the tool mono; a long name, list_workflow_run_artifacts_for_repository, breaks anywhere
  rather than run past the card), its input on one 12/16 mono `ash` line, then sm Allow once (primary),
  Always (secondary) and Don't allow (quiet); answered, one 12/16 `fog` line ("Allowed for this message", "Always
  allowed", "Not allowed"). A chat's own access, where its auto mode leaves it to
  the operator (most of it runs with no card: docs/agents/claude.md "Commands"), on the same card: "Claude wants to run a command" (or "ChatGPT wants to…", the name medium `paper`; or read outside the
  project, change a file outside the project, open a web page), then 8 under it all of the command, path or address, 12/16
  mono `paper`, wrapped, scrolling past 200 tall (it's what's being allowed, so never cut to a line), then Allow once,
  "Always allow <rule>" (the rule mono; none when there's no rule to keep) and Don't allow; answered, "Allowed once",
  "Allowed until you quit the app" or "Not allowed"; with nothing to answer by (another person's, or from before) it names
  the program only and says "Not answered". The tray says "Waiting for your OK".
- **Tab row and its card** (`ui/TabRow.tsx`, `ui/HoverCard.tsx`; the owner's call, 2 Dec 2026: one look and one line for
  everything on the tab over a prompt input, in place of two-line trays and rows that didn't line up). The tab is 6 in
  and 6 over its rows, nothing between them. A **row** is 28 tall, `rounded-control`: 6 in, a 16px slot holding one 14px
  glyph (stroke 1.6, `fog` unless the state colours it) or the Spinner, 8, the words 13/20 (`mist`; `paper` for a pick
  made; `chat-shimmer` while something goes on or is waited for) cut with an ellipsis, 8, a time or count 12/16 `ash`
  tabular (or a quoted line of code: a 20px `rounded-chip` `panel-field` chip, mono 11/20 `fog`, at most 32% of the
  row), 8, at most one **action**: a compact white `Button` (`action`, sm: 24 tall), a 14px glyph and one word, the rest
  in its tooltip; then the 20px × (`rounded-chip`, a 12px cross in `fog`, `paper` on `hover`; "Dismiss", or "Dismiss
  all" when it takes the others), its column kept empty on a row with an action and no ×, so buttons line up; 6 at the
  end. What a line leaves out is in the words' tooltip (the words take focus for it) or, past a sentence, in a **hover
  card**: its row fills `hover`; the card opens after the pointer rests 400ms, on keyboard focus, or on a press (which
  pins it), and closes 250ms after the pointer leaves, on Esc or on a press outside. It sits 8 over the tab and as wide,
  `rounded-surface` `bg-popup` `shadow-popup`, 12 in, 13/20 `mist`, fading in, placed by `ui/place.ts` in the tab's
  layer, scrolling when short of room. Its **head**: a 28px `rounded-chip` tile (`home-4`, or a state's wash with its
  ink), 10, the title 13/20 medium `paper` over a line 12/16 `fog`, a time at the top right 12/16 `ash`. A **section**
  is 10 under what's over it, with a 1px `popup-edge` line and 10 under that, its parts 8 apart, a label 12/16 `ash`.
  **Quoted code**: mono 11/16 `mist` on `panel-field` (`home-warning-wash` for problems), `rounded-control`, 10 / 8 in,
  wrapped, at most 144 tall.
- **Restyling on the tab** (`chat/MatchTab.tsx`): the theme matches under way, one row however many. **One section**: the
  palette (`agent`; `fog` while it waits), "Restyling Hero 05", "Pricing 02 waits its turn" or "Hero 05 on a second
  pass" (the name dotted under in `home-line-4`: the card has more), the time; needing a fix, a triangle, "Footer 01
  needs a fix" and **Fix**. Its card: a state tile, the name, "Restyling, 0:48", then what the match is doing. **Several**:
  "Restyling 3 sections", a 4×10 bar each, 2 apart (`success`, `agent`, `attention`, `destructive`, `raised` while
  queued; none past 16), "1 of 3"; one needing a fix, "4 sections, 1 needs a fix" and **Fix** ("Ask Claude to fix FAQ
  03", "Ask Claude to fix all 2"). Its card: "Restyling to the page", "2 of 4 ended, 1 needs a fix", a 3px bar each, 4
  apart, then a 28px row per section (its glyph, the name 13 medium `paper`, "restyling" / "waiting" / "second pass" /
  "restyled" / "2 problems" in `fog`, `attention` or `destructive`, the time, a chevron) that opens what it did under it,
  30 in; the first needing a fix starts open; the list scrolls past 252 (or 36vh). **What a match did**: why it waits,
  or "Restyling its files onto the theme", the check's problems on the warning wash under "The check found 2 problems.
  Claude is fixing them" or "Still 2 problems after a second pass" (with **Fix**), "Done in 41s, after fixing 1 problem
  the check found", "Not compiled, the preview wasn't running", a failure in `destructive`, and the files edited as 22px
  `rounded-chip` `home-3` chips (the kind on a badge, the name mono 11, how its latest edit went). Fix puts what to fix
  in the composer.
- **Ask bar notes** (`editing.ts` `EditNote`, `chat/AskNotes.tsx`): what the preview's bars say about an edit, one glyph
  per meaning: the Spinner (`fog` while the app works, `agent` while Claude makes the change), a `success` check for
  saved, undo or redo for a step, an `attention` lock for "Undo works once Claude finishes", info for nothing to step, an
  `attention` triangle, a `destructive` ⊗. On a bar's tab it's a row, shimmering while something goes on; "Sends when
  Claude finishes" (a clock) has a card saying the request is waiting. "That change broke the page, so it was undone"
  quotes the first line of Next's error on the code chip, and its card has it whole under "What Next.js said". With
  nothing picked it floats over the page: a 26-tall glass pill (`bg-glass` `shadow-glass`, blurred), 7 in on the left and
  10 on the right, the 16px glyph slot, 6, the words 12/16 `mist`, the code on an 18px chip (mono 11, at most 140), at
  most 460 wide, a tooltip past what it holds.
- **Usage meter** (`ui/UsageMeter.tsx`, the account popover's; the owner's reference, 2 Dec 2026: studio.hoplite.sh's
  Meter, fitted to the popover; it replaces the hatched bar and its pace tick): a `pill` card, radius 12, 12 above and
  below and 13 at the sides, its three rows 14 apart (108 tall). **Headline**: what's left, 26/32 600 −0.025em
  tabular `paper`, 8 to the words 13/18 `fog` on its baseline ("left this week", "left this session", "left in the
  24-hour window"), truncated. **Bar**: 8 tall, ticks 2 wide every 4, as wide as whole ticks go (230 in the 280
  popover: 58), none rounded or cut; what's used from the left in `paper`, to the nearest tick and at least one once
  any is, the rest in `usage-tick` (`paper` at 22%). **Legend**, 12/16 `fog` tabular: a 10×10 glyph of three ticks in
  the used ones' ink, 8 to "88% used", and "Resets in 2d 1h" ("Resets soon") at the right, left out when unknown.
  White however much is left, never amber (the owner's call, 2 Dec 2026). The bar is the progressbar (what's used,
  its words also saying what's left and the reset).
- **Account popover** (`Accounts.tsx`, one for the window, opened from the status bar, Home's sidebar account menu, the
  Claude panel's not-installed note or the catalog's sign-in strip): `StatusPopover compact`, 280 wide,
  `bg-glass-strong` with `backdrop-blur-glass` and `shadow-glass`, radius 16, 12px in, on the menus' spacing grid, its
  left edge on its status item's (kept 8px inside the window), its bottom 6px above it (opened from Home's sidebar, its
  top 6px under the account row, growing down: the account row is the trigger on screen there); it opens and closes as every popover does (Motion), from the bottom
  left, its faces crossfading (`FaceSwap`). Escape or a press outside closes it and focus goes back to the item; opening focuses
  its first button, and Tab goes round its controls. **Header** (2px in): a 32px round mark (OriginKit's flame on a
  `pill` tile with its edge; Claude Code's sparkle in `agent` on `agent/12`; Figma's line mark in `paper` on the
  `pill` tile), 10px from the name 13/18 medium `mist` (`POPUP_HEADING`) over, 4 down, its status as a small Badge
  (`AccountStatusBadge`, see "Badge"): `success` with the account's name once signed in (the readiness check's email for
  OriginKit, Claude Code and ChatGPT; "Ready" / "Connected" when it names none), `neutral` "Not signed in" / "Not
  installed" / "Not connected", `warning` "Couldn't check just now", `danger` "Couldn't sign in" / "Couldn't connect" /
  "Couldn't install" after a failed run, and the Spinner with "Checking…", "Waiting for the browser", "Installing",
  "Signing out" (`accountStatus`); no second "Signed in as…" line. Then one quiet line, 13/18 `fog`, 10px under
  (OriginKit's "Adds sections and components to your projects."; signed out, "Opens your browser…"). Claude Code and
  ChatGPT say nothing of what they do (the owner's call, 2 Dec 2026): signed in, the plan usage is straight under the
  header (12 under it, 6 apart: a **Usage meter** per window, see below; a "Limit reached" or "Close
  to your limit" line first, and a window that gives no percentage as a line, label 12/16 `fog` and words at the right
  12/16 `mist` or `attention`, 2 in; "Usage · Checking…" as a Fact while it asks; nothing for an API key), and the facts the app knows as
  28px rows, label `fog`, value at the right (OriginKit: "Today's section limit · Reached" in `attention`); a plan
  (Claude Code's "Max", ChatGPT's "Plus") is a neutral sm Badge beside the name instead. Figma's face says "Connected" (Disconnect as
  the destructive row), "Using Figma desktop" (the desktop app's server answers; Connect Figma still offered) or "Not
  connected" (Connect Figma, and how to turn on the desktop server instead), its about alone (no lines on sharing or
  free plans' reads); its status item reads "Figma connected",
  "Figma desktop" or "Figma off". A status item's tooltip names the signed-in account's email after its words ("OriginKit
  signed in · founder@example.com"; Home's narrow status bar, the email alone), as GitHub's does its login ("GitHub: in
  step · @founder"); the GitHub popover says "Signed in as @founder" 12/16 `ash` under its title. The email shows only
  on the operator's own screen: never in a log line, an error, a prompt or anything sent on. **ChatGPT's face** (OpenAI's Codex CLI in the app's own Codex home): the mark is the
  `message-edit` glyph in `paper` on the `pill` tile (never OpenAI's logo); "Connected" / "Not connected" / "Not
  installed" (`accountStatus`, as Figma's); connected, the plan as the heading's Badge, the plan's usage
  under the header exactly as Claude Code's (its windows' meters, see above; "left this session" for the
  5-hour window, "left this week" for the weekly one), "Open chatgpt.com" and **Disconnect** (destructive) in the actions
  row; not connected, the primary **Connect ChatGPT**
  (`codex login`: the browser opens OpenAI's sign-in, then the Waiting rows as for any sign-in); not installed, a line
  that Install puts Codex in ~/.local/bin, the Terminal way as a quiet 12/16 `ash` line with `brew install --cask codex`
  in mono, and the primary **Install Codex** (OpenAI's installer, its last line mono under it while it runs).
  **Actions** are one row 12 under the about, no separators (26 Nov 2026): the app's sm Buttons with a 14px glyph,
  a `quiet` one at the left and the destructive one at the right as `danger-quiet`: signed in, "Manage account"
  (originkit.dev) or "Open claude.ai" in the default browser, then **Sign out** (the Spinner and "Signing out" while it
  goes); Figma's Disconnect alone at the right. Signed out, not
  installed or failed, the primary full width 12px under: Sign in, Install Claude Code, Try again. Waiting on the
  browser: "Open again" and "Copy link" ("Copied"; once the CLI printed a link, the line under the about saying to
  copy it into another browser when the page won't sign in) and Cancel, in the actions row; installing: the installer's
  last line mono 12/16 `ash` and Cancel. A failure is its sentence in `destructive` under the header.
  **Memory** (OriginKit's, signed in, 27 Nov 2026): a 28px pill row 12 under the about and 12 over the actions, on the
  actions' lines: its `hover` fill from the actions row's 2px in (where Manage account's pill starts), 10 in, so its
  14px `note-text` glyph (`fog`, `paper` on hover) and its 12/16 `paper` "Memory" sit where Manage account's glyph and
  words do; at the right 12/16 `fog` what it holds ("3 memories", "1 memory", "None yet", "Off", "Not set up yet";
  nothing until it knows) and the 12px chevron; the global focus ring. It closes the popover and opens the **Memory
  dialog** (below), focus going back to the status item when that closes. In the Claude panel a remember step reads "Remembered: <the line>" with a 12/16 `mist`
  underlined **Manage** (the Memory dialog; focus back on it after) and **Forget** before its check, then "Forgotten"
  in `fog` beside Manage (a refusal's words `ash` beside them, Forget kept).
- **Memory dialog** (`MemoryDialog.tsx`, 27 Nov 2026, redrawn the same day after the owner's "proper spacing"; opened
  from the account popover's Memory row and a remember step's Manage): the `Dialog` shell `bare`, 560 wide, 96 from
  the top, at most 70vh, **24 in on all four sides**. **Header**: "Memory" 16/20 medium `paper`; on its line at the
  right "Use in chats" 12/16 `fog` 8 from its Switch (off, no send reads or saves any, and the list sits at 50%), then
  ✕ as a md (28) IconButton with a 14px glyph, its box 20 from the top and right so it centres on the title's line;
  the about 13/18 `fog` 4 under, one line ("What Claude knows about you in every project. A project's own brief
  wins."); when memory isn't in use as it is, one 12/16 `mist` sentence 8 under (off, offline with this Mac's copy,
  signed out, not set up yet). **Add**, 20 under: one 36px pill, `bg-input` with an inset `border` ring (the
  composer's focus ring while typing), the field 14 in ("Add something Claude should always know", focused on open)
  and a secondary sm **Add** inside it 6 from its edge (24 tall, so its 12 radius and the pill's 18 are concentric),
  held at 40% until there's text; Enter adds. From 8 memories, the **search** 8 under: the same pill, the 14px search
  glyph `ash` 12 in, "Search 25 memories", filtering by the line or its project as you type. **The list** 16 under,
  flush on the dialog (no panel), scrolling inside it with a 24px fade at whichever edge has more (a mask, so nothing
  covers the rows): "Added by you" then "Saved by Claude", each a 24px label 12/16 `fog` with its count `ash`
  (tabular), 16 between groups, newest first; a row is 60 (12 above and below; the line 13/18 `paper`, 2, then 12/16
  `fog` the project and when, "Kiln Yoga · 2 days ago"), its `hover` fill radius 10 reaching 12 into the inset so the
  words sit on the inset's line, and at the right on hover or focus (fading 120ms) the sm IconButtons Edit (`edit-2`)
  and Forget (`trash`), 14px glyphs, 4 apart. Up / Down / Home / End move through the rows (one tab stop, Down from
  Add or the search goes to the first), Enter edits, Delete forgets; editing, the row keeps its 60: the same pill with
  the line, a quiet sm Cancel and a secondary sm Save inside it (Enter saves, Escape drops it, not the dialog). A
  forgotten memory keeps its row, struck through in `fog` with "Forgotten" under it, until the dialog closes, so
  nothing under it moves. **Foot** 16 under the list: "25 memories · up to 40 reach Claude" 12/16 `fog`
  (`MAX_MEMORIES_IN_PROMPT`, the send's cap). **Empty**: centred 32 under Add, a 40px `pill` circle with the 18px
  `note-text` glyph in `fog`, 12 under it one sentence 13/18 `mist` ("Tell Claude something that always holds, and
  it's kept here for every project."), 4 under it the example 12/16 `fog` ("e.g. “Always write in British English”").
  Nothing matching: one 13/18 `fog` sentence centred. Offline the list is read-only (no Add, Edit or Forget); signed
  out or not set up, only the note. Escape and ✕ close it, focus going back to what opened it.
- **Update popover** (`UpdatePopover` in `Update.tsx`, on `StatusPopover compact` like the account popover, 300 wide,
  so the same surface, placement, motion, Escape / press-outside and focus; `data-phase` names the update's face and
  `data-check` the check's). It opens from the status bar's **version** (on Home from 1100px, the sidebar's version and the bar's update item), a quiet button with "Check for updates" as its
  tooltip, which carries a known update before it (an attention dot and "Update 0.2.3", the Spinner and "Updating",
  "Restart to update": `versionParts`), so the update has one place. **Head** (2px in): "OriginKit Builder 0.2.2"
  14/20 medium `paper` over when GitHub was last asked, 12/16 `fog` tabular ("Checked just now", "Checked 2 min ago":
  `checkedLine`; "Checking…" with the Spinner; "Not checked here" from source). Then **Check for updates** as a menu
  row (32 tall, radius 9, the refresh glyph, 13/20 `mist`, `pill` on hover; the Spinner and "Checking for updates…"
  while it asks; "Try again" after a failure; gone while an update downloads or waits to restart), the menus'
  white/8 separator, and the answer: "You're up to date" 13/18 `mist` after a drawn `success` check; "Couldn't check:
  <reason>" 13/18 `destructive`; the dev build's sentence in `fog`; or the update's faces below. **First face**:
  "OriginKit Builder 0.2.1 is available" 14/20 medium `paper`; 2px under it a 12/16 `fog` line; 8px down the release
  notes as plain text, 12/16 `mist`, its own line breaks kept, at most 6 lines (`line-clamp-6`); 4px down "Release
  notes" 12/16 `paper` (underlined on hover); then `Actions`: a secondary **Later** and the primary, both md 32. When the app can update in place the line is "Updates in place and
  restarts OriginKit Builder. Your projects stay as they are." and the primary **Update to 0.2.1**; when it can't, the
  line is "You have 0.2.0. Download the new version, quit this one, and drag the new app into Applications to replace
  it.", 8px under it the reason when there is one, 12/16 `fog` ("Move OriginKit Builder to Applications to update it
  in place."), and the primary **Download 0.2.1**. **Downloading**: "Updating to 0.2.1"; 6px down "Downloading… 26 of
  122 MB" 13/20 `mist` tabular; 8px down a 2px bar the full width, `bg-paper` on `bg-white/10`, `rounded-full`, filled
  by `scaleX` from the left (200ms); the actions: a secondary **Cancel** (it stops the download). **Preparing**:
  the same title, 6px down the Spinner + "Preparing the update…" 13/20 `mist`, Cancel. **Ready**: "OriginKit Builder
  0.2.1 is ready", "Restart to finish updating. Your projects stay as they are.", Later and the white **Restart to
  update** (it keeps the staged copy; the item and the chip then say Restart). **Claude working** (Restart pressed while any project has live
  runs, from the chip or here): "Claude is still working", "It's working on 2 projects. Restarting now stops it, and you
  can continue from there afterwards.", **Wait** and the white **Restart now**, with no head over it; 6 under the chip when that was pressed. Pressing Restart
  shows the Spinner + "Restarting…" until the app quits. Faces swap with `FaceSwap`; the popover leaves in 120ms. **Failed**: "The update didn't finish", the reason
  (`Failure`), **Download instead** and the white **Try again** (the browser flow). Closing the popover
  never stops an update; reopening shows where it is. Download, Download instead and Release notes open in the default
  browser (the releases repository on github.com is on the window's allowlist) and close the popover; Later on the
  first face hides the item and Home's banner until the next launch.
- **Brief popover** (`BriefPanel`, in the session popover): a 16px header row: "Founder brief" 12/16 `fog` (the field's
  label) and, at the right, the save state 12/16 `ash` ("Saving…" / "Saved", "Couldn't save" in `destructive`); 8px
  under it the textarea (`bg-field border-input rounded-lg`, 13/18, 11px × 7px in, `focus:border-focus`, growing with
  its text from 160 to 320px, its placeholder a five-line example in `fog`; the `Textarea` primitive); 8px under that
  a 12/16 `fog` note: "… Claude writes every section's copy from this, so the more specific, the better." Opening focuses the field. The app saves it 600ms after the last keystroke, and at once when the field
  loses focus or the popover closes.
- **Spinner** (`Spinner`): the chrome's one loading mark, the iOS spinner (the owner's call, 2 Dec 2026, in place of the
  ring): twelve blades round a point in `currentColor`, each fading 0.85 → 0.25 in turn once a second (globals.css
  `.spinner-blade`), 16px beside 13px words (the blades fill about 70% of the box) unless its class gives a size, resting at 0.85 with reduced motion; `.spinner` is the hook a
  parent styles it by. Never draw another.
- **Section outline** (inside the preview; drawn by the site template's dev-only `app/originkit-bridge.tsx`, not by
  the chrome, so it brings its own colours and the founder's theme is untouched): a fixed-position box over the page
  that never takes layout or pointer events. The selected section (picked from its file in Files, Edit's Ask Claude, or
  a fallback edit) keeps a 2px solid `#6366f1` frame, its name as a tag at the top-left corner ("Hero 05", "FAQ 01":
  never the slug; 11/14 medium white on `#6366f1`, 2px × 6px, bottom-right radius 4).
- **Composer** (`ComposerShell.tsx` in chat/: `ComposerShell`, `ComposerLine`, `ComposerField`, `ComposerRow`,
  `ComposerTool`, `SendButton`): the one input every message is typed in (the Claude panel's composer, Home's
  prompt box, Ask about an area's bar). Every prompt input renders it through `PromptInput` (chat/PromptInput.tsx) in
  one of four looks: `box` (the panel, Home at `size="lg"`), `line` (the preview's Select and area bars), `bar` (the field alone, in the
  **Selection bar**) and `pill` (one line and a 28px Send: the Canvas's Ask), with its field wired by `usePromptField` (Enter sends, Shift + Enter a new line,
  never mid-composition; a paste attaches files or takes a link; dictation; @ mentions); what's an input's own comes in
  its slots (chips, notes, tools, status, end, Send, or a whole `row`). One shell, no box inside it, SOLID (the lead's Lovable reference): an opaque
  `composer-solid` fill (#262626), a crisp 1px `composer-solid-edge` (black/60) that steps up to `composer-focus` while
  anything in it has focus (160ms), lifted by `shadow-composer-solid` (a near drop and 0 24 60 −12 black/55), radius 32,
  no blur, no inner borders; 15px in at the top and sides and 11 at the foot inside the edge. Home's box takes the field
  at `size="lg"` (15/22 since 28 Nov 2026, the builder UI prototype's size; it was 17/26); the panel's stays 14/20. The row: the paperclip and Add from OriginKit (16px; "Add menu") at the
  left; at the right the model and effort as quiet text pickers (32 tall, 13/20 `fog`, a 12px chevron, no fill until
  hovered or open: `pill`, `pill-hover`) and the round Send. There is no mode picker: the server infers Ask, Plan or
  Build from what was typed (a plain question asks, a plainly asked-for plan plans, everything else builds; AGENTS.md
  "Modes"), and an Ask turn's footer starts "No changes ·" (`fog`, as the rest of it). An address pasted on its own is
  an **inspiration link**: in the panel's composer a link's tag where the caret is (the @ mention's tag, below: a globe
  and the host), in Home's box a chip at the start of the text (`COMPOSER_CHIP`, 8 in on the left, a 14px
  `fog` globe, the host without "www." 12/16 `paper` truncating at 132, the whole address its tooltip, a 20px ×), three
  at most; an address typed into the text goes with the send too. Without the desktop app (the browser-only UI) the
  paste stays text and the refusal over the box says links can't be captured there. The status tray and the question card wear the same solid
  surface. No line naming the project and page sits over the box (removed 24 Nov 2026). The chips (28 tall, `rounded-full bg-pill`
  with an inset `pill-edge`, 4px in on the left, 6 between parts, a 28×20 `rounded-[6px]` thumbnail with a 1px
  `white/10` inset outline) sit on a row of their own over the text (`ComposerLine`; 8px between chips, 6 between rows,
  8px under them, 10 in Home's box), never on the text's line, which read as cramped; with none, the field alone.
  Attached **images** aren't chips: they're tiles, ChatGPT's way (`ImageTiles`, PromptInput's `media`), on a row of
  their own over the chips, 8px over them (10 in Home's box): squares of 64px (80 in Home's box), `rounded-[10px]` on
  `onyx` with a 1px `white/10` inset outline, the picture covering, 8 apart, scrolling sideways past the box's width; a
  press opens one large (the image viewer), and its × (18px, an 11px cross, 24 to press) is in the 21px cut out of its
  top right corner ("Outline tab") while the tile is hovered or the × has the keyboard. Documents
  stay chips (a page glyph in the 28×20 thumbnail). The
  chips and the text each have their own height. What went wrong (a file that can't be attached, too many frames, a
  link that can't be captured, dictation stopping) isn't a red line under the field: it's on a **tab behind the box's top** (PromptInput's
  `errors`), as a connect prompt sits over a chat box: `rounded-t-surface` on `composer-tab` (the box's own colour with
  5% white mixed in: a shade lighter, so the tab reads apart from the input, whose own colour never changes for it; the
  owner's call, 2 Dec 2026; no edge line of its own), its sides 14px in from the box's, 14 in and 10 over its row, its
  foot tucked its box's corner radius under the box; at each bottom corner a 10px **foot** (an SVG arc, `Foot`, drawn by
  chat/tabJoin.ts for the box's real corner: 22, the prompt line's 16) curves out from the tab's side to meet the box's
  corner tangentially, so the tab's side, the foot and the box's corner are one smooth outline, no kink; sliding up from
  under the box as it comes (`panel-in-up`). A row each ("Tab row
  and its card"; `role="alert"`): the kind's glyph in `destructive` (`mic-off`, `frame`, `link-2-off`, `image-off`,
  `file-x`, else ⊗; `chat/refusals.ts`), a few words that say what to do and keep the limit, never a file's name and no
  brackets ("Use an image under 8 MB", "Save the .docx as a PDF first", "Send up to 6 images at once"; about 35
  characters, so one line in the Claude panel), the longer story in the words' tooltip when there's more, a fix when
  there is one (dictation's **Settings**), and the × on the first row, which takes them all away. The same file twice
  wrong reads as one line. While a run goes the **status tray** is on the same tab
  (`PromptTab`), over any errors, nothing between the rows. The
  chips and the text each have their own height: the chips show 3 rows at most (98px: 2 over the first, 3 × 28, 2 × 6),
  then scroll on their own with no scrollbar, a 16px fade at an edge that has more past it, a chip just added scrolled
  into view; the text scrolls past its line limit (the panel's 6 lines, 128px; Home's 10). The
  field: 14/20 `foreground`, 4px over and under, placeholder `fog`, growing to its line limit, then scrolling. 10px under it a 36px row: quiet 32px round tools (`fog`, `paper` on `bg-hover`, their names as
  tooltips) and the model and effort **pills** (28 tall, `rounded-full`, a 1px `border` edge, 11px in on the left and
  7 on the right, 12/16 `mist` and a 12px chevron-down in `fog` (the page switcher's); open `bg-active paper` with a `smoke` edge) on the
  left; on the right, 8 apart, any note or key chip and **Send**: 36px round, `primary` with an 18px up arrow, `bg-white/10
  ash` while there's nothing to send, **Queue** (a lines-and-arrow glyph) for a message that waits for the run before it,
  **Stop** (`bg-raised`, a 10px `paper` square, radius 2) while a run goes, the Spinner while it waits to go; 0.96 on
  press. The esc key chip: 11/14 `fog`, 2×6 inside a 1px `border` edge, `rounded-[4px]`. An **@ mention** in the panel's
  field (and a person in the Share window's) is drawn by the field's copy as a tag: its 12px glyph (`MentionIcon`: its kind's, or a canvas item's own, as the
  menu below draws them) in `fog`, the name in `paper`, on `pill-hover`, radius 6, 1px over and under, on one line (the
  name's spaces no-break). It can't move a letter, so its padding is text: the
  field writes a mention as `@`, `MENTION_ROOM` (a no-break and two narrow no-break spaces, 7.16px), the name,
  `MENTION_ROOM`, all drawn clear but the name, and the send takes the room out (`@Name`). With two tags or more, the
  panel's and Home's field take a 28px line (15/28), so tag rows and the words after them keep 8 apart and the box grows
  (the owner's call, 2 Dec 2026). Spaced optically (icon side =
  text side − 2): the glyph, swatch or thumbnail 12px for every kind, 5px in, so 5px of edge to it, 3.45px from it to
  the name, 7.16px after the name; a swatch's or thumbnail's ring is `swatch-edge`, so a near-black one still shows. Pointed at, the glyph becomes a 12px × (`fog`, `paper` and `hover`
  under the pointer, 14px, radius 4) that removes the mention and the space after it (undoable). Its **menu** opens 8px
  above the composer, as wide as its box and edge on edge with it (in the panel and over or under a preview bar alike; the owner's call,
  30 Nov 2026), 320 tall at most (it scrolls, its bar hidden), in the Menu's
  chrome look (`bg-overlay`, `shadow-overlay`, radius 14, 6 in), 32px rows with `overlay-hover` on the highlighted one;
  the field keeps the focus. An @ alone lists the kinds to mention, a row each: its 16px lucide glyph in `fog` in a
  20px box (Pages `file`, On the site `rows-3`, Canvas `scan`, Forms `clipboard-list`, Theme `palette`,
  History `clock`, Projects `folder`, Components `component`, Library sections `panels-top-left`), its name 13/20 `paper`, then what it holds
  13/20 `fog`, 8 between. Inside a kind, a 28px back row first (a 14px left arrow, the kind's name 12/16 500 `fog`,
  `paper` on hover, "⌫ to go back" 12/16 `ash` at the right), then its entries: a catalog entry's 28×20 poster, anything
  else that 28×20 tile with its 14px glyph in `fog` (a canvas frame `monitor`, a design `color-swatch`, a picture
  `gallery`, a video `video-play`, a web page `global`), the name 13/20 `paper`, and at the right 12/16 `fog` what it is
  (searching every kind) or where it is (inside one: a page's path, a section's page, a canvas item's sort, a catalog
  entry's category). Loading, failing, empty and no match are one 12/16 line, `ash` (`destructive` for a failure).
  A **canvas item's row**, highlighted by the pointer or the keys, shows its tag's card without the name the row already
  says (its last picture on the board alone; a `card` Tooltip, `held`) beside the menu, level with the row: on the left, or the right
  when the left has no room (2 Dec 2026: frames named alike couldn't be told apart).
- **Dictation** (`chat/Dictation.tsx`, pure parts in `dictation.ts`; the Claude panel's composer and Home's prompt box,
  desktop app only: the browser-only UI has no mic): lucide's 18px `mic` on a 36px round button
  ("Dictate (⌥Space)", `SendOrDictate`): in Send's place, white, while the box is empty; once something is typed Send
  takes that place and the mic stays just left of it, 4 apart, quiet (`fog`, `overlay-hover` on hover). Pressed (or ⌥Space in the field) it listens and becomes a **pulsing stop**:
  `bg-pill-hover`, the Send button's 10px `paper` square (radius 2), a `paper`/32 ring breathing out 8px every 1.4s
  (`animate-dictate-pulse`). Beside it, fading in, the **meter**: 14 bars 2px wide, 2 apart, `rounded-full bg-paper`,
  2 to 16px tall from the microphone's level (−55 dB to −10 dB, quick to rise, slow to fall, scrolling left; 80ms height
  tween), the clock 12/16 `fog` tabular ("0:04"). The words being heard show at
  the caret in `fog` (a copy laid exactly over the field draws its text; the caret stays the field's own), turning
  `foreground` as each stretch settles into the draft; the field is read only meanwhile. Enter, Escape, ⌥Space, Send or
  the stop finish it; nothing is sent by dictating. Reduced motion: no pulse, the bars a still `fog` shape. Why it
  stopped is a line on the errors tab ("Mic access is off", "Speech is off", "Dictation stopped, try again", the helper's own words as its
  tooltip); a refused microphone or speech recognition adds **Settings**, which opens that Privacy & Security pane.
- **Claude panel** (drawn as "Project view, the prototype's look" says; `ClaudePanel`, `chat/*`, right of the stage; the redesign, Lovable's feel; a viewer's foot is
  `ViewOnlyNote` in the composer's place: 12 in at the sides and foot, a radius-20 `bg-pill` box with an inset
  `pill-edge` ring, 8 in top and foot (14 left, 8 right), a 16px `ash` eye, `viewOnlyLine` 13/18 `fog` and a secondary sm
  **Request edit access** at its end (asks the owner; asked, the line says so and the button goes); its empty chat says
  "No messages yet"): 360px (320 under 1280
  of window) until its left edge is dragged (a **Resize handle**: 300 to 640, at most half the window), transparent on the canvas beside the preview's inset panel, no edge, no rules. Fewer boxes, more depth:
  the user's bubble is a `bg-pill` pill with an inset `pill-edge` (radius 18, 14/20 `paper`, 14 × 10 in), Claude's
  reply 14/22 `mist`, turns 24 apart; an address in the user's own words (`linkParts`) is a real link, underlined
  (`decoration-ash`, 2 under, the text's own colour, the line the text's colour on hover), shown whole when it's 36
  characters or fewer, else without "https://" and "www." and past 36 its start and end around an ellipsis
  (`shortLink`), the whole address its title; it wraps as one piece, Enter or a press opens it in the default browser
  (`openLink`), and Claude's own replies still show links without following them; cards (the direction, the page plan, the matches card, the not-installed note)
  are `bg-app-panel` `rounded-panel` (16) with `shadow-card-soft` and no border; chips, suggestions and next-step
  choices are pills (`bg-pill`, `pill-edge`, `pill-hover`); the empty state's title is `text-title`, its line 14/20.
  Content is top-aligned. **Header** 48px (no rule, 12px in on the left, 8 on the right, 4px gaps): the **chat tabs**
  (see Chat tabs; "Claude" stays its heading for screen readers only), then, while a theme match runs or needs a look, the **matches chip** (26 tall, 10px sides,
  `rounded-full bg-pill` with its edge, a 12px `fog` palette glyph 6px before 12/16 `mist` "Restyling 2 · 1 needs attention";
  hover `bg-hover text-paper`; fades in; under a 520px header it shows the counts alone, how many restyle and, after an
  `attention` triangle, how many need a look, with the words its Tooltip and name, so the tabs keep theirs) that scrolls
  the latest matches card into view (no model chip: each turn's
  footer names its model), and at the right **New chat**, an `sm` `IconButton`
  (16px message-edit glyph, a bubble with a pen, its name as a Tooltip under it, off while the tab in view runs or is empty) that forgets the tab in view's conversation: its session, its list and its chat history (the other tabs' stay). **Conversation**: scrolls, 16px in, 20px between turns,
  following what's new unless the operator has scrolled more than 40px up. **A turn**: the prompt right-aligned, at most
  85% wide, 13/18 `paper` on `bg-chat-bubble rounded-lg` (10px × 8px), the section it was about above it (12px
  crosshair + name, 12/16 `fog`, 4px gap; an area's message has its caption there instead, the 12px area glyph and
  "Area · Hero 05", "· no screenshot" when none went, and its bubble shows only the words typed; a thumbnail under a
  bubble is a button, `cursor-zoom-in`, opening the image at full size: centred over a `bg-scrim backdrop-blur-scrim`
  window 48px in, `rounded-card shadow-dialog` with a 1px `white/10` inset outline, a 32px `bg-popover` Close at the top
  right; the scrim, Escape or Close shut it; a send still running when the project opens (it went on while the project
  was closed) is a turn like one sent here, its steps from its start, the status tray and Stop with it; a message read
  back from the chat history loads its images from the running
  preview, and while the preview is down each is a 28px `bg-pill` chip with its 12px gallery glyph and its name, 12/16
  `fog`, truncating at 160); the conversation comes back as it was when the project opens again (the chat history), a
  send that was stopped or cut off ending as stopped; 12px under it Claude's side, full width, its parts in order 8px apart:
  - **Waiting** (another run on the same files): "Waiting for Claude to finish a run on the same files…" ("2 runs",
    "Waiting for a free slot: 3 theme matches are running…", "Waiting for a free slot: 3 chats are running in this
    project…") 12/16 in `chat-shimmer`.
  - **Thinking**: a 20px header. Open: a 6px `fog` dot breathing (`animate-quiet-pulse`: opacity .35 to 1 and scale .8
    to 1 over 1.6s; still with reduced motion), then "Thinking" in `chat-shimmer` (`fog` with a 45% valley sweeping
    through in 2.25s, held at both ends, drawn 30 times a second along its curve) and, from 1s, the seconds 12/16 `fog` tabular, 6px apart; the counter stops
    the moment the turn settles. A working turn with nothing yet shows
    this header alone, so there's never a dead gap. Closed: a button "Thought" 12/16 `mist` (`paper` on hover) "for 6s"
    `fog`, 4px apart, and a 12px `fog` chevron (down folded, up open; 240ms). Body 4px under: the thinking 12/18 `fog`,
    wrapping, in a box that grows to 160px; past that, while open, the newest line sits 16px above the bottom behind
    16px top and bottom fades, and each delta fades in (240ms). 360ms after it closes it folds (grid rows to 0fr,
    320ms); reopened it scrolls with no bar and its edges fade only where there's more.
  - **Tool step**, a 28px row that fades in as it arrives, 6px gaps: a 16px `fog` glyph (the pen for edits and writes, a page for reads, the lens for
    searches; for the app tools the top bar's own brief, palette and sections glyphs, and a plus for an add or an
    install, the page glyph for a preview check, a small chart for reading the analytics, GitHub's own mark for a push,
    "Pushed the site to GitHub"); the verb 12/16 `mist`, present while it runs ("Reading", "Editing",
    "Writing", "Searching", "Adding", "Saving", "Checking"), past once done ("Read", "Edited", "Wrote", "Searched",
    "Added", "Saved", "Checked"), bare when it failed or was
    refused ("Edit"); an app tool's target is what it changed in sans ("the brief", "Hero 05"; never a bare verb: with no
    summary it's the tool's own target, "Read the page", "Checked the preview", "Searched the project"); a file the
    founder knows by what it is reads as that, in sans (`fileNoun`, only for a section the site has: its own file as the
    section, "Edited Hero 05", "Edited the Pricing section", never "the Privacy Section section"; a file under its ui/
    folder "a helper for Hero 05"; an OriginKit component's "the Logo Marquee component"; app/site.css "the site's
    styles"), its path mono `fog` fading in after it on hover; a build's commands "Ran node avatars.mjs" (the script
    glyph; consecutive ones "Ran 4 commands", the commands on hover) and skills "Loaded design-taste-frontend"; any other file's name mono 12/16 `paper` (a search's "for
    “Headline”" in sans), truncating, its folder mono `fog` fading in after it on hover (160ms); a theme match's card
    keeps file names (it is one section already); at the right the status: the Spinner while it runs, then
    a 12px `fog` check that draws itself (stroke-dashoffset, 360ms), a 12px ✕ in `destructive` when it failed, or "Not
    allowed" 12/16 `ash` when the app refused it, with the reason on a line under it (12/16 `ash`, 22px in, 6px below).
    **More than three** consecutive rows fold, once Claude has moved past them (a new part, or the turn settled), into
    one 28px button that fades in: up to three stacked glyph tiles (20px `bg-onyx`, radius 6, a 12px `fog` glyph, a
    1.5px `sidebar` ring, 4px overlap), "Used 6 tools" 12/16 `mist` then " · 1 failed", " · 1 not allowed", " · 1.8s"
    in `fog`, and a 12px chevron; it opens the rows (grid rows, 320ms). While Claude is still on them every row shows.
    **Rows group** (`stepRows`): consecutive reads are one row, "Read 3 files" (the files' names fading in on hover),
    and consecutive edits of one section, component or file are one, "Edited Hero 05 ×3" (the count in `fog`, always
    shown: a name too long for the row ends in an ellipsis before it, and the folder on hover gives way first), a
    section's helpers in a row of their own ("Wrote a helper for the Footer section"); a step
    that failed or was refused keeps its own row and reason. Claude's todo list (TodoWrite) is never a row, nor in the
    status tray.
  - **Done list**, under a finished turn's reply (fading in): "Done" 12/16 `fog`, then a 24px row per change, a 12px
    `success` check and the change 13/18 `mist` in the founder's words (`changesOf`: each section, component, page or
    the site's styles once, "Edited Hero 05", "Wrote mia.svg", "Added the About page", "Saved the brief"; a file's verb
    is its step's, and only the project's own files count, never a standalone build's scratch page), the first five then
    "and 2 more" 12/16 `fog`. Sections the turn put on the page are in its page plan instead; none for a turn that changed
    nothing.
  - **What survived**, under a failed or stopped turn's note: one 12/16 `fog` line (`survivedLine`), "Done before it
    stopped: edited Hero 05 and added the About page.", or "Nothing on the page changed."; none for a failure that never
    ran (Claude Code missing, a refused image).
  - **Queued message**, a message sent while Claude works (the composer's Send, or an area's or the Select bar's Queue):
    at the conversation's end, after the running turn, in the order sent (queue.ts), each the sent bubble's shape
    right-aligned (85% at most), its attachments over it as a sent one's, the words 14/20 `fog` in a 1px dashed
    `pill-edge` outline with no fill (13×9 inside, so it's the sent bubble's size). Under it, right-aligned and always
    shown, a 28px row: **Send now** (a quiet `sm` Button, the 12px up arrow; stops the running send and this one goes
    first as soon as it has ended, the others after it), **Edit** (the pencil, an IconButton: out of the queue and back
    in the composer, focused, its words after what's already typed there with a blank line between, never over it, its
    attachments added; an area's message comes back as its words and screenshot) and **Remove** (✕, no confirm). When
    the run ends the first one goes on its own. No pill over the composer.
    **A finished turn folds its process** (`foldedProcess`: its thinking, tool steps, skills and scripts and the words
    it said on the way; never its last reply, a fix line, attention, a notice, an approval or what it made: the
    direction, picks, plan, inspiration) into one 28px row where the first of them was: "Worked for 16s · 5 steps" (every duration the panel shows, this one,
    a step's, the footer's, "Thought for" and the live Thinking counter, is in seconds under a minute and in minutes from
    one on, "16m 17s", "2m", past an hour "1h 5m": `seconds` / `secondsText` in chat.ts)
    12/16 `fog` tabular (`mist` on hover) and a 12px chevron, which opens them in place (`turn-process`). A stopped or
    failed turn keeps everything shown. **Checked the preview** has its own glyph (lucide `eye`), not the read page's.
  - **Reply**: 13/20 `mist`, streamed and rendered as Markdown (`Markdown`, a small subset; raw HTML stays text):
    blocks 8px apart; bold `font-medium paper`; italics; headings a `font-medium paper` line; lists with `fog` markers
    (16px in, 2px apart); a quote 10px in behind a 2px `smoke` rule in `fog`; code spans mono 12/18 `paper` on
    `bg-obsidian` (4px sides, radius 4), except a section's own file path (see **Section mention in a reply**); code blocks mono 12/18 `mist` on `bg-card border-smoke rounded-lg` (9px × 7px
    in, scrolling sideways); tables 12/16 with `border` rules under each row; a link is its text `paper` with an `ash`
    underline and the URL as its title, never followed. While it is the newest part of a working turn a 6×14 `paper`
    caret block sits 2px after the last word, solid; it goes when anything else comes.
  - **Section mention in a reply**: a code span that is the file of a section on the site
    (`components/originkit/<slug>.tsx` or `.css`) is drawn as that section's @ mention instead: a 20px tag, `pill-hover`,
    8px corners, 5px in on the left and 7 on the right, the 12px `rows-3` glyph in `fog`, 4px, the section's name in
    `paper` at the reply's own size, cut with an ellipsis only when wider than the reply. The path is its information
    tooltip. It isn't pressable and has no hover fill. A helper's, a component's, any other file's and a path with a line
    number stay code.
  - **Preview check**, when the check after a run that edited files found the page broken, the header of Claude's
    second go (fading in): "Fixing a preview error…" 12/16 in `chat-shimmer` with Next's error under the shared `Details`
    (Show details, collapsed), while the follow-up run goes (its steps and reply follow in the turn as their own parts); then the line
    alone in `fog`: a drawn `success` check + "Fixed a preview error", or "Tried to fix a preview error" when the
    needs-attention box follows ("Couldn't fix a preview error" for a run cut off with no box). A failure is said once:
    the box is the statement, the header only says what Claude did. A check that passed shows nothing.
  - **Needs attention**, last in a turn whose fix didn't take: `bg-attention-wash rounded-lg`, 10px in, fading in: a
    12px triangle + one sentence, "The preview still shows an error." 13/18 `attention` (6px gap), then 10px down
    **Ask Claude to fix** (a secondary `sm` Button with a 14px `fog` sparkle) that puts "The preview still fails with:
    … Fix it, then check the preview." in the composer, and under it the error in the shared `Details` ("Show
    details", the mono box with Copy).
  - **Question card** (Claude's ask_operator, the last turn done, nothing running, not skipped; redrawn 1 Dec 2026, the
    owner's reference): takes the composer's place, its box morphing (height glides 320ms `ease-out-soft`, the new content
    fades in; clipped only while it moves), the conversation's foot following it so what was said last stays in view. The
    composer's own surface, radius 12, 16 in: a 28 header (a 28px `home-warning-wash` tile, radius 8, with a 16px
    `home-warning` question bubble, what waits on the operator; 10; "Question", "Questions" when there are more, 15/20
    medium `home-fg-1`; with more, at the right, "1 of 3" 12/16 `home-fg-3` tabular and a 16px ring filled that far);
    14 under it the question 15/20 `home-fg-1`, 4 under that its why 13.5/18 `home-fg-3`; 10 under, rows 2 apart, reaching
    8 past the words each side, radius 8, 7 / 8 in (`home-3` hovered, picked `home-4`): a 24px letter tile (radius 4,
    `home-3` with `shadow-edge-overlay`, 12/16 `home-fg-3`; picked `home-fg-1` under `home-0`) on the words' own left line,
    12, the title 13.5/20 `home-fg-1`, wrapping, over its detail 12/16 `home-fg-3`; taller than 360 (or 45% of the window)
    they scroll. The recommendation (A) starts picked. The last row is "Something else" in `home-fg-3`, which becomes a text
    field when picked. 14 under, right-aligned: Skip and Next (secondary and primary **Button**, Next with ⌘ ↵ as
    **Kbd** caps, off while there's nothing to send). Keys: a letter picks, ↑/↓ move, Enter or ⌘↵ sends the pick as the
    next turn, Escape skips back to the composer (focused). Up to three questions come in the one card, one at a time, each
    question's content fading in (`animate-fade-in`), Back (as Skip) from the second, Next going on and, on the last,
    sending every answer as one message (`combineAnswers`: "My answers:" and a line per question). An **interpretation**
    option (a creative reading of the brief) adds under its detail its swatches (14px circles overlapping 3px, each
    ringed 1.5px in the card's colour, background first) and its type pairing 12/16 `home-fg-3`.
  - **Page card** (an imported codebase's Rename and Delete page; `chat/PageCard.tsx` on `chat/CardShell.tsx`, the question
    card's own shell; the owner's call, 1 Dec 2026, in place of a dialog over the window, since Claude or ChatGPT makes the
    change there): in the shown chat's composer's place, morphing as the question card does, over an open question, which
    comes back after. Rename: a 28px `home-4` tile with a pencil, "Rename page", what it asks and who makes the change
    ("Claude changes it…" or "ChatGPT…", the model menu's, ", after the message it's on" while it's busy), then Title and
    Address, each a labelled **Input** 12 apart (the title focused and selected; the address follows it until it's typed in),
    Cancel and Save (⌘ ↵; off, with why, until something changes). Delete: a `home-danger-wash` tile with a bin, the
    question, what goes, Cancel (focused, so a stray Enter deletes nothing) and the coral Delete page. Enter or ⌘↵ does it,
    Escape goes back to the composer, focused. It stays about its page while the operator goes to another, and goes with a
    page that's gone; opened from the full preview or with the chat put away, it shows the chat. A site's Rename and Delete,
    which the app makes itself, keep their dialogs.
  - **Plan card** (Plan mode's propose_plan, in the turn after its reply): `bg-app-panel` `rounded-panel` (16) with
    `shadow-card-soft`, 14px in, 12 between parts: "Plan · 6 sections" (12/16, "Plan" medium `mist`, the count `fog`
    tabular; "2 pages · 9 sections" with more pages), the idea 14/20 `paper`; each page (its title 12/16 medium `mist`
    when there are several) its sections numbered "01" 11/16 `ash` tabular, the name 13/18 `paper`, what it says 12/16
    `mist`, its visual idea 12/16 `fog`; the direction as 16px swatches with the type pairing `mist` and the mood `fog`;
    "Components …" and "Open …" lines 12/16 `fog` with their label `mist`; then, while it's the last turn and nothing
    runs, **Build this** (primary `sm`: sends the plan as a Build turn) and
    **Change** (secondary `sm`: focuses the composer).
  - **Choices** (Claude's suggest_next_steps), under the reply of the last turn once it is done and
    while nothing runs: "Next" in `fog`, then a button per option 6px apart, the
    empty state's suggestion style (`rounded-[10px] border-chat-prompt-edge bg-chat-prompt`, 11px × 9px in, `hover:bg-hover`):
    its title 13/18 `chat-prompt-ink`, its line 12/16 `fog` 2px under. A press sends the option's prompt as a new turn;
    they leave with it.
  - (Theme matches' progress also shows outside the panel: the status bar's Claude segment says "restyling Pricing 04"
    with its clock, and the preview veils each section being restyled: a neutral `rgba(128,128,128,.16)` wash with a 2px
    blur (saturate .6) over the section, a light band (`white/30` at the middle of a 105° gradient) sweeping across it
    every 1.6s (ease-out-soft; still under reduced motion), and a graphite pill (`rgba(24,24,27,.88)`, a 1px `white/12`
    edge, a soft shadow) 20/24 `#fafafa` with a pulsing 10px dot, its words kept ("Restyling to your theme…", "Waiting
    to restyle…"; "Updating…" over a section whose file the running chat send has written, from its first write to the
    send's end), held in sight within the section as it scrolls. Drawn in the site's page, so it brings its own
    colours, neutral so it reads on any theme.)
  - **Preview check**, when the check after a run that edited files found the page broken: "The preview showed an
    error; Claude is fixing it…" 12/16 in `chat-shimmer` over Next's error, mono 12/16 `mist` (4px apart), while the
    follow-up run goes (its steps and reply follow in the turn as their own parts); then the line alone in `fog`:
    "The preview showed an error; Claude fixed it." or "…; Claude tried to fix it.". A check that passed shows nothing.
  - **Needs attention**, last in a turn whose fix didn't take: `bg-attention-wash rounded-lg`, 10px in: a 12px
    triangle + "The preview still shows an error." 12/16 `attention` (6px gap), 6px under it the error mono 12/18
    `mist`, then 10px down a quiet **Ask Claude to fix it** (26 tall, `bg-white/3 border-white/8`, 9px sides, 12/16
    `bone`) that puts "The preview still fails with: … Fix it, then check the preview." in the composer.
  - **Footer** (the reply's actions, a `toolbar` "Reply actions"; the owner's message-actions reference, 27 Nov 2026),
    once the turn settles: 28 tall, fading in (240ms), its icons quiet `IconButton`s 28px apart, each keeping a 32px hit
    area (`after:` insets), the `fog` outline glyphs sized to read as one size (the arrows 18px, Copy 15px, Review 16px:
    the set's shapes fill their grid unevenly), at rest `ash` → `paper` on the round `bg-hover` fill; the row 6px out to the left so
    the first glyph lines up with the text), each naming itself in its tooltip, Left / Right / Home / End moving along it. The last turn's is always
    shown; an earlier one's is at 0 and comes in while the turn is hovered or holds focus (160ms, no layout shift: the
    row keeps its height). In order: on the last turn **Revert**, the project's Undo (lucide `undo-2`, "Revert
    the last change" on hover: plain words, never the version's label, "Claude:" or the asker's words, the owner's
    call, 28 Nov 2026), always there, held and faded (`revertBlocker`: "Nothing to revert", "Reverting…" with the
    Spinner in its place, "Claude is still working"; arrows still reach it held); ⌘⇧Z puts a revert back; **Copy** (copies the reply's text parts, blank lines between; the
    glyph crossfades to a check, opacity and scale from 0.6 in 160ms, for 1.6s, its tooltip "Copied", and an
    `aria-live` region says "Copied"); **Review changes**; and **Try variations** (lucide `gallery-horizontal-end` at 16, takes side by side;
    only on the last turn that changed the page; its own icon since 27 Nov 2026, the owner's call, in place of a ···
    menu that held only it). Then 12/16 `fog`
    tabular "7.4s", the time alone (the owner's call, 30 Nov 2026: a model's id means nothing to a designer; the list's
    name for the run's model, else its id, is its tooltip) or "Stopped" (no Show in preview: removed 24 Nov 2026). No stage dots in the footer: they're the status tray's while
    a run works. The operator's message: the section it was about over it as a sm neutral `Badge` with the 12px
    crosshair; under the bubble, on its hover or focus inside it, a 28px row: the time it was sent 12/16 `fog` tabular
    ("4:56 pm"), **Copy message** and, on the last message (the operator's own, done, nothing running; one that failed
    or stopped has Try again), **Rewind** (lucide `redo-2` at 18, "Run this message again"): its turn's changes
    reverted first when they're what Undo takes back next (`isNextUndo`, `ProjectUndo.revertTurn`), then the message
    sent again as it was, attachments and all (Try again's path). A stopped
    last turn makes the empty composer's round button **Continue** (white, the play glyph; the mic stays out until
    something is typed), as the turn's own Continue does. A failure is a 13/18
    `destructive` line above it, except Claude Code not installed: the calm `bg-obsidian rounded-lg` note (10px × 8px
    in): "Claude Code isn't installed on this Mac yet." 13/18 `mist`, 8px under it a quiet **Set up Claude Code** (26
    tall) that opens the Claude Code account popover, and "or run `claude` in Terminal" 12/16 `fog` (`claude` mono
    `paper`) beside it.
  What was attached sits over the prompt bubble, right-aligned: the images first, 6px apart, each at its own shape
  (up to 200 tall and 240 wide alone, 120 × 160 when several share the row; an SVG, which may say only its viewBox and
  so has no size of its own, 120 tall alone and 96 in a row, its width from its shape; radius 16, an inset `white/8` ring and
  `shadow-card-soft`, its file name as alt and title; a press opens it full size; one that doesn't load shows its name
  as a chip instead of an empty frame), then the documents, the inspiration links and the references as 20-tall `bg-obsidian` pills, 8px sides, a 12px `fog` kind glyph (a 2 × 2 grid for a component, the
  sections glyph for a section, a globe for a link) 4px before the name 12/16 `mist`. A link's name is its host without
  "www." (`linkHost`), the whole address its tooltip; it's a button (`hover` the name `paper`, the global focus
  outline) that opens the address in the default browser (`openLink`). The
  links are those the send took (pasted and typed alike; the composer's link chips are the same, each once, and a ×
  takes one off the inspiration while its words stay in the text, `draftLinks`): a pasted address goes into the text as
  pasted and becomes a chip too, on a live turn, a queued message, a Try again, Home's first message and a turn read
  back from the chat history (`ChatRecord.links`) alike. In the box an address typed or pasted is underlined as it is
  in the bubble (ComposerField's `links`: the dictation copy's overlay, so the caret and layout don't move).
  **Tags stay tags once sent** (2 Dec 2026): in the bubble's words each mention is drawn as it was in the box (`SentTag`:
  the 12px glyph 5 in, 3.5 to the name, 7 after it, on `pill-hover`, `rounded-control`, 21 tall on the words' line, one
  line, cut with an ellipsis if the bubble is narrower; a canvas item's says its own name, so the message says which, and
  shows its picture alone when pointed at), never `@` and a name. A canvas item or catalog entry tagged in the words has no chip over the bubble as well; one attached without a
  tag keeps its chip. A message is kept as words, so tags are read back from them (mentions.ts `sentParts`); Copy message
  and the chat tab's name give each tag by its name alone.
  **Dropping files** (`FileDropLayer`, chat/attachments.tsx): while files are dragged over the panel, a layer 8px in
  from its edges covers it (radius 20, a 1px dashed `chat-drop-edge` border on `bg-chat-drop`, letting no pointer events
  through): centred, 6px apart, a 20px `paper` plus, "Drop files to attach" 13/18 `paper` and "Images, PDFs and text
  files" 12/16 `fog`. A drop attaches them like the button and puts focus in the box; text or links dragged over show
  nothing.
  **Design process** (a build's pipeline, `chat/Design.tsx`; the steps carry contracts' `ToolDetail` and chat.ts's
  `blocksOf` gathers each kind where it first appears, fading in): **Skills** a row of 24-tall `bg-obsidian` chips (a
  12px `fog` skill glyph, the name 12/16 `mist`, design-taste-frontend said "taste") after "Skills" 12/16 `fog`
  ("Loading skills" in `chat-shimmer` while one loads). **Scripts** one quiet 28px row: the script glyph, "Ran taste's
  direction and layout scripts" 12/16 `mist` (`scriptsLine`; `chat-shimmer` "Running…" while one runs), "×2" `ash`, the
  status mark. **Direction** (the turn's latest set_theme: only in chat histories from before the theme was removed) a `rounded-card` card: a specimen on the direction's own
  background (its display font's "Aa" 34/36 in its text colour, a line in its text font 12/16 in its muted colour, a
  26-tall "Get started" in its accent at its radius, capped at 13), then under an inset `border` rule "Direction" `fog` +
  the preset's name or "Custom" medium `paper`, six 14px swatches with a `white/14` inset ring (background, surface,
  text, muted, accent, second accent; each named in its tooltip with its hex), "Fraunces headings · Inter text · radius
  10" 12/16 `fog`, and the idea behind it in Claude's words, quoted, 13/18 `mist` (`directionIdea`: the first sentence of
  the text just before the set_theme). Fonts are drawn in their own family with their kind as the fallback (the chrome
  loads no Google Fonts). **Component picks** "Looked for <need> · <section>" (the component glyph, the need `paper`)
  over the posters viewed after it as a two-column gallery 22px in (16:10, radius 8, a 1px `border` edge; the one the
  turn then installed or added has a 1.5px `paper` edge, an 18px round `primary` check and "· picked"; the others go to
  45% once there is one). **Page plan** a `rounded-card` card, "Page plan" 12/16 `fog`, then a 28px row per section as
  Claude put it on: a 16px node on a 1px `white/12` rail (`success` with a drawn check once a passing check_preview came
  after it, the Spinner while it goes on, else an `ash` ring), "Hero" 13/18 medium `paper` + " · custom" or " · Bento
  04" `fog` (`planLabel`). A design step that failed stays an ordinary row, with its reason.
  **What Claude looked at** (a capture_preview step, `ToolStepRow`): under its 28px row ("Looked at Ghost Fibers") a
  200-wide thumbnail of the capture's first screen 22px in, radius 8, a `rule` inset line, which opens every screen it
  took in the **image viewer** at full quality (`LookViewer`: read from this Mac by `chat.look`, the thumbnail standing in
  with a Spinner until they come, and staying when they aren't here); when it was a canvas design its name is underlined (`rule`, `paper` on hover) and a press opens
  the Canvas on it, selected and zoomed to. A finished turn's folded process keeps its last two such steps in view
  under "Worked for 4.2s · 2 steps" (`looksOf`).
  **Image viewer** (`chat/ImageViewer.tsx`'s `PictureViewer`): every picture in the chat opens in it: a message's images,
  the composer's attached images (a press on a chip's thumbnail), what Claude looked at, an Inspired by site's first
  screen and the components Claude viewed (`PosterViewer`, the poster's other name when the first doesn't load). The
  app's Dialog, bare and centred, with the app showing around it (`viewerRoom`: about 8% of the window clear on every side, 64px at least at the sides, 56 at the top and foot): one picture fits
  the window and is scaled up to twice its own pixels at most; a capture's screens stack top to bottom at one width
  (1.5 times the page's width at most, since they hold twice its pixels) and scroll (`pictureWidth`, images.ts). Each
  is hidden until measured, so it never flashes at its own size. It has no surface of its own (`Dialog surface={false}`): Copy image (one
  picture; the Spinner in its place until the sharp copy comes) and Close are in its outline's tab, over the picture's top
  right ("Outline tab"), a capture's screens scrolling under it; a picture that can't load says so in a 160 × 120 `home-1` box with
  Close alone. The scrim or Escape shut it too.
  **Inspired by** (the `Inspiration` of a send that carried inspiration links, where it came, before the run's first
  step): "Inspired by" 12/16 `fog`, then the sites as captured in three columns 8px apart, each a 16:10 thumbnail
  (radius 8, `bg-onyx` under it, `shadow-card-soft`, `object-cover` from the top: the site's first screen) over its
  short name 12/16 `mist` truncating (`siteName`: the title before " - ", " | ", " – ", else the slug; the whole title
  its tooltip), then, when any site's page was read, a 24-tall "What Claude read" toggle (12/16 `fog`, `paper` on
  hover, a 12px chevron that turns) folding open a list 10 apart of the sites' specs (`readSites`), each a radius-8
  `bg-onyx` block 10 in: its short name 12/16 `mist`, its palette as up to six 16px radius-4 swatches 4 apart in the
  site's own colours (inline, the one place a chrome surface shows foreign colours; an `overlay-edge` inset edge, the hex
  as tooltip), "Fonts" 12/16 `ash` before the families in `fog`, and up to three "Motion" lines (`ash` then the move in
  `fog`); and under them each link that couldn't be loaded in 12/16 `attention`: "Couldn't load example.com, so
  Claude went on without it." Nothing shows when there's neither.
  **Theme matches** keep their place in the conversation in time order (`timeline` in chat.ts): the matches that started
  between two turns share one card (`MatchesCard`), and a section shows once, in the card of its latest match. **While
  any of a card's matches runs it is on the prompt input's tab** over the box, not in the conversation (the owner's call,
  2 Dec 2026), as one row ("Restyling on the tab"). Settled, it goes back to its place in the conversation; with no
  composer to carry the tab (a viewer's chat, Claude's question or card in its place) it stays there. The card:
  `rounded-card` with a 1px `border` edge (its rows' hover clipped to it), 6px top and bottom, fading in, "Restyling sections to the theme" 12/16 `fog`
  (12px in, 4 over and under), then a 28px row per section (fading in as it arrives): a 14px slot holding the Spinner while it runs, a `success` check that draws itself
  (`animate-chat-check`) once done, a 12px triangle when it needs attention, the palette glyph otherwise; the name
  13/16 `mist` with a note ("· waiting", "· second pass", "· 2 problems", "· couldn't match"); at the right its time
  mono 12/16 `ash` (live while running, the run's duration once done). A needs-attention row is in `attention`, a
  failed one `destructive`. Rows hover `bg-hover`; a click opens what that match did under it (grid rows, 320ms
  `ease-out-soft`, 34px in): the waiting line in `chat-shimmer` while queued; one tool-step row per edited file in the
  order first touched (its latest edit's verb and status, then " ×8" in `fog` when it took several; reads and searches
  left out); while the second pass runs "The check found 1 problem; Claude is fixing it…" 12/16 `fog` over the
  problems, each mono 12/16 `mist` 4px apart (needing attention: "Still 1 problem after a second pass." in `attention`,
  the same list, and Ask Claude to fix under it, which puts "Hero 05 still has a problem after its restyle: … Fix it
  with the theme's ok- utilities, then check the preview." in the composer); then "Done in 18s" 12/16 `fog` (", after fixing 1 problem
  the check found", "Not compiled, the preview wasn't running" after it when so; an error the page shows in another
  section's file under it) or the failure 12/16 `destructive`. New chat clears finished matches with the conversation.
  **Empty** (no turns and no matches; `chat/EmptyChat.tsx`, the owner's call, 1 Dec 2026, after Linear's): centred across the
  conversation and below its middle, toward the composer (two parts of the spare room over it, one under): a **field of flames**, 7 by 3 and 24 apart (164 × 68), the 20px flame lit in the middle of its
  last row and the rest 14px `home-fg-4`, fainter the further from it (0.2 to nothing), coming in outward from it (500ms
  each, 90ms a step; a transition, none under reduced motion); 16 under it "What should change?" 15/20 medium
  `home-fg-1`, 4 under that a 13.5/20 `home-fg-3` line ("Ask for any change to the page.", or "Claude will work on Hero
  05."), both balanced; 16 under, up to three **suggestions**, centred and wrapping, 6 apart: 32 tall, radius 8, `home-2`
  with no line (`home-3` hovered, 0.98 pressed), 10 / 12 sides, a 14px `home-fg-2` glyph, 7, then 13.5/18 words: the first
  in `home-fg-1`, the rest `home-fg-3` (hovered, the glyph `home-fg-1` and the rest `home-fg-2`). Labels are short enough for two
  in a row; a press puts its whole prompt in the composer and focuses it, sending nothing. With a section picked: Tighten
  copy ("Tighten this section's copy"), Fix mobile ("Make it work better on mobile"), Make 3 variations ("Make 3
  variations of this section"); without: Rewrite the hero ("Rewrite the hero for the brief"), Fix mobile ("Fix what breaks
  on mobile"), Make 3 variations ("Make 3 variations of the hero"); a codebase: Explain the code, Fix mobile, Redesign
  this page ("Redesign this page so it looks distinctive and premium. Keep what it says and does."). A viewer's is the same with no suggestions ("No messages yet"). Too short a column scrolls. e2e chat-empty.
  **Over the Canvas** (a site's; the owner's call, 30 Nov 2026) it asks "What should we try?"
  over "Variations go on the canvas, right beside the original.", offering Make 3 variations ("Make 3
  variations of the hero"), Show pages ("Lay out every page side by side") and Make a playground ("Make a playground of the
  hero"), or with something attached Make 3 variations ("… of this"), Try another ("Try a different version of this") and
  Make a playground ("… of this"); the empty box says "Describe a design for the
  canvas". Once the conversation has started, with a page frame or design attached, nothing typed and nothing running,
  two buttons sit 8 above the composer, 6 apart, 12 in (30 tall, radius 6, `home-1`, `shadow-edge`, 13.5/18, `home-3`
  hovered): **Make 3 variations** and **Make a playground**, each putting its words in the box. With two designs or
  more attached, **Combine these** takes both places (and the suggestions' when the conversation is empty), putting
  "Combine these: the headline from Calm, everything else from Bold" there to edit.
  **Variations** (the owner's call, 30 Nov 2026): asking for them opens the Canvas as the request starts and zooms to
  the new designs, selecting none; a design's file reads as the design ("Designing Bold"), and the status bar says
  "working on the canvas" while the Canvas is in view.
  **Composer** (12px in, inset `border` rule over it), on the shared **Composer** shell (see Composer): the
  **selection** as a section's tag at the start
  of the text (the @ mention's tag, see Composer), then as chips over the text the **references** (catalog entries
  attached with the OriginKit
  picker), the **images** and the **documents** (the attach button, a paste into the box, or a drop on the panel; in
  one "Attached" list that flows with the line): the 28×20 thumbnail (a reference's poster, without one the name's two
  letters 9/12 medium `fog`; an image itself; a document's 14px `fog` page glyph, its kind and size in the name's
  title), the name 12/16 `paper` truncating at 132, a 20px round remove button ("Remove <name>").
  The field grows to 8 lines; Enter sends, Shift + Enter a new line (said in its `aria-describedby`, not on screen).
  Files it can't take (an image not PNG, JPEG, WebP, GIF or SVG or over 8 MB, a PDF over 10 MB, a text file over 1 MB, any
  other kind of file, past six images, four documents or 48 MB in all) are rows on the tab over the box, until the next
  attach or send. With attachments and an
  empty field the placeholder reads "What should Claude do with these?"; Send waits while files are still being read.
  The row: the **+**, **Add from OriginKit** and the **mode picker** ("Add menu"; usable while a run goes), the +'s Add
  assets opening the file picker for images (PNG, JPEG, WebP, GIF, SVG: the owner's call, 2 Dec 2026, as logos come as SVG) and documents (PDF, text, Markdown, CSV), several at once, then the **model picker**'s button (see "Model picker"; `ash` and inert while a run goes), and at the right
  the shell's **Send**, which is **Stop** while a run goes and the box is empty, **Queue** with words: what's sent then waits as the
  pill under the conversation and goes when the run ends, one at a time (a second keeps its draft).
  The panel's composer wears Home's prompt box's surface, the same ComposerShell. With a `place` the box's first line
  is it: a 12px folder glyph and the project's name and page, 12/16 `ash`, 6px over the text.
  **Status tray** (`chat/StatusTray.tsx`, adapted from baton's status card, MIT, same owner): while a send runs it is a
  row on the tab over the box ("Tab row and its card"), sliding up with the tab as it comes, and lingers 200ms drawing
  the run that ended. Working: the Spinner in `agent` (Claude's colour, the flame's amber #ffad2f), what Claude is doing
  in `chat-shimmer` (the server's stage, else `activityOf`: "Setting the direction", "Looking for components", "Writing
  the hero", "Checking the preview", "Writing the reply"…) and the run's clock. Waiting its turn: a clock. A founder's
  tool asking first: an `attention` hand, "Linear needs your OK". Its card: the stages reached, 24px lines each (a
  `circle-check`, or the Spinner and "now" on the one it's in), headed by the step with "This step 0:12, whole run 1:35"
  or "3 stages so far"; while a tool asks, "What needs your OK", the App and the Tool, and "Answer in the chat above.
  The run waits until you do." No card while it waits its turn or before the first stage. No list of steps: the turn in
  the chat lists them as they go.
  **Progress** (pure parts in `progress.ts`): a turn's stages come only from what happened in it
  (`stagesOf`): Understanding the brief (set_brief), Inspecting the project (get_page, Read, Glob, Grep), Planning the
  page (design skills and scripts, a question, page and section moves), Selecting library components (search_catalog,
  find_components, view_component, add_component), Building sections (a section added, a section file written, the
  server's "Building the page"), Applying styling (set_theme, CSS edits), Adding interactions (script edits, the
  component pass), Validating responsiveness (check_preview, capture_preview, the preview checks), Completing (Done). A
  stage appears once its first event came; one never reached is left out, never greyed in advance. While the run goes
  they're in the status tray's card. A finished turn has **Details** (12/16
  `fog`, `paper` on hover, a 12px chevron turning 90°), which opens under the footer (grid rows, 200ms; collapsed by
  default, `aria-expanded`) a box like Details' (`bg-background`, `publish-card-edge`, radius 10, 10 × 8 in, at most
  280 tall, scrolling): Stages (names joined by →), Tool calls (each: ✓ `success` / ✕ `destructive` / ⦸ refused, the
  tool's name `paper`, what it did `fog` truncating, its time `ash` tabular), Files written and Files read (paths),
  Errors (what, then the reason: a refusal's, a failed call's, the run's), Checks (✓ or ✕ and the result), Total (time
  · cost), all mono 11/16 with 11/16 medium `fog` sans headings. **Sounds**: when a send this panel started ends while
  the window is away or after 20s, a quiet synthesized chime (Web Audio, no files): a soft two-note rise for success,
  one low note for a failure, a gentle double tap when the page still needs attention; none for a stopped run or the
  chat history. The visuals say the same either way.
  **Model picker** (`ModelMenu.tsx`'s button, `ModelPopover.tsx`; the builder prototype's `ModelPicker`, the owner's
  call, 30 Nov 2026; every prompt input's, in Home's look): 380 wide (the window less 16 at most), 8 under its button
  (over it with no room below), right edges level, kept 8 in from the window; `home-2` with a `home-line-3` ring over what's in it, radius
  12, `shadow-home-picker`, Inter 13.5/20. At its left a **rail** 44 wide (`home-0`, a `home-line-1` edge):
  30px tabs 4 apart, radius 6, **All models** (the layers glyph), **Anthropic** (Claude's orange spark) and **OpenAI**
  (the knot); the one in view `home-3` with an inset `home-line-2` edge; it opens on the chosen model's. The rest, 6 in:
  a 32 **header** 12/16 `home-fg-3`, the provider's name and **Quick Search** (a 13px magnifier; the header becomes the
  search field, and every provider's models are searched by name, each row then naming its provider, as under All
  models); the **models**, 260 tall at most, scrolling with no bar: rows 40, radius 8, 8 in, the provider's 15px mark in
  a 20 slot, 10 to the name `home-fg-1` (Claude Code's aliases, then the pinned ids; names only), a 16px radio at the
  right (a 1.5px `home-line-3` ring; chosen, `home-action` with an 8px dot, the row `home-5`; others `home-4` hovered).
  A press picks and the picker stays open. The chosen row has, before its radio, the **effort chip** (24, radius 4,
  `home-1` on `home-line-2`, 12/16: "Auto" or the level, or "Options" for a model with no levels but a switch, and a 12px
  chevron that turns down while open), opening the **effort pop-up**: 260 wide, `home-3` on `home-line-4`, radius 12,
  12 in, `shadow-home-popup`, 6 under the chip (over it with no room): "Effort **Medium**" with an **Auto** button at the
  right (pressed while the model picks its own), joined in its pill by a 13px info button whose Tooltip, on hover,
  focus or press, says "The model picks its own effort.", "Faster" and "Smarter", then the slider (a 16px `home-1` track on
  `home-line-2`, a `home-action` fill, a 6×22 `home-fg-1` thumb ringed 3 in `home-3`, a 2×6 tick per level from 5 in to
  5 in, the thumb centred on its level's tick and the fill ending under it; on Auto no
  fill or thumb), under it, on Max only, "Max uses more of your limit." in
  `home-warning` while a light passes over the fill (`animate-effort-sheen`; still with reduced motion). Under a
  `home-line-4` rule, **Thinking** for a model that can turn it off, and **Fast mode** ("Faster, costs more usage") for
  a Claude model that has it, each a row with the Switch. Along the picker's foot, over a `home-line-2` rule, the
  **usage**: "**Claude** · 45% of session · resets 9:00 PM" 12/16, or with no session given "28% of week · resets Friday" (the rail's agent, the chosen model's under All models
  or a search; "Checking usage…", "Usage unavailable" or "Not connected"), a 4px bar under it (`home-fg-1` on `home-5`,
  `home-warning` from 80%) and **Usage** (26, radius 6, `shadow-edge-overlay`), which opens Settings on Usage. While
  ChatGPT's models load, "Loading ChatGPT's models…"; when Codex lists none and it isn't connected, a row "Connect
  ChatGPT" over "Uses your ChatGPT plan, through OpenAI's Codex CLI", which closes the picker and opens ChatGPT's account
  popover; connected with none it can use, "No ChatGPT model is available to this account right now. Pick a Claude
  model." Keys: it opens on the chosen row; ↑ ↓ Home End move, Enter or Space picks, → opens its effort, ← or Escape
  goes back from it; Escape again, a press outside or the button closes the picker, focus back on the button after
  Escape. The button is the provider's mark, the model's name and a chevron (its accessible name says the effort too),
  `home-fg-2`; hovered or open, `home-fg-1` on the fill its sibling tools and the mic hover with: `home-3` in Home's
  prompt box (the prototype's), `home-4` in the panel's composer. A
  Claude model never reads as chosen while a ChatGPT one is, nor the other way; ChatGPT's models always think. With a
  ChatGPT model chosen while ChatGPT can't run, the composer has one 12/16 `fog` line under the field, the reason and a
  `mist` text button for the popover ("ChatGPT isn't connected yet. Connect ChatGPT"); Home's prompt box says it where it
  says Claude Code's. A fresh composer starts on Opus (Default stays a choice). While the model list loads the button
  shows the model name kept from last time ("Opus" on a fresh one); when it can't be read the picker offers "Default"
  alone. The choice is kept in `localStorage` (`originkit.chat-settings`); a model the list doesn't have (Opus included)
  falls back to Default, an effort the model doesn't take to Auto. The chimes' switch is in Settings. **Motion**: everything here moves on `ease-out-soft`, 160 to 460ms, transform,
  opacity or grid rows only, each with a `motion-reduce:` fallback (instant, or still); nothing animates when the
  panel mounts. The one loop, `chat-shimmer`, sweeps a background and goes plain `fog` with reduced motion.
- **Chat tabs** (drawn as "Project view, the prototype's look" says; `ClaudePanel`'s `ChatTabStrip` and `ChatTab`, pure parts in chatTabs.ts; Multi-chat in AGENTS.md):
  one tab per conversation with Claude, in the Claude panel's header where its title was, each its own conversation
  and its own run, so two tabs' sends go at once. Five at most (`MAX_CHAT_TABS`). The strip (`role="tablist"`, "Chats")
  takes the header's room left of All chats (and Hide chat), its tabs 2px apart; in equal
  columns as wide as the longest name wants. **Only as many show as can be read** (`visibleChats`; the owner's call, 1
  Dec 2026: shrunk to fit, five tabs were five faded stubs, and scrolled, the row's edges faded over the names' own
  fades): none under 90 wide, so two at the panel's own width; every chat, tab or not, is in the **All chats** menu
  (below). The tab in view always has one, and those looked at last keep theirs. Nothing
  scrolls. A **tab** is a 30px `rounded-control` box (the owner's call, 25 Nov 2026: not a pill), at most 160 wide,
  11px sides: its name 13/16 (`tabTitle`: the first message's first words, at most 24 characters cut at
  a word; "New chat" until one is sent), fading out over its last 20px when it doesn't fit, never an ellipsis
  (`ui/FadeText`, as the project tabs' names; the owner's call, 1 Dec 2026); the tab in view `home-3` `home-fg-1` with its `shadow-edge`, the
  others `home-fg-3` on a muted `home-1` fill, so each reads as a tab (the owner's call, 1 Dec 2026), `home-2` and
  `home-fg-1` on hover (120ms). Before the name, 6px apart: the 12px Spinner (`fog`) while
  its send runs or waits, or in its place the project tabs' 16px mark (`StatusMark`, 1 Dec 2026): the question mark while it asks something or waits for an OK, in view or not, else the alert or the tick
  when its send failed or ended well while another tab was in view, gone once it's shown. **Close** is a 20px ✕ (`rounded-[5px]`) (12px `fog` glyph, `hover` fill and `paper` on hover), 4px in from the tab's
  right, over the tab's end (the name fades out before it, never under it; the tab keeps its resting width, an invisible
  copy of its name sizing it, so the row never grows under the pointer) and only while the tab is
  hovered or has focus; never
  on a tab whose send runs, never on the last tab. Closing asks nothing: a tab with messages goes to the archive (its
  records and Claude session stay), an empty one just goes. After them, the **New tab** `IconButton` (sm, the 16px
  plus glyph, its name as a Tooltip under it) shows the chat nothing's been sent in when there is one (the owner's
  call, 1 Dec 2026: never two empty ones), else opens one, and focuses its composer; with five open and none empty it
  is held (`aria-disabled`, "Up to 5 chats are open at once. Close one to open another." as its tooltip). ←, →, Home and
  End move between tabs (the tab in view is the one focusable tab). Who's here on a shared project isn't in this header:
  it's on Share (Project top bar).
  At the header's right, **All chats** (an `IconButton`, a 16px chevron down; the owner's call, 1 Dec 2026: one
  button for the open chats and the history, in place of a count of the hidden ones and an archive button), with a 6px
  dot at its corner while a chat with no tab asks something (`home-warning`), failed unseen (`home-danger`), runs
  (`home-fg-2`, pulsing) or ended unseen (`home-success`), the first of these that holds. It opens a
  260-wide `Menu`: **Open**, each open chat by name, the one in view checked, its Spinner or mark at the end, a press showing it (it takes a tab); then, only once a chat has been closed (the owner's call,
  1 Dec 2026), a separator and **History**, the chats closed here, last closed first, each its name with when it was closed at the end (`versionAge`), a press reopening it as a tab, shown. A
  history row pointed at or focused swaps the age for a 24px bin (`rounded-tag`, 14px glyph, `danger-ink` on
  `danger-wash` on hover; Delete or Backspace on the row does the same), which deletes it for good after an
  `alertdialog` "Delete “<name>”?", "Its messages go for good, and Claude forgets what was said in it. The page stays
  as it is.", Cancel (quiet, focused) and **Delete chat** (danger, its Spinner while it goes). With five open no history
  row reopens (dimmed, its bin kept) and a 12/16 `attention` line under "History" says why. The archive is this Mac's
  (`originkit.chat-archive.<project id>` in localStorage); a send arriving in an archived chat (another window's)
  brings it back. The matches chip acts on the tab in view (it shows the tab with the latest matches card and scrolls to
  it). Every tab stays mounted: the one in view fills the panel under the header, the others are laid over it invisible
  and inert (their scroll kept), so a send in a tab out of view keeps streaming; a dropped file goes to the tab in view,
  and so does text from outside the panel.
- **Selection bar** (`chat/SelectionBar.tsx`, in the chat's selection popup and the preview's copy popup; the owner's reference, 30 Nov
  2026, which is why it's a pill): `DialogPopover`'s surface, fully round (18), 36 tall, 5 in, as wide as its tools. First **Ask Claude**
  (Ask ChatGPT when the chat's menu is on ChatGPT): 26 tall, fully round, the provider's 16px mark 5 in, 6 to 14/20 `home-fg-1`, 10
  after, `home-4` hovered; a 16-tall `home-line-3` rule with 4 either side; then the tools (`BarTool`: 28 × 26, a 16px glyph `home-fg-3`,
  `home-4` and `home-fg-1` hovered, `home-5` while what it asked for shows; its name a Tooltip, or 14/20 beside it, `words`). Pressing Ask
  turns the bar into the prompt **in its place and at its size**: the mark stays where it is, the tools fade out 6 to the right, and
  "Ask anything…" 14/20 comes in where "Ask Claude" was, with a 26px round white Send (an arrow to the right), never dimmed: empty, a press
  puts the keyboard in the field. 160ms, nothing with reduced motion. It grows a line at a time, Send staying on the last. Escape with
  nothing typed, or a press on the mark (Back), is the tools again; Escape otherwise closes the popup. An answer over it makes the popup a
  card of the same corners, a `home-line-2` hairline between.
- **Selection popup** (`chat/SelectionMenu.tsx`): words selected in a tab's conversation get the **Selection bar** by them, never over them
  (`besidePosition`, as the copy popup's, inside the tab): **Ask Claude**, then **Explain** and **Copy** with their words. Everything is
  answered in the popup, never as a chat turn: the answer (`copy.explain`, streaming; the question asked over it 12/16
  `fog`) makes it 340 wide (the tab less 16), scrolling past the room it has. A press on it keeps the
  selection, and while the prompt or an answer shows the words stay marked (`::highlight(chat-asked)`, `home-6`); it goes on Escape, a
  press elsewhere, a new selection, or the words scrolling out of view, and while it holds an answer the selection may go.
- **Resize handle** (`ui/ResizeHandle.tsx`, widths in `panelWidths.ts`; VS Code's sash; the owner's call, 27 Nov 2026):
  the project view's side panels widen and narrow by their inner edge, the sidebar's views (Outline, Code: 240, 300
  from 1280 of window, until dragged; 200 to 480, at most 40% of the window) by their right, the Claude panel by its
  left. A 16px grab area over the edge, 12 of it outside the panel and 4 in (the Claude panel's own layer sits over
  what's inside its edge), `col-resize`, over the stage's rule (z 35); none of it takes the pointer while the preview's
  Ask tool is on (`idle`: an area is drawn right up to the panels, and the cursor turned col-resize there); on hover, while dragged or focused, a 2px
  `smoke` line down the edge and a 4 × 32 `smoke` grip halfway down it (the dark theme's, never white: the owner's
  call, 27 Nov 2026); a layer over the
  window keeps the pointer while it's dragged (no frame takes the moves), the width goes out once a frame and the
  preview beside follows it live (held until let go, it was cut off under the panel); the panel's slide is off
  meanwhile, so it follows the pointer, and what's inside takes the panel's width (the Claude panel's by
  `--chat-width`, held while the dock slides shut). Each panel also gives way so the preview between them keeps 420 (`MIN_STAGE`), never under its own least.
  A **click** on it (a press that moves under 3px), or Enter or Space focused, **collapses** the panel (the owner's call,
  30 Nov 2026; the double-click that put the default width back went with it). After 200ms of hover, at once on keyboard
  focus, its **hint** is a Tooltip beside it, 6 off, away from the panel, level with the pointer (`atPointer`; the
  middle from the keyboard): two lines 4 apart, "**Drag** to resize" over "**Click** to collapse",
  the verbs semibold, the shortcut's `Kbd` caps 12 after it where there is one (⌘B for Layers, ⌥⌘B for the
  Claude panel; the Canvas's boards card and the Database's forms card have none). No hint while dragged or `idle`.
  A collapsed Claude panel slides shut (the stage holding its size until it ends) and leaves an **Expand edge**
  (`ExpandHandle`) at the window's right, 8 wide: the same line and grip against the window's edge, "**Click** to
  expand" with ⌥⌘B. ⌥⌘B (the app and the preview's page), the command menu's Hide Claude / Show Claude and the status
  bar's Claude item bring it back too, as does anything sent to its box (an area, a canvas Ask, a pasted or attached
  image; not a canvas selection). Not in the Database view, whose toolbar's Show Claude does it, nor the full preview.
  Focused, ← and → move it 16 (⇧ 64), Home and End to its least and most
  (`role="separator"`, its width as `aria-valuenow`). The widths are kept for every project and window
  (localStorage `originkit.panel-width.sidebar` / `.chat`), every tab following a drag at once.
  **Side panels**: one setting for each side, whichever view is up. The left panel (the
  Layers, Code, the Canvas's boards card, the Database's forms card) hidden in one view is hidden in the others, and
  shown in one is shown in all; it's kept on this Mac. Switching views never changes it: from the Canvas or Database to
  the Layers with it hidden, the preview alone shows, with its Show. Pressing the Layers or Code icon from the preview
  shows it, as asking for either by name does. The Claude panel likewise stays collapsed or shown across views, the
  Database among them, for the project's session. The preview bar and the Canvas's header end in its button (lucide
  `panel-right`, `aria-pressed` while it shows, "Hide Claude" / "Show Claude" with ⌥⌘B), as the Database's toolbar does
  (the owner's call, 2 Dec 2026). It isn't lit while the panel shows: its glyph is the grey of the left panel's button,
  on or off (`IconButton`'s `plainOn`; the owner's call, 2 Dec 2026); Analytics has Hide chat on the panel's header and Show Claude on its own while it's away.
- **Activity bar** (drawn as "Project view, the prototype's look" says; `Sidebar`, the window's left edge, like VS Code's): 56px on the canvas, no fill and no rule, always
  there, under the top bar's strip (44), its first button (Back to projects) 4px down, centred on the panel's first
  headers' row (48); a vertical tablist
  of tabs, Outline, Canvas, Database, Assets and Analytics, 4 apart, each a 40px `rounded-[12px]` button holding a 24px glyph
  (lucide `layers` for Outline, the prototype's Pages glyph (the owner's call, 28 Nov 2026), `frame` (`FrameIcon`) for Canvas, `image` for Assets, `database` for Database, `chart-line` for Analytics, at the one icon stroke): `ash`,
  hover `bg-pill` and `mist`; the chosen one, while its view is open, `bg-pill` on its `pill-edge` and `paper` (160ms);
  keyboard focus the global outline. Arrows move and choose (wrapping), Home / End jump; the name is
  the tab's label and its tooltip ("Layers (⌘B)" on the chosen one; Database's always says ⌘⇧B, its own key). Past a 24px `home-line-2` hairline, 10 over and under, the **Site settings** gear (lucide
  `settings`, the rail's own button; pressed and lit while Site settings show, when no view's icon is): it opens them
  from any view, the Layers card shown with their sidebar, and a second press (or a press on Layers) goes back to the
  tree. At the rail's **foot** (10 up) the **account**: the same 36px button round its 24px face (the photo, else the
  initial on the flame gradient; `OwnAvatar` in Accounts.tsx, the one face of "you": Share 20, here and Home's account
  row 24, Settings' My account 36), which opens Settings; its tooltip "Settings" with ⌘, (the
  owner's calls, 1 Dec 2026; Plugins is the status bar's). The chosen view opens in the panel as its left column
  at the panel's left: 300px (240 under 1280 of window), no fill, a full-height `rule` on its right. **The views are shut when a project
  opens**, so the stage has the room (at 1440 the Desktop preview draws at about 75%): ⌘B (in the app, or in the
  preview's page when not typing in its fields) or a press on the chosen tab opens and shuts them, a press on the other
  tab opens that one; ⌘⇧B, from the same places, opens Database and leaves the full preview. Opening and shutting slides the views' width over 200ms (`ease-out-soft`; none with reduced
  motion), each view keeping its own width inside so nothing reflows; the stage beside it holds its size while it
  slides (`SIDEBAR_MOVING`: the site's frame is clipped or uncovered for those 200ms and laid out once at the end, not
  on every frame, which made the slide stutter; measured in a project, 50ms frames mid-slide before, 16–18ms after).
  Between a view with a column and Canvas there's no slide: Canvas's boards card takes the column's place at once, as
  Code's takes Layers' (slid, the two cards showed side by side);
  shut, they stay mounted, inert, so Files keeps its
  open folders and its watch. A view mounts the first time it's shown. The page's sections have no list of their own:
  Claude adds them with its tools, the Claude panel's Theme matches card shows each match, and a section's file in
  Files (or Edit's Ask Claude) selects a section. Analytics has no panel: while it's chosen and open its dashboard
  covers the preview column instead (see "Analytics view"), so the bar stands alone beside it.
- **Trees** (the Outline, a codebase's outline and the Canvas's boards, on ui/Tree.tsx; as Figma's layers, the owner's calls,
  1 Dec 2026): rows 28 tall, 13.5/20, none between, 4 in plus 14 a level, 4 on the right, 4 between their parts; an 18px slot
  first for a folder's 12px chevron (`disclosure`, turning 90° down in 150ms as it opens, shown only while the tree is
  pointed at or has the keyboard; empty for a leaf, so names line up). **Group lines**: 1px `tree-guide` (`home-line-3` in a
  project) centred under each open row's glyph (29 past its padding), down the whole height of everything it holds, one a
  level, still there when the chevrons aren't (the owner's calls, 1 and 2 Dec 2026: under the chevron's slot, as the
  prototype has them, they hung off nothing while it was hidden; `TreeGuides`). Hover `home-4`;
  what's chosen and everything shown inside it one block (`pickedBlocks`): the chosen row `home-5` with `home-fg-1` text,
  the rest `home-3`, rounded (8) at the block's ends; keyboard focus an inset 1px `highlight` ring. Both headers are 48 over
  the `rule` (14 in on the left, 8 on the right): the view's name 13/18 medium `paper` over the project's name 12/16
  `ash`, then its sm `IconButton`s. Keys: `treeKey` (Up / Down, Right opens then goes in, Left closes then goes up, Home /
  End, Enter / Space). While loading, skeleton rows (a glyph and a name of varied widths, indented as a tree).
  **Lock and eye** (a site's sections and layers, a codebase's layers; `RowMarks`; the prototype's, the owner's call,
  1 Dec 2026): two 22px buttons side by side at the row's right, after its ⋯, 13px `lock-open` / `lock` and `eye` /
  `eye-off` in `home-fg-3` (`home-6` and `home-fg-1` hovered, radius 4), shown on the row's hover or keyboard focus;
  while either is on, that one stays and the other keeps its place unseen. Their tooltips say Lock / Unlock and Hide /
  Show with ⇧⌘L and ⇧⌘H, which do the same from the row. A hidden row's glyph and name, and those under it, are
  `home-fg-4`. **Both are for the builder's preview alone**: the code isn't changed, so a published site shows everything.
- **Codebase outline** (`CodebaseOutline`, rows in codebase.ts; an imported codebase's Outline): the Trees rows under
  the same 48 header and the Layers' "Pages" label with its + (a page's ⋯ has Rename and Delete, `ui/RowMenu.tsx`, not Home's): each page (its name, its address 12/16 `ash` at the right; the
  page in view chosen, opening to its layers with the Layers' own glyphs, the one picked a block of its own), another page
  to its parts (a component's name, its file's name 12/16 `ash`), then an 11/14 medium `ash`
  "On every page" label over the layout's parts at level 1. While it's read, TreeSkeleton; with no page, one `fog` line.
- **Outline panel** (drawn as "Project view, the prototype's look" says; `OutlinePanel`, pure parts in outline.ts; the activity bar's first tab, "Outline", a 24px
  `row-vertical` glyph, and the view ⌘B opens first): the site's structure at a glance, on the
  Trees rows (reworked 24 Nov 2026 after a design critique: it read as a developer's tree). Header: "Outline" alone (the
  project's name is in the top bar; "Settings" while Site settings are open, their sidebar in the tree's place), **Hide
  layers** (`panel-left`, as the Canvas's boards card has), alone (Site settings open from the rail's gear: the owner's
  call, 1 Dec 2026); no Collapse all. A codebase's Outline has the same. Hidden,
  **Show layers** is first in the preview bar, over the Code view too. **Add page** (`add`, the page switcher's Add page dialog) is at the Pages label's
  right, always shown, level with the gear; the open page's Add section shows on its label's hover.
  Three groups with one label style, 12/16 medium `fog` in sentence case (quieter than the names they hold), a count
  12/16 `ash` after them only when it isn't 0 (`groupCount`; Pages' only past one page), the two words in one column
  (Pages' label 22px past the row inset, where the chevron rows' words start), 14 between groups: **Pages** (a plain
  label, always open: the pages are the panel's subject), then **Forms** (a label row with a chevron). No images: the Assets view has them. A
  **page** (Home first): its chevron, a 16px `fog` page glyph, the title medium `paper`, and at the right its address as
  plain 12/16 `ash` text ("/about"; none for Home, since every site has one), never a chip or a bare count. Under an
  open page its **sections** in order: its place "01", "02"… (11/16 `ash`, tabular, `sectionNumber`; a six-dot grip in
  `fog` in its place on hover when it drags), the name (the catalog's, else `titleFromSlug`), and at the right only what
  tells something: an **OriginKit badge** when its code imports components (`componentImports` of its file, followed
  live by `files.read`): the 10px flame and the count, 11/16 `fog` in a `rule` edge, round; a press lists the components
  under it, a level in (the muted flame, the name 12/16 `fog`; a press opens the section's file); **Library** (11/16 `fog`
  in a `rule` edge) for a catalog section, nothing for one Claude wrote; the 6px restyle dot (`agent`, pulsing, while it
  restyles or waits; `attention` when it needs attention). The section the preview shows now (the bridge's `in-view`:
  the one under the line a third of the way down the frame) has its glyph and name in `home-fg-1`; it follows the page as it scrolls. A page with no sections has, in their place, **Add section**: a 12px `fog` plus in the numbers'
  column and "Add section" 13/18 `fog` (`paper` on hover), which shows that page and opens the catalog for it; under
  sections there's none (the label's + does it; the owner's call, 2 Dec 2026). **Forms** lists the site's collections once asked (asked the first time the group opens, since asking
  registers the site in the hosted database; "Loading…" / "Couldn't load" at its right meanwhile), each with "12
  entries", which opens the Database view; with none, "No forms yet. Ask Claude to add one.", whose press puts
  `ADD_FORM_PROMPT` in the composer (not sent). A section's press (or Enter, even with components) selects it for the composer
  and brings it into view when it's out of it (moving the frame to its page first when it's on another). A section drags within its
  page (a 2px `highlight` line before or after the row it's over, the dragged row at 40%; `dropIndex` → sections.move).
  Every page and section row has a ⋯ at its right (24 round, `fog`, shown on the row's hover or focus and while open;
  a right-click opens it too) that hides the row's quiet facts while shown: a section's menu is the section controls'
  (`useSectionActions`: Move up, Move down, Duplicate, Copy to canvas, Regenerate, Swap when `can()` allows, each its
  own glyph shared with no other control: Regenerate `wand-sparkles`, Swap `arrow-left-right`, Copy to canvas `FrameIcon`), Open file, a separator
  and **Delete** (danger, its confirm); a page's, Page settings and Try variations (held with "Add a section first." on an empty one), with Rename page (the
  page switcher's Rename dialog for that page) and, after a separator, Delete page (the switcher's confirm,
  `removePageCopy`) on every page but Home, which offers neither. **Show on canvas** (lucide `locate-fixed`; the owner's call,
  1 Dec 2026) follows a section's Copy to canvas, and a page's Try variations, only while the canvas has something of
  it: it opens the Canvas zoomed to the designs that started as the section, or the page's frames, on the newest's
  board; one thing is selected (so it's the chat's), several aren't. The way back is a box's ⋯ **Show in Layers**
  (lucide `layers`, after Add to chat; only while the site has the design's section or the frame's page) and a send's
  **Show**: the page in view with the section selected and scrolled to, the Layers card shown or hidden as it was left.
  A box's title isn't a link: it's what's dragged. **Page settings** is
  the shared Dialog: "<Page> page settings", Title, Address (a fixed "/" before the field, typed into lowercase words
  and hyphens, `addressInput`; "Links to the old address stop working."; Home's both fixed and said so) and
  "Description for search engines" (a 3-line Textarea, 170 at most, "n of 170 · Shown under the page's title in search
  results."), Cancel and Save (pages.rename for the title and address, `pages.details` for the description; the page
  follows by site.watch).
- **Code view** (the owner's call, 1 Dec 2026; the builder UI prototype's /draft?code; `CodeView` = `FilesPanel` beside
  `FileViewer`, pure parts in sidebar.ts): the project's code over the stage, under the preview bar, with the Layers card
  still beside it and the Claude panel at its right; the preview stays mounted under it, hidden and inert. It has no icon
  on the rail: the preview bar's ⋯ › **Code** opens and shuts it (see Preview toolbar), and so do the command menu's and a
  tab's Code view, a component or Open file in the Layers, and a codebase outline's part. A page, a section or Add
  section in the Layers, and any bar control that acts on the preview (page, device, tool, full preview, reload), go back
  to the preview, the open files kept; the preview's keys (V, T, C, ⌘\\) do nothing while it's up.
  **Tree** (260 wide, 42% of the column at most): `home-0` with a `home-line-2` line at its right. 10 in, a 32-tall search
  (a typing field: `home-1` in a `home-line-2` border, `home-line-3` hovered, `home-line-4` with the cursor in it; a 14px
  glyph 8 before "Search files" 13.5/20; a 20px clear ×), 4 to a 30px **Collapse all** (`chevrons-down-up`, 15px,
  `home-3` hovered; held, `home-line-4` with no hover and "No folders open" for its tooltip, while no folder is open or a
  search has the rows: the owner's call, 2 Dec 2026, it looked usable with nothing to collapse). As you type, every path holding it with the folders on the way open (`filteredRows`), the match
  highlighted; Escape clears, Down goes to the first row; "No files match “x”.". Rows 30 tall, 2 apart, radius
  control, 14 a level from 6: a 14px chevron slot (`home-fg-4`, turning as a folder opens), 6, a 15px glyph in
  `home-fg-3` (one ink: code, braces for styles and data, text, picture, folder open or shut), 6, the name 13.5/20
  `home-fg-2`; hovered `home-2`, the file shown `home-3`, both `home-fg-1`; no indent guides. A file the app manages
  (`isManagedPath`) is dimmed with an 11px lock, "Managed by OriginKit". The folders on the way to the file shown open
  as it comes. Sorting is VS Code's; a cut-off listing says so at the foot; rows follow the disk.
  **Tabs** (44, `home-0`, a `home-line-2` line at the foot): one for each file opened (`withFile`), scrolling when they
  run past; each 14 in, its name 13.5/20 `home-fg-3` (220 at most), 8 to a 20px × (radius tag, on hover, focus or the tab
  shown), a `home-line-2` line at its right. The one shown is `home-1`, over the row's line, `home-fg-1`, under a 2px
  `home-fg-1` bar; ← → move along them. A closed tab hands over to its right neighbour, else its left (`withoutFile`). At
  the right, 4 apart: **Read only** (22 tall, round, `home-3`, 12/16 `home-fg-3`; gone under 460 of column), **Copy
  file** (30px; a check and "Copied" for 1.2s), **Download** (30 tall, 10 in, `home-3`, `shadow-edge`, 500 13.5, a 15px
  glyph 6 before; the glyph alone under 420), both of the file as saved, and **Close code** (30px, "Back to preview"; the keyboard then on the bar's ⋯).
  **Path** (32, 16 in, a `home-line-1` line under it): 12/16, folders `home-fg-3`, "/" `home-fg-4` 6 either side, the
  name `home-fg-1`. **Code** on `home-1`: mono 13/22, 10 over and 40 under, the line numbers `home-fg-4` in a 52 gutter
  (wider for a long file), a line pointed at faintly lit; a long line wraps under its own first character
  (`hangingIndent`). Syntax colours are the `--color-code-token-*` tokens, drawn plain first. Code Prettier reads shows
  pretty-printed (as saved until it's ready); one it can't read, or over 150 KB, as saved under a 12/16 `home-fg-4` line.
  An image is centred, 24 in, at most 70% of the window tall, radius 12, its size under it. Nothing open: "Open a file
  from the list."; can't be shown, loading and failures are one 13.5/20 line 16 in.
- **Database view** (`DatabaseView.tsx`, `database/*`, the grid's logic in `grid.ts`; the activity bar's Database opens it):
  in **the OriginKit look**, redrawn 1 Dec 2026 from the prototype's Data page (`/draft/data`; the owner's request, the
  look only: this file's rules hold where the two differ). Its Notifications, Archive, Import and Send data to dialogs
  still draw Ranobi's sizes. It covers the preview column like Analytics (the preview and an open file stay mounted under
  it, hidden and inert), on `home-1`, and reads only while shown (at once, then every 10s while the window is in front,
  and when the OriginKit sign-in changes). **Forms card** (`FormsSidebar`): `PANEL_CARD` (ui/PanelHeader.tsx), placed and
  slid as the Layers card is (1px over the panel's edge at its left, top and foot), as wide as the Layers and Code cards
  and dragging that one width. Its header: "Database", how many forms there are (12/16 `home-fg-3`) and a 26px Hide,
  which slides the card shut; the toolbar's first button, Show forms, brings it back. Then, 8 in, a 34px row per form
  (2 apart, `rounded-control`, 10 in, a 15px table glyph 10 before the name 13.5/20, `home-fg-3` until pointed at or shown; `home-4` hovered, the one shown on
  `home-5`), its entry count 12/16 `home-fg-3` at the right (0 too), or "3 new" after a `home-success` dot; on hover or
  focus the count gives way to the 22px ⋮ (`MoreMenu` `row`): Export CSV and Archive (its deleted entries); Send data to
  (the form's webhooks) is hidden for now. Nothing at the foot, and no "by
  Ranobi" tag (the owner's call, 30 Nov 2026).
  **Toolbar** (`Toolbar`): 48 tall, 10 in, over a `home-line-2` rule. Its controls (`BAR_CONTROL`) are outline buttons
  30 tall, 6 apart, `rounded-control`, 13.5/18 `home-fg-2` in `shadow-edge`, a 15px lucide glyph (1.6) `home-fg-3` 6
  before the words (9 in on the glyph's side, 10 on the other); hovered or open `home-3` with `shadow-edge-strong`; a tool
  that's on is `home-4` (hovered `home-5`), words and glyph `home-fg-1`. At the left Filters, Sort, Color, Group, Height,
  Fields and the search; at the right Notifications ("Add notification" beside the bell while the form has none, the bell
  alone once it has some or before its count is read, the count in its tooltip; it opens the form's **Notifications
  dialog**, below), **Import** (the bar's primary: `home-3`, 500 `home-action`, `shadow-edge-strong`, `home-4` hovered)
  and Show Claude. The **Claude panel** shows or is put away as in every view (**Side panels** below; put away, its width
  slides to 0 over 200ms, `ease-out-soft`, none with reduced motion, and it stays mounted and inert, so a send runs on):
  the toolbar's last button, a 30px square with lucide's `panel-right` (`aria-pressed`, never lit; tooltip
  "Show Claude" / "Hide Claude"), toggles it. Under 960 of toolbar (1,140 with the search open) the five panel buttons
  are 30px squares, their names in their tooltips; Height keeps its label and value until 640 (830). On, a button's
  tooltip and name say what's on ("Filtered by 2 fields", "Sorted by 1 field", "Colored by Role", "Grouped by Role", "2
  fields hidden"). **Height** is a split control ("Height" `home-fg-3`, a `home-line-2` rule, the value and a chevron;
  one ring round both), opening Short / Medium / Tall / Fit Content in a 200-wide `home-2` menu of 36px rows with their
  glyphs and a tick; Group, grouped, is the same split with its value on `home-4`. **Search** is shut a 30px square; a
  press or ⌘F opens it in place over 200ms (`ease-out-soft`, none with reduced motion) to a 220 × 30 field (`home-inset`,
  a `home-line-2` border, `home-line-3` with the cursor in it), "Search entries…" `home-fg-4` and ⌘F's key caps at its
  end; ✕ or Escape clears it, and it shuts again when it's left empty. In a narrow bar (the Height threshold) the open
  field is 160 and Add notification is its bell. The owner's call (27 Nov 2026): search at the left as an icon, Notifications
  in its place. **Chips** (what's filtering, sorting, grouping, colouring and hidden): a 44px row over a `home-line-2`
  rule, each 28 tall on `home-2`, one `shadow-edge-strong` ring round both halves, the name 13.5 `home-fg-3` 6 before the
  value `home-fg-1`, a rule and a 28px ✕; Clear all 12/16 at the end.
  A button's **panel** (`ToolbarPanel`) hangs 6 under it, left edges level (kept 8 inside the window): the shared popover
  surface (`DialogPopover`, DESIGN.md "Dialog"), headed (`PanelTitle`) 44 tall over a `home-line-2` rule, the title
  13.5/20 600 16 in, its one action (`PanelLink` small: Clear, Hide all / Show all) at the right; Escape or a press
  outside closes it, focus back on its button. **Filters** (500 wide at least, rows 12 in and 8 apart, scrolling past
  336): a condition is one 36px field (`home-1`, a `home-line-3` border, a line between its parts): the 28px grip, a 56px
  lead ("where", the second row's and / or pick, the same word on the rest), the field (112) ▾, the comparison ▾, the
  value, and a 34px bin that washes red. A condition group is a ringed box (`rounded-surface`, 8 in) headed by its grip
  and lead, "Group · 2 conditions", a + and a bin, over its own rows. Foot: Add condition, Add condition group
  (`PanelLink`). With no conditions the panel opens on a draft one, kept once it's changed; one still missing its value
  is kept but filters nothing. **Sort** (400): a row per level, 8 apart: the field and the direction (two 36px selects,
  `panelSelectClass`) and a 36px red delete (`home-danger-wash`, `home-danger-edge`); New sort at the foot. **Color** and
  **Group** (280): the field's select, Color's hints under it (an 8px dot 8 before 13.5/20). A panel select's list
  (`Dropdown` `view`) is `home-3` with 36px rows. **Show / hide fields** (280): a 36px row per column (its 15px type
  glyph, its name, `ui/Switch`), `home-4` under the pointer. **Grid** (`Grid`): on the darkest well, `home-0`. A 38px
  sticky header on `home-3`, each name 500 13.5/20 `home-fg-2` 14 in (numbers on the right), `home-line-3` rules right and
  under. Rows `home-line-2` ruled, `home-1` under the pointer, `home-2` ticked or open (their rules `home-line-3`), 39 /
  61 / 101 tall (Short / Medium / Tall: 1, 2 or 4 lines, clamped; Fit Content grows to show every value whole), the text
  from the top, 14 in. The 52px lead column (frozen) holds the row's number 13.5/20 `home-fg-3` tabular, its 16px
  `Checkbox` instead on hover or once ticked; the header's ticks every row shown (a bar when some are). The first column
  is frozen beside it, with a 26px Expand (`home-2`, `shadow-edge-strong`) at its top right on hover and while its entry
  is open; the open row also has a 2px `home-fg-1` bar at its left. Cells 13.5/20 `home-fg-1`: an empty one a `home-fg-4`
  "—", an email on one line, a choice with a 14px caret, a link underlined with ↗, numbers tabular on the right, a date
  "Nov 4, 2026" (the full time in its tooltip). A cell being edited wears a 1px `home-fg-3` line. A header's menu and a
  row's "…" (24px, radius 4) are the shared Menu: Sort, Group by / Stop grouping, Color by / Stop coloring, Hide field;
  Edit row, Delete row. A column's right edge resizes it (← / → by 16 from the keyboard; 80 to 800). Where the columns come short of the
  grid's width, those never resized share the spare in proportion (the prototype's table fills its width); resizing one
  also keeps the widths of those before it. Coloured rows carry
  a 3px stripe in their colour at the lead's left edge (`data-row-0` … `data-row-7`, the same value always the same
  colour). Grouped rows sit under 36-tall headings on `home-1` (14 in, a chevron that folds the group, the field 12/16
  `home-fg-3`, the value 500 `home-fg-1`, the count in an 18px `home-4` pill). Only the rows in sight (and 600px either
  way) are drawn. Ticked rows bring the **selection bar** 8 above the grid's foot, centred: an overlay (radius 12,
  `home-2`, `shadow-float-ring`) 40 tall of 30px actions, 13.5/18: "3 selected", a rule, Copy, Delete (`home-danger`)
  and Clear, one `home-4` highlight sliding between them. Delete moves them to the form's Archive at once (no confirm:
  Undo is there). **Footer** 44 tall over a `home-line-2` rule, 14 in: "12 entries" / "3 of 12 entries" 12/16 `home-fg-2`
  tabular (" · 2 selected" while rows are ticked, " · the newest 5,000" when the form has more), then at the right a
  passing note for 8s ("Moved 3 entries to the Archive." with Undo 500 `home-fg-1`), a view that didn't save in
  `home-danger`, and a 30px Refresh. **Entry panel** (`RecordDrawer`): 352 wide at the view's right, `home-2`, a
  `home-line-3` left edge and `shadow-side-panel`, sliding in (200ms). With 756 or more for the table and it together it
  takes its own column, from the toolbar's top to the footer's foot, and stays until closed (the prototype's `?row=`);
  a toolbar under 480 then closes its gaps to 4, makes Add notification its bell and, with the search open, scrolls
  sideways. In less room it lies over the table, and a press outside closes it. Header 48 (a `home-line-3` rule, 18 in): "Entry
  details" 500 13.5/20, a dot, "3 of 25" `home-fg-3`, then Edit (28, `shadow-edge-overlay`), Delete (red under the
  pointer), a short rule and Close. Body 18 in: **Answers** and **Submission**, each a 12/16 500 `home-fg-3` heading over
  a `home-line-3` rule. An answer is its 12/16 label 6 over its 13.5/20 value, 12 above and below, a `home-line-2` rule
  under; the empty ones fold behind "Show 2 empty fields". Submission's rows are the label in a 110px column beside
  Submitted (in full) and Sent from. Edit swaps the body for the fields (34px, `home-inset`, a `home-line-3` border)
  with Cancel and Save at the foot. ↑ / ↓ step through the grid's rows; Escape closes it.
  **Notices** (`EmptyState`, 1 Dec 2026): a 44px tile (`rounded-surface`, `home-3`,
  `shadow-edge`) with a 20px glyph, a title, a 13.5 `home-fg-3` line, then a way out 20 down (30 tall, 11 in, 9 by a
  glyph, 8 apart). In a form's grid it's centred 40 above the middle under the header: 16 down a 500 15/22 title, 6 down
  the line (20 high, 260 wide): "No entries yet" (the folder glyph), "No entries match" (Clear filters), not connected,
  signed out and a failed read. **No forms** (the designer's, 2 Dec 2026) is the whole view: no forms card, no toolbar,
  no buttons or suggestions, only "No data yet" and its line (`ui/PageEmpty`, see "Empty view"), on `home-1`, the tab's
  own fill, so the tab in front runs into it.
  Connecting draws the page's skeleton. **Dialogs** (`database/`: Send data to, Archive, Import, Notifications) are the
  data page's (see "Archive", "Import Data", "Import Records").
  The **Notifications dialog** (`NotificationsDialog.tsx`; Ranobi's Settings tab Respondent email and Submission
  notifications, its form-notifications, Figma 2139:30163, as drawn there): a `DataDialog` 440 wide (narrowed from 520 so the rows don't stretch, the owner's call, 27 Nov 2026) with the bar header
  (the bell in the 30px app tile, "Notifications"), its body 19 in, 16 over: "Respondent email" 14/17 at 449, then its
  list or empty card; the dashed rule (2px `smoke` dashes 2 apart at half, 16 in, 24 below the card and 16 above the
  next); "Submission notifications" and its list or empty card. A **list card** is `rounded-[12px]` `settings-card` in a
  `graphite` edge, its rows on `panel-field` with an inset `graphite` line under, then 14 to the add button, 14 in; an
  **empty card** `rounded-[9px]`, the same fill and edge, 25 / 17 in: its title 14/14 at 449 and a line 12/15 `bone/40`
  (240 at most) centred, 8 apart, 16 over the add button. The add button: full width, 1 + 8 + 17 + 8 + 1 = 35 tall,
  `rounded-[8px]` `carbon` in a `graphite` edge, a 16px `fog` plus 8 before 14/17 at 449 `settings-action` (`paper` on
  hover); New notification opens the email notification's dialog (with Slack and Discord offered again, a data menu
of them first, each with its badge). Every row is one line (the owner's call, 27 Nov 2026: the chips on a line of their own left the card empty), 10 / 12
  in and 40 on the right for its ⋮: the 28px **channel badge** (`ChannelBadge`, Ranobi's: a circle in the service's
  colour at 10% round its mark; a logo, so the brand colours stay; a respondent email wears the email one) 12 before its
  name (14/20 `foreground`, `fog` while paused; a respondent email without a name shows its subject, answers as small
  chips) over who and when (12/18 `fog`, `summaryOf`: "To you · on every submission", "To you and Grace · when Plan is
  “Pro”", "To the Email they enter · …"), then at the right what happened last (12/16: a test's word, "Paused" in a
  22px `white/5` pill, "Didn't send" in `data-danger` with why in its tooltip, "Sent 3 min ago" in `haze`). A row's ⋮ (the 16px
  "more-2-line" in `foreground`, a 24 hit box 4 from the right, centred on the row) is the action menu: Edit, Send test,
  Pause / Resume, Delete (asked first, the ConfirmSheet). A row or an add button turns the same dialog to the
  **notification editor** (`NotificationEditor.tsx`'s `NotificationEditorPanel`, Ranobi's "New notification" 2673:46208
  and "Send Emails to Respondent" 2611:49119), never a second dialog over it (the owner's call, 27 Nov 2026): the bar
  header becomes the step's (Ranobi's DialogHeaderBar: a 24px Back, `fog`, `paper` over a `white/6` wash on hover, then
  the channel's 24px badge and the step's title, "Send Emails to Respondent", "New notification", "Edit notification";
  the ✕ still closes the dialog), and the form fades in where the list was; Cancel, Back or saving bring the list back.
  The form's body 18 in, 12 over and under, its parts 17 apart, its fields in groups 12 apart between dashed rules (4px `smoke` dashes 4 apart):
  each field a 14/17 `paper` label with small 12/15 `fog` actions at its right (+ Insert field, Connect, Paste URL,
  How?: a 12px icon 4 before, a hover fill reaching 6 past the edge) 8 over a 37px box (`panel-field` with the
  `link-field` edge, radius 10, 12 in, 14/17 `bone`, the `settings-focus-edge` ring while typing). Notification name
  (Respondent title); **Receiver** (an email's: the signed-in account's card, `recipient-card`, radius 14, 10 round a
  38px initials avatar on `plate`, the name "(You)" and the address 2 apart; the others as 28px `recipient-chip`
  chips with a 12px ×, in a row that scrolls under a 22px fade; "+ Add More", the 32px pill (`pill` in its
  `pill-edge`, a soft drop), opening a 253-wide data menu of 39px rows: a 27px avatar, the name, a tick, staying open
  to tick several); **Channel** (a chat's: the 37px box with the service's 16px badge, the channel and the caret, then
  a line and Remove; or the pasted URL and its hint; a waiting line while the service's page is open); Send to (a
  respondent email's, only with several email fields); **When to send**: the Every Submission switch (20 tall, the
  28 × 16 track, its words 14/20 `paper` 9.66 after); off, the Filters panel's rows at the respondent email's size
  (31.146 tall, radius 8.899, `data-button` under its sheen with `shadow-data-condition`, 14.754/20.022: "where" `fog`,
  then the field, the comparison and the answers (ticked in a data menu that stays open) or a value, `data-value`, a
  1.112 `white/8` seam between, and the 15.573 trash), AND / OR pills (`data-cell`, 25.494 tall, `pewter`) on a
  `smoke` line between them, and "+ Add Condition" 14/19.672 `fog` under them. Then the subject and message as **chip
  fields** (`TokenInput`, Ranobi's: a contentEditable box of text and 26px chips, `data-canvas`, radius 8, 14/20
  `bone`; 37 tall, 79 for a message; "@" lists the fields; the default words greyed with their chips, Tab takes them);
  and the **options box** (`notify-option` with `shadow-notify-options`, radius 14, a `notify-option-edge` line
  between its rows): 64px rows 12 in, a 14/20 `bone` title over a 12/20 `fog` line and the control at the right: a
  chat's "Write my own message" switch (its Title and Text unfold under it), "Include answers" with its 36px select
  (Every Answer / Answers I Pick / No Answers; the picks unfold under it in two columns of 36px ticked rows). The
  footer: 65 tall on `sheet-footer` under a `white/8` line, 18 in: Delete (quiet, `data-danger` on hover) and the error
  at its left; Cancel (the 71 × 33 pill, 16/19 `bone`) and the white button (32 tall, 12 in, 14/20 at 450, black: Add
  notification, Save changes, Save email) 10 apart at its right.
  From the Forms view it replaced: each form's "N new" count, Export CSV in the form menu, ⌘F (its key caps in the empty search) focusing the search, and Ask Claude to add a form on the no-forms notice.
- **Site settings** (`SiteSettingsView.tsx`, `SiteSettingsGroups.tsx`, its parts in `SiteSettingsParts.tsx`, words in `siteSettings.ts`; the activity bar's gear, a page's ⋯ Page
  settings): covers the preview column (not the Outline or the Claude panel) like the Assets view, `bg-app-panel`.
  **No header** (the owner's call, 1 Dec 2026: the card beside it says Settings): it closes by the rail's gear, the
  Layers icon or Escape. "Saving…" / "Saved" 12/16 `fog` (an error in `destructive`) floats 12 from the top and 16 from
  the right, on `bg-overlay` with `shadow-overlay`, `rounded-control`, 10 / 6 in, at most 360 wide. **Sidebar**
  (`SettingsNav`) in the Outline panel's place, 8 from the top, 6 in: 32-tall rows (radius 8, 13/18 `mist`, `paper` on
  `hover`; the open one `active` and `paper`), a 14px `fog` glyph (lucide `settings` for General, the only one over Pages: the owner's call, 1 Dec 2026; the page glyph for a page), a
  page's address 12/16 `ash` at the right; "Pages" 12/16 medium `fog` 14 above its rows. **Body** scrolls, at most 760 wide and centred, 24 in, groups 28
  apart: the heading 20/26 medium `paper` ("General", "About page settings"); each group a 13/18 medium `paper` title 10
  over a card (Analytics' `rounded-[14px]` `data-cell` card). Metadata: 16 in, two columns once the settings have 520 (a container's width, not the window's; 14 between
  rows, 16 between columns), the description across both; each field a 12/16 `fog` label 6 over a 40-tall field
  (radius 10, `pill` on `pill-edge`, 14/20 `paper`, `focus` edge when focused); what a field means is its `InfoTip`
  (see Field), and only the address's warning, "Links to the old address stop working.", is a line under one;
  the description a textarea growing with its text from 64; the URL field's "/" in `fog` before the words; Language a
  field-like trigger (the name, its tag 13 `fog`, a 12px chevron) opening the chrome Menu, 240 wide, a check on the
  current one, its tag as the hint. Settings: rows 14 / 16 in, the title 13/18 `paper` over a 12/16 `fog` line, the
  Switch at the right, rows parted by an inset `rule`. Images: 16 in, the label column (title 13/18 `paper`, the size
  12/16 `fog`, where a default comes from 12/16 `ash`) beside 1.25 times its width for the pictures from 520, its Upload (Replace) 10 under the size. A favicon: a
  96-tall browser mock (radius 12, `tab-mock-light` or `tab-mock-dark` with an inset `app-panel-edge`), its tab 36 tall
  14 in from the top and left (radius 10 on top, `tab-mock-*-tab`, the 16px icon and the title 12/16 `tab-mock-*-ink`),
  then "Light" / "Dark" 13/18 `mist` with a trash `IconButton` when it's the settings' own and an sm Upload (Replace);
  a drop over it draws a 2px inset `highlight`. Social preview: a 1200:630 frame (radius 12, `asset-check`, an inset
  `app-panel-edge`) with the picture covering it (a page's falls back to the site's at 40%), else "Drop image" 13/18 `fog`
  as its button; an own one has a 26px × (`overlay`, `shadow-overlay`) 10 in from the top right. **Rows** (`Row`, `ValueRow`) are the
  switches' with something else at the right: a button, two icon buttons, or a field 36 tall and at most 260 wide
  that goes under the words when narrow. A group may say one 12/16 `fog` line under its title. **Advanced** is the last thing: a
  13/18 medium `paper` button 32 tall, a 14px `fog` chevron 6 before it that turns down when it's open, its groups under it. A file's text
  (robots.txt, llms.txt, JSON-LD): the Metadata field, mono 12/18, from 5 lines to 320 tall, a quiet sm Reset at its
  label's right once it's the founder's own. What breaks a rule is 12/16 `destructive` under its field, the field's edge
  `destructive/60`. The password's switch opens its field in the row (Cancel quiet, the action primary md). **Fonts** (the
  owner's call, 2 Dec 2026: not the fonts the site is set in) is a "Custom fonts" row ("Add a font file (WOFF2, WOFF, TTF or
  OTF). Claude can then use it anywhere in the site.") with an sm **Add font** that opens the file picker (its Spinner
  while it saves), and under it, each over an inset `rule`, a font the site has of its own: its family, "WOFF2 · 48 KB",
  and a trash `IconButton` as a redirect's;
  Unpublish (`danger-quiet` md, held until it's published) asks in an `overlay-hover` strip under its row (Keep it, the solid danger Unpublish).
  An imported codebase's adds a 12/16 `fog` line over the heading ("Read from your running Astro site. …") and, while
  changes wait, a 56-tall bar at the foot over an inset `rule`: "3 changes for Claude to make" 13/18 `mist`, a quiet
  Discard and the primary **Ask Claude to apply** (md); after Claude's turn, what didn't land in the same bar (at least
  56 tall, 8 above and below): the line 13/18 `mist`, a quiet Dismiss and the primary **Ask Claude again**. A switch's
  follow-up while it's on (Accessibility, Layout direction): 10 under its row, `rounded-[10px]` `overlay-hover`, 6 / 6 /
  12 in, a 12/16 `mist` line and an sm secondary button ("Ask Claude to calm them", "Ask Claude to fix the layout").
- **GitHub button while pushing**: a push goes on with the popover closed (docs/agents/ship.md "GitHub"); meanwhile the
  top bar's GitHub button shows the Spinner (`fog`) in its mark's place, no changes dot, its tooltip "Pushing to GitHub…".
- **Empty view** (`ui/PageEmpty.tsx`; the designer's, 2 Dec 2026): a view with nothing in it yet. Centred: a 48px
  `rounded-field` tile (`home-2` in `home-line-3`) with a 22px glyph (15 on Data and in Assets, `smallGlyph`), a title 600
  16/23, one line 13.5/21 `home-fg-3` at most 420 wide (balanced, so no word ends alone) and the next steps 12 under, 34px
  buttons (`PageEmptyAction`, one of them white). `compact` (the Assets card): a 40px tile, 15/22, at most 300. It rises 6px
  in.
- **Assets view** (drawn as "Project view, the prototype's look" says; `AssetsView.tsx`, words in `assets.ts`; the activity bar's Assets): covers the preview column (not
  the Claude panel) like the Analytics view, `bg-app-panel`, in its language. **Header** 48 with its inset `rule`, 16 in
  on the left and 12 on the right, 10 apart: "Assets" 15/20 medium `paper`, the count 12/16 `fog` tabular, a `danger` sm
  Badge with a dot for "N missing"; at the right the search field (the Files filter's: 28 tall, 200 wide,
  `rounded-[8px]`, `overlay-hover` on a `rule` edge, `composer-focus` when focused, a 13px search glyph `ash`), the
  and an sm `Segmented` (By section / All
  images). **Body** scrolls, 16 in, at most 1104 wide and centred, pages 24 apart. A page's heading: its title 13/18
  medium `paper`, its path 12/16 `ash` (with several pages), its count 12/16 `fog`. A section is a card (Analytics'
  `rounded-[14px]` `data-cell` card): a 44 header (16 in; the Outline's number 12/16 `ash` tabular, the name 13/18
  medium `paper`, the count 12/16 `fog`, and a quiet sm Show on page with the 14px eye), then its tiles 16 in. Tiles in
  a grid of at least 150 wide, 12 apart (each draggable into the chat, and, but for a viewer, a **Replace** chip 10 in
  from its top right while it's hovered or focused: 22 tall `rounded-full`, `bg-overlay` and `shadow-overlay`, a 12px
  `refresh-arrow-01` and "Replace" 11/18 medium `mist`, `paper` on hover; the details' footer has a secondary Replace;
  the header's note after the count, 12/16 `fog`, `danger-ink` for a failure): a 4px-padded button (`rounded-[12px]`, `overlay-hover` on hover, an inset 1px
  `highlight` on keyboard focus) with a 4:3 frame (`rounded-[10px]`, an inset `app-panel-edge`) on a 14px check of
  `asset-check` and `data-cell`, the picture contained with 8
  in; chips over its top left (Background, "N sizes": 18 tall `rounded-full`, `bg-overlay` and `shadow-overlay`, 11/18
  medium `mist`); then the name 12/16 `mist` (`paper` on hover) and the facts 11/14 `ash` tabular ("1280 × 853 · 184
  KB"; in All images where it's shown). A missing file's frame is `danger-wash-soft` with the glyph and "File missing"
  in `danger-ink`. The sections with no picture are one 12/16 `ash` line under the page's cards. **Details**: the
  Dialog at `min(840px, 100vw − 96px)`, 96 from the top, the name as its title and where it comes from as its
  description; the picture in a 300-tall frame on the check beside a 280 column of facts (each an 11/14 `ash` label
  over 13/18 `mist`; the file in 12/16 mono with Copy; the places as 28-tall rows that go there, an eye at the right),
  a missing file's line on `danger-wash` first; the footer's Open file (quiet), Ask Claude to replace it (secondary; to
  fix it, primary, when missing) and Show on page (primary otherwise). While the first answer comes: a heading bar and
  two cards of four pulsing tiles. Nothing on the site: the compact Empty view, "No assets yet", with the gallery glyph;
  the drop zone stays at the window's foot under whatever scrolls (none for a viewer).
- **Analytics view** (`AnalyticsView.tsx`, words and geometry in `analytics.ts`; the activity bar's Analytics). Before
  the site's first visit it's one Empty view, "No visitors yet" (the designer's, 2 Dec 2026), with **Publish** and, once
  live, **Copy link** (an imported codebase: its line and **Ask Claude to add it**), and the header shows no range,
  Refresh or online count. With visits: covers
  the preview column (not the Claude panel), the preview (and the Code view) hidden and inert under it,
  `bg-app-panel`, in **the OriginKit look** (the owner's call, 30 Nov 2026): cards `home-2`, radius 12, their edge an
  inset `home-line-2`, no shadow; text 13.5/20, glyphs at 1.6, the overlays' solid tooltip card. One series colour, `chart`
  (the app's flame amber, `agent`; not a stock blue: the dataviz validator's lightness band is for several categorical
  series, and its contrast on `data-cell` passes).
  **Header** 48px with its inset `rule`, 10 in at the sides, 8 apart, as the Canvas's: "Analytics" 500 13.5/20
  `home-fg-1`, 6 in; the site's host as the preview bar's page switcher is (32 tall, radius 6, 10 in, 13.5/20
  `home-fg-2`, `home-2` hovered, a 14px external glyph; opens the site; "Open the site" in its tooltip), "+N" 12/16 `fog` for other hosts (named in its
  tooltip), and "N online" 12/16 `mist` after an 8px live dot (`analytics-online` with a soft ping while anyone is;
  `ash` at 0). At the right the `Spinner` while a Refresh or a new range is on its way, the **range** as a segmented
  control as the preview bar's device switch (a `home-0` track, radius 8, `shadow-edge`, 4 in, 2 apart; 7d / 30d / 90d /
  12m, `rangeShort`, each 28 tall, radius 6, 13.5 tabular, the chosen one `home-3` with `shadow-edge`, the rest
  `home-fg-3`; a radiogroup, its full names
  read out, arrows / Home / End move), then **Refresh**, a ghost `IconButton`. A new range keeps the numbers on screen
  dimmed to 60% until its own arrive.
  **Body** scrolls, 16 in, at most 1104 wide and centred, parts 16 apart. **KPI tiles**: three cards in a row 12
  apart (Visitors, Page Views, Bounce Rate: the report has no visit duration), each a tab that picks the chart's metric
  (arrows, Home, End): 16 in, the label 12/16 `fog` with the **delta chip** at its right (20 tall, `rounded-full`,
  7px sides, 11/14 medium tabular: "▲ 16%" / "▼ 5 pts" in Ranobi's `tag-green` when it's good news, `tag-red` when it
  isn't (a higher bounce rate is bad), `tag-neutral` "—" with nothing to compare with; its tooltip "Against 2,840 the
  period before"), then the value 28/32 medium `paper` tabular, untracked and at its right a 72 × 24 **sparkline**
  (`sparkPath`: 1.5px, monotone, scaled to its own highest day; `chart` on the chosen tile, `fog` on the others; none
  when at most one day had anything). The chosen tile wears a 1px ring of `chart` at 55% and a 4% `chart` tint (no
  underline); the others hover `home-3`.
  **Chart** card, 16 in: the metric's name 500 13.5/20 `paper` and the range 12/16 `ash` over a 220-tall plot 40 in
  from the left. Gridlines on even ticks (`chartScale`: 1, 2, 2.5 or 5 × 10ⁿ; bounce rate 0–100 by 25) as 1px `rule`,
  their labels 11/14 `ash` tabular; at most eight day labels under it, today always (`axisDays`). The series is a
  smooth monotone curve (`chartShape`: Fritsch–Carlson, never bending below 0 or past a peak), 2px `chart`, over an area
  of `chart` fading from 28% to nothing; today's stretch the same curve at 40% (not a dashed diagonal); a day with a
  value and no neighbour a 10px `chart` point ringed in `data-cell`; and when only one day in the range had anything,
  that point alone, no line or area (a ramp up from 0 would read as a trend). Hovered (or focused and moved with the
  arrows, Home and End; Escape lets go: `chartKeyAt`): a 1px `white/16` crosshair, a 9px point on the curve, and a
  tooltip card on `bg-overlay shadow-overlay` (radius 8, 12 / 9 in, at least 140 wide, on the side with room):
  the day 12/16 `fog` ("Thu, Nov 13", "(so far)" for today), the value 500 13.5/20 `paper` tabular after a 7px `chart`
  dot, and its change on the day before 12/16 `mist` ("+17 on the day before", "−4 pts…", "Same as the day before",
  `dayDelta`).
  **Early days** (under 10 visitors in the range, `earlyNote`): a card between the chart and the lists, 16 / 12 in, a
  6px `chart` dot, "Early days: 1 visitor so far. Share your link to start seeing trends." 13.5/20 `mist`, and a sm
  **Copy link** (the site's address; "Copied" for 1.6s).
  **Breakdowns**: four cards in a grid of at most two columns 12 apart, each hugging its rows (cards in a row aren't
  stretched to match): Pages (each path by its page's title in site.json, "Home" for "/"; a path no page has any more
  by the path) / Hostnames, Referrers / Campaigns (the three UTM tags as one list), Countries, and
  Technology (Devices / Browsers / Operating systems). The head, 48 tall, its words 18 in, on the rows' line: one
  list's name 500 13.5/20 `paper`, or the tabs as the chat's are, a step over the card (28 tall, radius 6, 10 in,
  13.5/20; the chosen one `home-4` with `shadow-edge`, the rest `home-fg-3`, `home-3` hovered; arrows, Home, End), Technology's after its name; "Visitors" or "Share" 12/16 `ash` at the right. Up
  to six rows (`CARD_ROWS`), 8 in, 36 tall, 10px sides: a bar behind each as its share of the top row (`chart-bar`, a
  soft neutral tint, radius 6, 2 in top and bottom, at least 2%), a country's flag (a globe for Unknown), the
  label 13.5/20 `mist` truncating, the value 500 13.5/20 `paper` tabular (a count, `compactCount`, or a share of all
  visitors, `sharePercent`); each row says it in full to screen readers. Under them, when there's more, a quiet sm
  **View all N** opening the full list in a `Dialog` (480 wide, the range as its description, at most 60% of the
  window tall); Countries' note "From each visitor's time zone, not their IP address." 12/16 `ash` sits on the same
  line. An empty list says why in 13.5/20 `fog`, 18 in.
  **Before the first visit** (not published, published before Analytics, or nobody has come) the dashboard shows as
  always, every number 0 and each list's empty line: never a notice. A failed read is one notice centred 96 down, at
  most 400 wide (the 40px `home-3` tile, radius 8, with the analytics glyph, the title 500 15/20 `paper` and a 13.5/20
  `fog` line 6 under it), by its reason: "Sign in to see analytics" with the white Sign in to
  OriginKit (the account popover), "Another account's site" and "Analytics aren't available" with the database's words
  and no button, else "Couldn't load analytics", "The site's visits couldn't be read just now. Check your connection and
  try again.", the `secondary` Try again and the server's reason under **Show details** (`failureNotice`). While it
  first reads, the three tiles, the chart card and two list cards as `skeleton`s at their real sizes. It reads again
  every 30s while it's on screen, on Refresh, and when the OriginKit sign-in or the publish changes.
  A range the switch doesn't list (Claude's show_analytics: "October 2026") shows as its own segment first, chosen; a range that has ended draws whole (no lighter last stretch, no "(so far)"); the card Claude asked for scrolls into view and its edge lights `focus` for 1.6s.
- **Canvas** (`canvas/CanvasView.tsx`, pure parts in `canvas/model.ts`; the activity bar's Canvas, the `category`
  glyph; a viewer's is `readOnly`: no Add frame, Import, Tidy, Undo / Redo, handles or edit menus, and an empty board
  says "Nothing on this board yet."): a board per project of live frames of the site, notes and groups, on React Flow (`@xyflow/react`, its
  base.css put on our tokens in `canvas/canvas.css`). Covers the preview column like Analytics (the preview and an open
  Code view hidden and inert under it, the Claude panel beside it); mounted the first time it's shown and kept,
  hidden and inert, so its frames don't load again. It's drawn in **the OriginKit look** (the owner's call, 30 Nov
  2026): Inter, glyphs lucide's at 1.6 (canvas.css), text 13.5 where a control or a body says it; its shared
  pieces are `canvas/look.tsx`. **Header** 48px with its inset `rule`, 10 sides: "Canvas" 500 13.5/20 `home-fg-1`, 6 in,
  then the **boards card toggle**: a 32px IconButton with the `panel-left` glyph ("Show boards and layers"); both only while
  the card is hidden (open, the title and Hide are its own, and the header has no rule, as the preview's bar beside the
  Layers card); at the right the text buttons 6 apart and the icon buttons 4 apart, all 32 tall, radius 6. The **Boards
  panel** (`BoardsPanel.tsx`; the owner's call, 28 Nov 2026, in place of a board dropdown) is **the Layers card's design**
  (the owner's call, 30 Nov 2026; every size is that entry's): a full-height card at the panel's left, over the header's
  row too, `home-2` with the card's ring (`PANEL_CARD`) over the panel's edge, radius 14 but for its bottom right (the panel's
  corners 14 with it), 264 wide from 1280 of window (240 under) until dragged (200 to 420, a click on the edge hides it, kept on
  this Mac), sliding in 200ms; open or hidden as the side panel was last left (never hidden or shown, open at 900 or
  wider and hidden under that); under 900
  it sits over the board with `shadow-overlay`. It is the project's side panel (**Side panels**). Its header: "Canvas", Hide boards and layers and New board (adds "Board N"
  and shows it). **Boards**, as Layers has Pages, but for the label's + (New board is the header's alone; the owner's call, 30 Nov 2026): rows with a 14px grid glyph, the shown one
  500 `home-fg-1`, the others muted `home-fg-3` (`home-fg-1` hovered), no fill; how many things each holds at the right in 12/16 `home-fg-4`, 10 in, where the row's ⋮ shows on
  hover (`MoreMenu tone="row"`: 22, radius 4, a 14px glyph, 3 in, `home-6` hovered or open) with Rename (the shared Dialog,
  400 wide, "Rename board", one lg field with the name selected, Cancel and the white Save; a double-click opens it too)
  and Delete in `danger-ink`, never held (the owner's call, 30 Nov 2026): the dim centred alertdialog "Delete “Board 2”?",
  "The board goes, with the 4 things on it. ⌘Z brings it back." (`deleteBoardLine`), Cancel and the `danger` Delete board;
  what's on it goes too, in one undo, and the only board is followed by an empty "Canvas". Then the
  shown board's name as the label and **its tree** (ui/Tree.tsx), its things in reading order: an 18px chevron slot (a
  group's opens and folds its members), a 14px glyph (the device for a frame, `component` a design,
  `notepad-text` a note, `group` a group, `image` / `video` media, `globe` a web page), 8, the name (500 at the
  top level, a member 14 further in by its guide); glyph and name muted `home-fg-3`, `home-fg-1` hovered; a selected one
  `home-fg-1` on `home-5`; empty, "Nothing on this board
  yet." 13.5/20 `home-fg-3`. The whole body scrolls. Over an empty board's grid, centred (the owner's call, 30 Nov 2026;
  it takes no pointer but for its button, so the board still pans, pastes and takes drops): "Nothing on this board
  yet." 500 15/20 `home-fg-2`, 6 down a 13.5/20 `home-fg-3` line, 340 at most ("Ask Claude in the chat for a design, or
  for variations of a section. They land here, and your site stays as it is."; a codebase's "Add a frame to look at your
  pages side by side."), and 16 down, when the page in view has a section, a 30-tall primary button "Make 3 variations of
  Hero 05" (its hero, else its first; `home-3`, `shadow-edge-strong`, 500 13.5 `home-action`) that puts those words in
  the chat's box. **A version being built** (and any design the chat builds itself; one it only edits is never under the Blueprint, its
  new parts alone outlined; neither has a bar under it. The owner's calls, 30 Nov 2026: in
  place of a "Designing" chip on a copy of the original, live as it's made; drawn as the **Blueprint**, in place of
  coloured cursors; 1 Dec 2026: the chat's versions and Try variations' takes alike, and kept as the Blueprint, in the
  app theme's greys, after a plainer grey sketch took its place for a few hours): its frame is the Blueprint until its
  component is first written. Its page and the stage behind it are out of sight meanwhile. The Blueprint then fades out (240ms), and as each save lands the page's new parts
  appear one after another (420ms, 10 up and out of a 4px blur), each shown in the blueprint's language just before: the
  parts still to come outlined where they will be (1px `home-fg-3`, dashed 3 on 4 off, at 0.7), and the one being drawn measured,
  with dotted guides past it to the frame's edges, its dotted outline drawn in over 240ms, 7px hollow square handles and
  its size ("1088 × 84", 10px mono `home-fg-3` on `home-0`, radius 3) under its right end, over it at the frame's foot. All
  greys, one size on screen at any zoom. Reduced motion: still, no outlines, parts there at once. Its words are
  in the bar **under the frame** (the owner's call, 1 Dec 2026: on it, they covered the drawing; "Try variations"), and
  nothing is drawn over a design's foot. No AI picks or ranks. Gone while a paste or an upload lands, a trial or Ask is on. Viewers get the lists without
  + or ⋮. Each change is the op it was, undone with ⌘Z. At the right (both filled `home-2`, so they read as the bar's actions beside its glyphs): **Add frame** (a secondary sm
  Button opening a 280 wide popover, radius 12, 6 in: "Page" (a 32 label, 12/18 `home-fg-3`, 8 in), the pages as
  **pick rows** (`PickRow`: 40 tall, radius 8, 8 in, the title 13.5/20 `home-fg-1`, its path 12 mono `home-fg-4`, a 16px
  radio; `home-4` hovered, chosen `home-5`), "Device"; Device as the `Segmented` control, Desktop, Tablet,
  Mobile and All (the page on all three in a row; no header button of its own); the white Add frame, "Add 3 frames"
  on All), **Import** (a secondary sm Button, the `import-arrow-01` glyph 16 and "Import", opening the shared Menu,
  240 wide, under it at its right: an "Import" label over Code ("A component from the clipboard"; opens Paste; no ⌘V hint, as ⌘V on the board pastes code, media and links alike),
  Media ("Images and videos from this Mac"; the file picker) and Web page ("A live site at its address", B; opens Add
  a browser), each with its 16 glyph, then a separator, Note and Group ("Group selection" with a selection: around it,
  else an empty one); the dialogs they open sit centred, as from ⌘V and B), then Claude's two side by side as 28px IconButtons, glyph only: **Ask** (`AreaIcon`, lucide `scan-eye` as the preview toolbar's Ask, tooltip "Ask about
  an area" with its C cap, `aria-pressed` while on) and **Tidy** (the `broom` glyph, tooltip "Tidy with
  Claude" (both short enough for one line: the owner's call, 30 Nov 2026); the Spinner in the glyph's place while it runs; held with "Nothing on this board to
  tidy yet." on an empty board; then the board fits in view and the toast says "Tidied 9 things into 3 groups", or
  "Tidied by page" when the rules did it, with Undo), then Zoom to fit selected (lucide `focus`, ⇧2; only while something is selected, as the prototype has it), Zoom to fit all (lucide `layout-dashboard`, ⇧1; held with "Nothing on this board to fit yet." on an empty board), Undo (`undo-2`), Redo (`redo-2`), each held while it has no step ("Nothing to undo", "Nothing to redo"; the owner's call, 2 Dec 2026: all three looked usable on an empty board), then the Claude panel's button (**Side panels**). No bar on the board itself: the
  board's toast sits 16 up from its bottom centre. Controls has no toolbar button: a design's ⋯ Show controls (a toggle under Show in Layers, above Rename) turns it on
  or off, remembered per viewer in `originkit.canvas.controls`; off until it's first turned on. A finished playground
  opens it too, with its design selected and the board zoomed to it clear of the panel (the owner's call, 1 Dec 2026);
  that isn't remembered, so the viewer's own setting is back next time.
  **Board**: `bg-board` (#161618, a step under the panel) with a dot grid (`board-dot`, 24 apart); zoom 0.02 to 2;
  scroll pans, ⌘-scroll or a pinch zooms (over a selected frame's page too, which takes the pointer: its page passes
  them on as `board-zoom` and the board zooms around that point, `wheelZoom`, while a plain scroll still scrolls the
  page; a Browser frame's site, which has no bridge, can't); a drag on the empty board draws the marquee
  (`board-marquee` fill, `board-marquee-edge` 1px, the default arrow; Figma's, the owner's call, 30 Nov 2026), picking
  what it touches but a group only when all of it is inside (`groupsNotEnclosed`); ⇧-drag draws it from on top of a
  thing too. Space-drag and the middle or right button pan (the grab hand under Space; no frame's page takes the
  pointer while the board moves, `data-board-moving`). ⇧ / ⌘ add to the selection. Delete / Backspace remove it, a
  group with everything in it (`deleteIds`); ⇧⌘G takes the selected groups alone. ⌘Z / ⇧⌘Z undo and redo (not while
  typing). A refusal or failure is a toast at the board's foot (`bg-overlay`, radius 12, 13/18 `paper`, 6s), said as an Error
  line.
  **Frame**: the page's iframe at the device's real size (1280×800, 768×1024, 390×844) on `app-canvas` until it loads,
  scaled by the zoom; its title bar sits above the box and keeps its size on screen at any zoom (scaled by 1 / zoom),
  and, once zooming out leaves it less room than that under the node above, shrinks to the gap (`titleScales`, from
  the nodes as drawn, a drag or resize included), hiding only under 0.6 of its size, never while selected:
  28 tall, 6 over the box, 12/16, the name `mist` (`paper` when selected, medium), the path `fog` while the bar is at
  least 220 wide on screen (none for Home, whose "/" read as a separator), the device `ash` only when the name doesn't
  already say it (`frameTitle`: a name the app gave on another device shows as the name for the one it's on), then,
  while it's selected or the bar is hovered (Onlook's frame bar), two 22px icon buttons 2 apart, radius 4, `home-fg-3`, `home-3` and `home-fg-1` hovered, named by the app's tooltip: Reload (`refresh-arrow-01`, 14px: its page loads again, its kept picture over
  it until it has drawn) and Open in browser (`export-arrow-02`: its page, or a design's own route, in the default
  browser, playing); none while there's no page to load. Then a
  22px ⋮ (Duplicate; Reload; Open in browser; Device with a check on the current; Always play animation, a `menuitemcheckbox` with the check
  while on, one undoable change; Add to chat, which puts the frame in the composer of the chat in view as a tag at the
  end of the text;
  Delete in `danger-ink`). A frame set to always play has the **Playing pill** on its bar before the ⋮: 20 tall
  `rounded-full` `bg-pill` with a `pill-edge` inset line, a 12px `wind` (`MotionIcon`) in `pulse-green` 6 in, 4, "Playing" 11/14
  medium `mist`, 8 right (the glyph alone in a 20px circle while the bar is under 260 wide on screen); hover
  `bg-pill-hover` `paper`; a press turns it off ("Stop always playing"). Whatever is selected shows in the chat's composer as chips at once
  (no button on the board). Selected, a 2px `board-selected`
  (white) ring on screen at any zoom. A frame not selected alone has a clear cover that takes the pointer (select, drag); the one selected frame is live to the
  pointer and drags by its title bar. A frame whose page is gone says "This page was removed" (14/20 `fog`); while the
  preview isn't Live it says the stage's starting or failed line. Motion: the one selected frame and every frame set to
  always play, while on screen, with the window watched, play (`playingFrames`; never the preview toolbar's Motion
  toggle, which is the stage's and has no sign on the Canvas); every
  other gets the bridge's `motion-pause` with `hold`, an always-playing frame scrolled off the board too. Every frame's
  address carries `?originkit-motion=paused`, so its page's motion gate is paused before any of its code runs (never a
  moment of motion before its "ready"); held, it runs no frame at all after its first 2.5 seconds, and endless CSS,
  Web Animations and videos are paused as they start. Selecting a frame lets it play at once, hovers included;
  deselecting pauses it. An unselected frame shows no hover effects: its cover takes the pointer so a press selects
  and a drag moves it (the page is another origin, so the pointer can't be passed through to it and still drag). A
  frame's page is held out of sight (opacity 0 over `app-canvas`, never a white flash) until its bridge says "ready",
  then fades in over 240ms; its box has `contain: strict` and no filters. While any frame on the
  board always plays, the header's right starts with a secondary sm "2 always playing" after the `wind` glyph (`pulse-green`),
  whose press stops them all, as a frame's own Playing pill stops it (`stopAlwaysPlayingOps`: one change, one ⌘Z
  brings them back); a viewer's, who can't change them, selects them and zooms to them instead.
  **Note**: `bg-board-note` (the attention wash) with a `board-note-edge` inset line, radius 12, 16/24 `bone` 14 in,
  "Double-click to write" in `ash` when empty; a new one opens for writing; resize handles (8px white squares) when
  selected. **Group** (`GroupBody`): a container behind everything: a faint `board-group` surface, radius 12 on screen,
  a dashed `board-group-edge` line (6 / 4, 1px on screen at any zoom, an SVG rect inside the box) that turns
  `board-group-edge-active` (the editor's `highlight`) while hovered, 1.5px while selected, still dashed. It holds its
  members with room around them (contracts' `groupBoxAround`: 32 beside and under, 104 above, where its label and their
  title bars sit, wherever a group is made: Group, Claude's groups, Tidy), and that room is kept on screen down to zoom
  0.25 (`GROUP_CHROME_MIN_ZOOM`; under it the room and the tab shrink with the board, as a frame's content does, so
  the groups Tidy stacks 240 apart never meet, 30px apart on screen at least from 0.25 up), as Figma draws a section: below the zoom it was made for the group is drawn bigger (`groupDrawnBox`: at least 16 on
  screen beside and under its members, and above them its tab row, 48, plus their 34 title bars while they show), and
  that drawn box is the node, so its resize handles (8px white squares) sit on its four corners and its selection and
  drag area are that box. Below zoom 0.35 its members' titles hide, leaving its tab. Its label is a tab 12 in from its
  top-left on screen, inside its top padding, keeping its size down to zoom 0.25 and never over a title. The label: 24 tall `rounded-full` `bg-pill` on its `pill-edge`, the
  lucide `group` glyph 12 `fog`, the name 12/16 medium `mist` (`paper` hovered or selected), how many things it holds in
  `fog`; at most the box's width on screen less 12 each side (320 at most), the name truncating to fit, and shrunk to
  the room where that leaves under 56, hidden only under 0.6 of its size, never while selected (`groupLabelFit`); a
  double-click renames it in place, a drag
  on it moves the group with its members, as the box does; resizable when selected.
  **Design** (`canvas/designs.ts`): a section's code on the canvas, drawn as a frame is (the same title bar, ⋮,
  Playing pill, always-play, motion rule, cover and ring) but its iframe is the design's own route
  (`/originkit-canvas/<id>`). Its title: just the name, then "from Pricing" `fog` while the bar is at least 260 wide on
  screen (the section it was copied from, by its name now); no tag and no device (its ⋮ says the device). Its ⋮: Duplicate (a copy of its
  file beside it, "Pricing copy 2", selected), Device, Background (Site, Dark, Light, the current one checked), Always
  play animation, Add to chat (its chip the `color-swatch` glyph), Send to page, Replace <section> (only while the
  section it came from is on a page), a separator, Delete. Its **background** is what its page is drawn on: Site (the
  site's own page background, a section copy's default), Dark (#0a0a0c, everything else's default: a pasted component
  made for a dark stage never washes out on a white site) or Light (white); the box shows that colour under its
  blueprint and while its page loads, so a dark design never flashes grey or white.
  **Send to page** (`canvas/SendToPageDialog.tsx`): the shared Dialog, 400 wide, "Send Pricing B to a page" and "It goes
  on the page as a section of its own. The design stays on the canvas."; "Page" over the pick rows like
  Add frame's (the page in view first, its path `ash`), Place over the same rows ("At the top", "After Hero"…, the
  last marked "The end" and chosen to start); a refusal an Error line under them; Cancel (quiet) and the white
  Send. Replace's confirm is the centred dim alertdialog naming both ("Replace Hero with Hero copy?", what goes and
  what stays), Cancel and the white Replace. Done, the board's toast says it ("Sent Pricing B to Home", "Hero copy took
  Hero's place on Home") with a secondary sm Show, which goes back to the Outline on that page. The Outline's section ⋯
  **Copy to canvas** (`FrameIcon`, the Canvas tab's glyph) puts the section on the canvas as a design and opens the Canvas on it,
  selected and zoomed to; the empty board's hint says so.
  **Paste** (pure parts in `canvas/paste.ts`): ⌘V anywhere on the Canvas (not in a field), the header's Import →
  Code (always the dialog fresh and empty, its field focused: the clipboard isn't read, so what was pasted last never
  comes back), or text or a .tsx / .jsx / .ts / .js file dropped on the board. Read leniently
  (`pasteLine`: a code fence, a `$ ` / `> ` prompt, quotes, backticks or angle brackets taken off): code; a `shadcn add`
  command by any runner (npx, pnpm dlx, bunx, yarn dlx…) or a registry item's link; or a link to a code file
  (raw.githubusercontent.com's, or GitHub's file page as its raw address, `codeFileUrl`), read as the code with its
  relative files fetched from beside it. Placed centred on the pointer when it came from there (along to the right past
  anything there, `placeAt`), else beside the one thing selected, else after everything, and scrolled into view. A
  paste with nothing to resolve or decide (`needsDialog`: no missing files of its own, nothing that may stop it
  rendering) goes straight on the board, its packages installed, no dialog: its place shows the **Blueprint** at once,
  the design selected once it's there, and the toast says "Added Thing Card · installed motion" with a secondary sm
  Undo (the design taken off again). **Blueprint** (`canvas/Blueprint.tsx`; it draws itself in only while its page loads or it's being made, in view: waiting its turn it's still, off screen there's none): drawn in screen px at any zoom on
  `home-0`: a faint dot grid (`home-line-3`, 16 apart), a rounded dotted card outline drawn in once (`home-fg-3`, 1 dot in
  5) with 7px square handles at its corners and dotted guides (`home-fg-4`) running past them to the box's edges, a 10px
  mono label over it ("1280 × 800 t+1.07s", the clock ticking), and inside a picture box with its handles and size, two
  text lines with dots at their ends, a "TEXT 142×16" bracket box, a turning dotted ring and twinkling dots, each drawn
  in on its own delay in one 3.2s loop (opacity and stroke-dashoffset on masks only); the step bottom left in 11/14
  mono `home-fg-3` after a pulsing 5px dot ("Reading the code…", "Installing motion…", "Compiling…", "Rendering…"). Over the
  design's frame it stays until the page has painted, then crossfades to it; a paste's design keeps the blueprint's
  clock and place. Reduced motion: still, no clock. Otherwise the **Paste** dialog (`canvas/PasteCodeDialog.tsx`)
  opens with what was read, only when its own files are missing or something needs the founder's choice: the shared
  Dialog where every dialog sits (160 down, as Add a browser), one width (520, Add a browser's too, so the two open in
  the same place) in every state so it never jumps sideways when a read lands (the owner's arena pick, 26 Nov 2026):
  "Paste" and "It's read first: nothing is installed or added until you say.". Its body scrolls (at most the window
  less 326) so the foot stays in view. The field (no label: "What to paste" for screen readers) is a **Code field**
  (line numbers, coloured), 104 tall while empty (a place for code) with what it takes two by two under it (each a 14px `fog` glyph and
  12/16 `fog` words: A component's code, A shadcn command or registry link, A picture or video link, A site's address;
  the found card takes that place once it's read), else from 52, growing with its text to 240 (to 124 once something found sits under it),
  lines unwrapped; read by the server 400ms after typing stops (while it's read, the found card's own shape: a 32px
  tile with the Spinner and "Reading it…" 13/18 `fog`; a refusal, Vue, Svelte, HTML or no JSX, as an **Error line**,
  its lead the message's first part). **What was found** is one card under the field: no fill, a 1px `rule` inset edge,
  radius 12, a `home-line-2` edge, its parts ruled apart by the same. Its head: a 32px `bg-pill` tile (radius 8, `pill-edge` inset)
  with the kind's glyph (`code`, `category` for a registry item, `global`, `gallery`, `video-play`), the name 13/18
  medium `paper` and a sm Badge of the kind (Component, Registry, Web page, Picture, Video), or the `warning` dotted
  Badge "Needs files" while its own files are missing; how it was taken under the name, 12/16 `fog`. Then a row each,
  12 in, a 16px `fog` glyph 10 before 13/18 words: packages (lucide `package`), files it adds (`file-code`, `mist`), links
  it got (`tick-circle`), May not render (`danger` in `attention`, the reasons 12/16 `fog` under it). A link in
  the field is asked what it is first: a picture, a video or a page shows its title in the card's head over what Add
  does (12/16 `fog`: "A page on two26.studio: Add puts it on the canvas, live."), and Add to canvas closes the
  dialog and puts it on the board; code or a registry item is read as code; anything else is an Error line ("That link
  isn't code, a picture, a video or a page."). Pasted on the board, a link to a picture or video shows its download as
  an upload does (the box at the video's own shape, "Uploading sea-waves.mp4 · 42%"), then goes on selected with the
  toast "Added a video" and Undo. Read: no Name field: the name from the component ("EmptyStates" →
  "Empty States") 14/20 medium `paper`, renamed afterwards from the design's ⋯ Rename (its title bar turns into a
  22-tall `bg-pill` field, Enter or leaving saves, Escape keeps it); how it was taken (12/16 `fog`: "Adds "use
  client"…", "Exports its component as the design.", "Wraps its JSX in a component.", "Installs Glow Card from its
  registry and draws it as the design."). While its own files are missing, under the card: the 14px warning glyph in
  `warning` beside "This component needs 4 more of its own files" 13/18 medium `paper` over why (12/16 `fog`), then a
  second card of the three ways, ruled apart: **Install from a link** (12/16 `mist`): a monospace Input for a registry item's link or install command with a md Get (held until it reads as
  one, its reason an Error line under it); **Or paste each file's code**: a row per file, as the code imports it
  (a `document-code` glyph, a `success` tick once its code is pasted; monospace 12/16 `paper`, where it'll be written
  after it in `ash` when that says more) and a quiet sm Paste code / Edit code that opens a Code field under it
  (each file's code read again, its own packages and files with it; a file that doesn't read says why in an Error
  line); then what it does (12/16 `fog`: "Adds the design, then AI writes stand-ins for those files only.") and a
  secondary md "Write with AI" at the right, ChatGPT's and Claude's marks before its words stacked as avatars are
  (each in a 20px `app-canvas` circle, the second 6 over the first, a 1.5px `popup` ring between; the Spinner in their
  place while it runs). The
  card's links row says what each link got ("Got glow-card · 1 file", a failure an Error line); the packages row is
  the whole-row disclosure, "Installs motion and clsx" 13/18 `paper` (" · gsap left out" for unticked ones), how many
  are ticked 12/16 `fog` when there are several, and a 10px chevron (turned 90° open), opening to rows of the 16px
  Checkbox, all ticked to start, the name 12/16 monospace `paper` and "pnpm add clsx · for thing-art.tsx" 12/16 `fog`
  at the right, radius 8, hover `bg-overlay-hover`; no Device (a design starts at Desktop; its ⋯ Device changes it).
  Foot: at its left, while it works an 88×44 blueprint (`rounded-control`, a `rule` inset line) and, while files are
  missing, the reason 12/16 `fog` ("Add its 4 files first, or write them with AI."), Cancel (quiet) and the white
  Add to canvas (held
  then; "Installing motion…" while pnpm runs); the dialog closes once the design is on the board, selected, with the
  toast. A failure stays in the dialog as an Error line. After Add, a page that can't resolve a package (one not
  left out) installs it once by itself ("Installed three for Gauge." in the toast); a package left out leaves a sticky
  toast saying so with no action; its own files missing, a sticky toast with a secondary sm "Write with AI"; a
  real error in its code, a sticky toast (no 6s timer, a 28px × at its end): "Gauge has an error in its code: …" with a
  secondary sm Fix with AI. Either runs only when pressed (or at once after the dialog's Write with AI):
  "Claude is fixing Gauge…" / "Claude is writing Gauge's missing files…" with the Spinner, then "Gauge renders now.",
  or the new error with its action again. While its code can't compile (an import nothing provides, which would fail
  every page of the preview) it waits beside the design's file and the frame draws a plain note on the site's own
  background: "Gauge can't be drawn yet" 18 over a line per missing import 14, centred, system type.
- **Select from canvas** (`canvas/CanvasPicker.tsx`, `chat/canvasFrames.tsx`, pure parts in `canvas/attach.ts`): the
  Claude panel's + menu's third row ("Add menu"; the Canvas's frame glyph; only in
  a project). It opens the shared Dialog, centred, 1040 wide, in the tab's layer (`portal`, so the sidebar never draws over
  it): titled "Select from canvas", the boards as the Canvas's
  tabs (with how many are picked on each) when there's more than one, then the board read only in a 560-tall (at most
  the window less 260) `rounded-[12px]` well with a `rule` inset line: pan and zoom as on the Canvas, nothing drags or
  edits; every frame its live page, paused (`motion-pause`) and covered, its title bar as on the Canvas. A click picks a
  frame (the 2px white ring), ⇧ / ⌘ add more, a drag draws the marquee; picks are kept across boards, the attached ones
  start picked. Foot: the note ("2 of 12 picked.", past 12 the cap in `destructive`), Cancel and the white "Add 2
  frames" (held with no pick or past 12). An empty canvas: a centred line, a hint and the white Open Canvas, which
  closes the dialog and opens the Canvas view. The picks are chips at the start of the line (`COMPOSER_CHIP`, the
  `category` glyph 14 `fog`, the frame's name, its x); the next send takes them and clears them; past 12 from Add to
  chat a line under the box says so. The sent message lists them over its words as 24-tall `bg-pill` pills with the
  glyph and name, as the OriginKit entries are.
- **Controls** (`canvas/ControlsPanel.tsx`, pure parts in `canvas/controls.ts`): a design's props, Storybook's way.
  While Controls is on (a design's ⋯ Show controls) and one design is selected, a 300-wide panel at the board's right, 12 in from its edges, on
  `bg-overlay` with `shadow-overlay`, radius 12, the card header (`ui/PanelHeader.tsx`), 14 in, rules `home-line-2`,
  fields radius 8: a 48 header over its line ("Controls" 500 13.5/20
  over the design's name 12/16 `fog`; a quiet sm Reset all while anything is set; the 28px ×, which turns Controls off),
  then a Background row ("Background" 12/16 `mist` and an sm Segmented of Site, Dark, Light, as the ⋮'s), then a row per prop its code declares, 10 / 10 over a `rule` hairline: its name in words 12/16 `mist` ("Glow color";
  its comment the tooltip) with a 20px round reset (`rotate-left` 12, `fog`) while it's set, then its control: a few
  short words as the sm Segmented, stretched; more as a 32-tall field-look menu button (`bg-field`, an `input` inset
  line, the value, a turned chevron) opening the Menu; a switch with "On" / "Off" 13/18 `fog`; a number as an md Input,
  or with a range its code makes evident a slider (a 4px `smoke` track, a 14px `paper` thumb) and a 64-wide Input; text
  as an md Input; a colour as a 28px swatch (radius 8, a `rule` inset line, the native picker under it) and a mono
  Input of its value; a list of colours as a row of swatches. What it can't edit is one line under them, 12/16 `ash`
  ("Not editable here: onReady (() => void)."). A change shows in the design's frame at once (no reload) and is saved
  as one undoable change when it's let go (a slider on release, a field on Enter or leaving, a choice at once); ⌘Z
  takes it back. "Reading its props…" with the Spinner first; a design whose component takes none says so 13/18 `fog`.
  The design's ⋮ has Controls too (after Add to chat), which turns it on.
- **Browser** (`canvas/BrowserBody.tsx`, `canvas/BrowserAddressDialog.tsx`; the desktop's `canvas-browser.ts`): another
  site's page, live on the board, Onlook's way. It goes on by pasting its address (⌘V, a drop, the Paste dialog) or
  **Add a browser**: the shared Dialog, 520 wide (Paste's width, at the same place), "Add a browser" and "A live web page on the canvas, to look at
  beside your own. https only.", one lg Input reading as an address bar (the `global` glyph 16 `fog` inside it at the
  left, the words 34 in; "example.com"), the foot's note "https:// is added when you leave it off.", a refusal as an
  Error line under it ("That address won't open here." and why: http, this Mac, a private network), Cancel and the white
  Add to canvas (Change address reuses it with Open). It's placed as a paste is, 1280×800, selected, and the toast
  says "Added Two26 Studio" with Undo. Its title bar is a frame's: the `global` glyph 14 `fog`, the page's title 12/16
  medium `mist` (`paper` selected), its host `fog` while the bar is at least 300 wide on screen, then three 22px (radius 4)
  buttons, Back (`arrow-left-02`), Reload (`refresh-arrow-01`) and Open in browser (`export-arrow-02`: the default
  browser at the address it shows now, scrolled where it is here by a text fragment of the line at its top,
  `pagePlace.ts`), `fog`, hover `bg-hover` `paper`, and the ⋮
  (Rename, Change address, Copy address, Duplicate, Add to chat, Delete in `danger-ink`). The page fills the box on
  `app-canvas`, fading in over 240ms once it's ready; it's laid out at the box's own width in CSS px at any zoom (its
  element as big as the box is on screen, the page zoomed to match once the board's zoom holds still 150ms), so it's
  sharp, not shrunk. Unselected it has a clear cover (a press selects, a drag moves); the one selected is live to the
  pointer and the wheel and drags by its title bar; resize handles as a note's (at least 320×240). Muted unless it's
  the one live; hidden while off screen. A page that can't load says why, 14/20 `fog`, centred. Anywhere without the
  desktop app (the browser-only UI) it's a still card: the globe 24 `fog`, the title 14/20 medium `paper`, the address
  13/18 `fog` and an underlined Open in browser; Select from canvas shows that card too, never the live page.
- **Pictures and videos on the Canvas** (`canvas/MediaBody.tsx`, `CanvasView.tsx`'s `MediaNode`, pure parts in
  `canvas/media.ts`): the header's **Add media** (a 28px IconButton after Paste, the `gallery-add` glyph, tooltip "Add
  pictures or videos (or drop them on the board)": the file picker, several at once), ⌘V of copied files and a drop
  from Finder (at the drop point). Each gets its box at once, its own aspect with the longest side 640 (along past what's
  there, never stacked): while it goes up the box is `app-canvas` with a 1px `rule` inset edge and a 60% wide bar 4px
  on screen (`rule` track, `paper` fill), its title above it the Spinner and "Uploading clip.mp4 · 42%" 12/16 `mist`.
  Then it's selected, and the toast says "Added a picture and a video" with Undo; a file the canvas can't take is a
  sticky toast in plain words ("“notes.pdf” isn't a picture or video the canvas takes (PNG, JPEG, WebP, GIF, AVIF, SVG,
  MP4, WebM or MOV).", "… is too big: a video on the canvas is at most 100 MB."). On the board it wears a frame's
  chrome: the title bar above the box (the `gallery` or `video-play` glyph 14 `fog`, the name 12/16 medium `mist`,
  `paper` when selected) with its 22px ⋮ (Rename, which makes the title a field; Replace; Duplicate; for a video
  Always play, a `menuitemcheckbox`, then the Playing pill on its bar as a frame's; Add to chat; Delete in
  `danger-ink`), the 2px white ring when selected and React Flow's resize handles, which keep its aspect (⇧ frees it).
  The picture or video fills the box (`object-contain` on `app-canvas`, a video on black). A video is muted and loops,
  shows its first frame until it plays by the frames' rule (selected alone, or Always play, on screen, the window
  watched) and never shows the browser's controls (it drags and selects like any node). A file that can't be read shows the kind's
  glyph 24 `fog` and "This file isn't on this Mac." 13/18. In Select from canvas pictures and videos can be picked like
  frames (a video still), and their chips and the sent message's pills wear the `gallery` / `video-play` glyph.
- **Page switcher** (drawn as "Project view, the prototype's look" says; `PagesMenu.tsx`: `ToolbarPageSwitcher`, `AddPagePopover`, `RenamePageDialog`, `RemovePageDialog`), in the preview
  toolbar: a 32-tall pill, 10px sides, a 16px page glyph, 6px, the page's title 13/20 `mist` whole up to 160px
  (only a longer one truncates; "Home" never reads "Ho…"), its path 12/16 `ash` tabular (not on Home, whose "/" says nothing; dropped first, under
  900px of column) and a 12px `fog` chevron; it never shrinks; hover `bg-pill`, open `bg-pill-hover text-paper`; 40% and inert until
  Live. It opens the shared **Menu** (260 wide): a row per page, Home first (its title, its path as the hint, the check
  on the page in view), a hairline, then **Add page** (plus glyph) and on any page but Home **Rename page** (pencil)
  and **Delete page** (`danger-ink`, trash), the same words and dialogs as the Outline's page rows. Picking a page shows it in the frame. **Add / Rename dialog** (the shared `Dialog`
  with `scrim="dim"`, a light dim and no blur, `centred`, no ✕): 400 wide; its `media` a 36px page-glyph tile (`bg-pill`
  on its `pill-edge`, radius 10, the 18px glyph `paper`), 16 down "Add a page" / "Rename the page" in `text-heading`, one
  13/18 `fog` line ("Gets its own address. Link it from the navbar or footer." / a rename breaks links to the old
  address). 16 down the title: one big field (`Input`, 44 tall, 13 sides, 15/22, "Page title"), focused. Add page only:
  10 down the quick picks (`pagePicks`: About · Pricing · Contact · Blog · FAQ, those whose path the site doesn't use),
  26-tall pills 6 apart, `bg-pill` on its edge, 12/16 `mist`, hover and picked `bg-pill-hover` `paper`; a press fills the
  title. 14 down the **address**, the page's real one: a quiet row on a `rule` outline (32 tall at least, radius 10,
  10 / 4 sides, 4 above and below), "Address" 12/16 `ash`, then mono 12/16 the published site's host in `ash`
  (`siteHostOf` publish.json's url; none unpublished) and the path in `mist` ("/…" in `ash` before a title). The path
  is the line's news, so it's never cut (#30): the host gives way first, shortened with "…" and gone when there's no
  room, and a path longer than the row wraps onto a second line (the row grows); the whole address is its tooltip. Then
  **Edit** (a 24-tall 12/16 `fog` pill, hover
  `bg-pill`), which turns the row into "Address" and a md mono path field, focused. The path follows the title until
  typed (`suggestedPath`), typed text read as a path (`typedPath`); a refusal is a 12/16 `destructive` line under it. The
  footer: a quiet Cancel and the white **Add page** / Save (md, the Spinner while it saves), held off with its reason
  as the tooltip (`pageSaveBlocker`: no title; an address that isn't lowercase words joined by dashes; another page's)
  while it can't save; Enter submits. **Remove confirm**: the same dim, centred `Dialog` as an `alertdialog`, its tile the
  trash glyph on `danger-wash` (`danger-edge` ring, `danger-ink`), "Delete the About page?", what goes with it, then a
  quiet Cancel (focused) and the `danger` Delete page. Escape or the scrim closes either.
- **Catalog view** (`CatalogView`): covers the stage and the Claude panel while open (both stay mounted under it,
  `invisible` and `inert`, so the site doesn't reload and a Claude run goes on), fading in over `void` (`animate-view-in`,
  200ms) on `bg-app-panel`. Header 64px with no rule (24 / 16 sides, 16 gaps): "Add a section" in `text-title`, a
  340 × 36 search pill (`bg-pill` on its `pill-edge`, `composer-focus` edge while typed in, 16px `ash` lens, 14/20,
  "Search 92 sections"), and at the right Back to preview (a pill, an "esc" chip 20 tall on `bg-pill` 11/14 `fog`
  after it); Escape also closes it. Cards are soft (`rounded-panel bg-sheet shadow-card-soft`, 6px in, the poster
  `rounded-[12px]`, a 40px name row with no rule), lifting 2px to `shadow-glass` on hover; a failed or added add rings
  them in `attention` / `success`. Body: a 200px **rail** (8 / 8 in, no rule, no scroll bar), its rows 34-tall pills
  (`bg-pill-hover` chosen, `bg-pill` on hover): "All 92", then "Not on the page yet" and "On the page" (12/16 `ash` labels, 14 over and 4 under, 10 in),
  each listing its categories in reading order as 32-tall rows (10px sides, 14/20 `mist`, the count 12/16 `ash` at the
  right; chosen `bg-active text-paper shadow-selected`). The **grid** (24 / 16 in) shows one group per category in the
  rail's order: its name 14/20 medium `paper` + count 12/16 `ash`, 12 over the cards, groups 24 apart; All shows one
  row of each ("Show all" 13/16 `fog` at the right opens the category), a category or a search shows all. Columns as
  many as fit at 220px, 16 apart. **Loading**: skeletons at the real size, never a "Loading…" line: eight rail rows
  (bars of varied width and a count) and two groups of a row of cards (a 16:10 block and a name bar), `bg-white/4`
  radius 6, pulsing (still with reduced motion). **Card**: `bg-card border-smoke rounded-card`; hover `card-hover`
  with the `card-hover-border` edge, 1px up and `shadow-float` (200ms `ease-out-soft`), the poster 3% larger (400ms);
  its description is the tooltip. The 16:10 **poster** (`object-cover`, a 1px `white/8` inset outline so a dark poster
  keeps its edge) pulses `bg-white/4` until it loads, then fades in (400ms); with no poster, "No preview yet" (see the
  OriginKit picker). Over the poster, centred, a 28-tall round pill (11px sides, 13/20 medium, `shadow-float`): **Add
  to page** (`bg-primary` black text, a 14px plus) fading in and rising 4px while the card is hovered or focused;
  **Adding…** (the Spinner, `bg-popover paper`, the poster at 35%) while it installs; **Added to the page** (a drawn
  `success` check, over a `black/30` veil, the card's edge `success/50`) for 1.5s. Under it a 44px bar behind an inset
  `border` rule: the name 14/20 `paper` and at the right a 24px radius-6 plus in `ash` that lights up (`bg-hover
  paper`) with the card, or a triangle + "Daily limit reached" / "Not signed in" / "Couldn't add" in `attention` with
  the card's edge `attention` when that add failed. Loading skeletons are the `skeleton` utility; Back to preview, the
  empty state's action and the strip's Sign in are the primitives' secondary `Button` (md, md, sm). **No match** for a search, and a catalog that didn't load, are the
  empty state: a dashed `smoke` `rounded-card` at least 240 tall, centred: a 32px `bg-obsidian` radius-10 tile with a
  16px glyph (the lens `fog`; a triangle `attention`), the title 14/20 medium `paper` ("No sections match “zzz”", "The
  catalog didn't load"), a 13/18 `fog` line, and 16px under one 32-tall quiet button (Clear search, Try again). **Strip** over the grid for
  the last failed add: the day's limit and signing in are `bg-attention-wash rounded-lg`, at least 40 tall, 12px sides,
  13/20: a 14px `attention` triangle, the lead in `attention` ("Daily limit reached.", "Sign in to OriginKit to add
  sections.") and the rest `mist` (OriginKit's own message). Signed out, the strip has a quiet **Sign in** (26 tall)
  that opens the OriginKit account popover, then "or run … in Terminal" 12/16 `fog` with the command mono 12/16
  `paper` on a 24-tall `bg-obsidian` chip with a 20px copy button; signing in clears the strip and the cards' "Not
  signed in". Any other failure is the
  quiet destructive wash (`danger-wash`, `danger-edge`, 13/18 `danger-ink`) with the CLI's output mono 12/18 under it.
- **OriginKit picker** (`OriginKitPicker`, chat/; the composer's Add from OriginKit; pure parts in references.ts): the
  library as an asset browser (Raycast's, Linear's, Framer's insert panel), a modal over the whole window, portalled to
  the body, on `bg-overlay-scrim`: the Overlays surface (`bg-overlay shadow-overlay`, 20 round), at most 1120 × 760 and
  shrinking with the window, 48 clear of each side and of its top (clear of the traffic lights and the tab strip) and 88
  of its foot (`min(1120px, calc(100vw - 96px))` by `min(760px, calc(100vh - 136px))`, the owner's call, 27 Nov 2026),
  its grid's columns following its width, growing in with `animate-menu-in`. `role="dialog"`,
  `aria-modal`, named "OriginKit"; opening focuses the search, Tab stays inside, Escape (the preview first), the scrim,
  ✕ and Cancel close it without touching the composer and focus goes back to the button; Add closes it with focus in
  the box. Rules between its parts are 1px `overlay-edge` insets. **Header** one 52px bar, the only chrome above the
  previews (12 in, 8 gaps): the rail's toggle (an `IconButton`, lucide's 16px `panel-left`, "Show categories" /
  "Hide categories", `aria-expanded`), the 16px FlameMark 8px before "OriginKit library" 13/18 medium `paper` (kept for
  screen readers only under 1000px wide, so the search keeps its room), the search, the kind switch, the **How to use
  AI search** `IconButton` (a 16px question glyph) and the ✕ `IconButton`. "Find a component" / "Find a section" is an
  `sr-only` heading: the placeholder and the switch say it to the eye. **Rail** shut
  when the picker opens (the grid takes the whole width); the toggle opens and shuts it, remembered per viewer
  (localStorage `originkit.picker.rail`), its column sliding 0 ↔ 208 in 200ms `ease-out-soft` (at once with reduced
  motion), inert while shut; its rows keep their 208 so they never reflow as it slides. Open: 8 in, scrolling on its
  own: 28px rows, 13/18 `fog` (`paper` on hover), 8 round, the count 12/16 `ash`
  tabular at the right; the chosen row `bg-active` with medium `paper` text, like the switch. "All 863", then the components under
  headings 12/16 `ash` (Effects: animation, background, border, cursor, loader; Text and media; Interface: core,
  button, interactive elements, games; More for anything new, 12 above each), the sections one list in reading order.
  **Search** (in the header): the library's AI search, the app's compact field, at most 520 wide × 32: `bg-field`,
  radius 8, a `field-border` inset edge (`focus` while typing in it), 13/18. At its left a "+" `IconButton` ("Search
  with a picture") opening a `Menu`: Upload image (the file picker; a paste or a drop on the picker works too) and,
  only when the host passes `pickArea`, Select an area (the picker hides, still mounted, while the host takes a
  screenshot of part of the site; the picture then searches like an uploaded one, a cancel leaves all as it was). While
  the AI ranks, the Spinner beside the +. A picture sits in the field as a 28-tall chip (its 22px thumbnail, ×). The
  13/18 placeholder says what works ("Describe what you need: a logo marquee, a 3D pricing card…" / "Describe a section:
  a pricing table with a toggle…", cut with an ellipsis when narrow); a 24px × clears what's typed, and so does Escape
  in the field (Escape with nothing typed closes the picker); the ⌘F key hint (11/16 `ash` in an edge) only while the
  field doesn't have focus. The **kind switch**, right of the search, at
  `Segmented`'s md metrics (a 32-tall `void` track, 2 in, 28px segments, radius 10 / 8; still a `group` "Kind" of
  `aria-pressed` buttons, since each carries a count): 13/18 "Components" / "Sections" + the count 12/16 (the chosen one
  `bg-active`, medium `paper`, its count `fog`; `ash` on the other). **How to use AI search** opens its **Step guide** (`chat/AiSearchGuide.tsx`, its words in
  `chat/aiSearchGuide.ts`; Escape closes it alone, the picker stays): six steps, each with a drawing of the picker's own
  parts (its search field with the sparkle, result posters, the + menu, a page with an area picked, your site's
  colours, ticked results and Add) and a chip that does it (closing the guide): Describe the effect (Try “a logo strip
  that scrolls”), Say where it goes, Search with a screenshot (Upload image), Select an area (only with `pickArea`),
  It knows your site, Tick several, then Add (⌘F jumps back to the search). An example chip goes in the search and
  is searched at once; Upload image and Select an area do what the + menu does.
  **Grid** (20 in, rows starting 14 under the header): groups (name 13/18 medium `paper` + a plain count 12/16 `ash`,
  "Show all ›" 12/16 `fog` with a hover fill at the right, which picks that category; 24 apart), All one row per category (the rows name the categories, so All
  reads as an index even with the rail shut), a category all of it under a 48px heading that stays below the header while
  its cards scroll: a small back `Button` ("‹ All components", named "Back to all components" / "sections"), a 13/18
  `ash` "/", the name and count; it returns to All at that category's row, focus on its Show all; two to five columns of at least 180, 16 apart
  across, 20 down: five across the picker, four beside the open rail or in a narrower window, three with the rail open
  in a 960 window. **Card**: a toggle button (`aria-pressed`): the 16:10 poster, 12 round with a
  1px `overlay-edge` inset edge (lazy, pulsing until it loads; gallery poster, then plain poster; with neither, "No
  preview yet"), then the name 13/18 `mist` (`paper` on hover) 8 under it, no category line (the heading above says it), no footer
  block. Hover lifts the
  poster 2px with `shadow-overlay` and shows a 24px preview button (14px expand glyph, `fog`) at the
  end of its name's row, in the category's place, never on the poster; an entry with a clip (the registry's `preview`) plays it by itself, muted, looping and inline,
  while at least a quarter of its poster is in the grid's view (`playingCards`: every card in view; `AUTOPLAY_CAP`, 20, is only a ceiling above a screen's worth), fading in over the poster in 200ms once its first frame plays (no black flash); it pauses out of view,
  and its video is only there within half a screen of view (none further away, freeing the decoder). Nothing plays
  while the picker is hidden (Select an area) or the window is in the background. With reduced motion nothing plays by
  itself: a 26px round `bg-overlay` ▶ (12px play glyph, `mist`, ‖ while it plays) 8px in at the poster's bottom left
  plays it; keyboard focus rings the poster 2px in `composer-focus`. Hover or focus shows an empty
  22px tick ring 8px in at the top right, where the check lands. Ticked: a 2px `highlight` ring 2px outside the poster,
  the 22px round `highlight` badge with a 12px black check, and the name medium `paper`; the ring, check and Add's white
  land at once (a tick is a state; only hover eases). **Preview**
  (the expand button, or Space on a card): a sheet over the rail and grid, in 160ms, a quiet Back at its top left; the
  entry's live page big (14 round, 16:10) beside a 300 column (stacked under 880): originkit.dev's
  `/preview/<slug>?embed=1` (`&kind=section` for a section) in a lazy frame sandboxed to scripts and its own origin,
  faded in once it loads over the clip looping on the poster (the poster alone with reduced motion), and a 24-tall
  `bg-overlay` label 10px in at the top left, 12/16 `mist`: the Spinner and "Loading live preview", then a 6px
  `success` dot and "Live preview". A page that hasn't loaded in 8s gives way to the clip ("Preview clip"; with reduced
  motion the poster and the ▶) or, with none, the poster; the name `text-heading` `paper` (the sheet on `bg-popup`, the dialog's own fill), "Component · Cursor" 13/18
  `fog`, "Already in this project" (a 24-tall `overlay-hover` pill, 12/16 `mist`, a check) when the project has its
  file, the description 13/20 `mist`, a component's usage hint in a 12-round `overlay-hover` block ("How to use it"
  12/16 `ash` over 13/20 `fog`), then the lg primary **Add to message** (a secondary Remove from message when it's
  ticked), which ticks it and goes back to its card. **Footer** the tray, 52px (20 in on the left, 12 on the right), away
  while nothing is ticked (the grid runs to the bottom edge) and sliding up with the first tick, down with the last
  (its row 0fr ↔ 1fr, 200ms `ease-out-soft`, at once with reduced motion; hidden it's inert and `aria-hidden`, and
  undoing the last tick from the list's × puts focus in the search): the ticked ones as a **stack** of round posters
  (28px circles, 8 overlapping, each ringed 2px in `popup`; the first four, then a 28px solid `onyx` circle "+N"
  12/16 `mist`, on top), a button ("Show the selected ones", `aria-expanded`), then "6 selected" 13/18 medium `paper` tabular, and at
  the right a quiet **Cancel** and the white **Add 6**. Pointing at the stack (or pressing it) opens **the list** over
  the grid, 8 above the stack's top, its left 12 in: a 300-wide popover (`POPUP_SURFACE`, 12 round, `animate-popup-in`
  from its bottom left, at most 360 tall, scrolling): a 40px head ("Selected" `POPUP_HEADING`, the count 12/16 `ash` at
  the right), then a row per ticked one (8 round, `hover` on hover): its 32px round poster, the name 13/18 `paper` over
  "Component · Animation" 12/16 `fog`, and the 20px × (`RemoveChip`, "Remove …"). It stays while the pointer is on the
  stack or the list and shuts 160ms after it leaves both; Escape shuts it before anything else. **Keys**: ⌘F the search, Down from it to the first card;
  the arrows across the cards as drawn (up and down to the nearest card in the row above or below), Enter ticks, Space
  previews, ⌘Enter adds. A search narrows the kind's cards at once by name, slug, category, description and tags ("No
  components match “x”. 3 sections do." when the other kind has some); the ticks persist across search, category and
  kind, and opening the picker ticks what the composer already has. While the catalog loads, the rail and grid are
  skeletons (cards at their size); a failure is its message 13/18 `destructive` and a ghost Try again. The list loaded
  last shows at once the next time, refreshed behind it. **AI search**: the field takes a description; Enter, or three
  words or more resting 400ms, asks `catalog.search` too (a newer search ends the one before), and its answer sits over
  the usual results as **Best matches**: a 14px `agent` sparkle, the 13/18 medium title and a small `Badge` "AI" in
  `agent`, then the picks as cards in rank order, each with why it fits (12/16 `mist`, two
  lines) in place of its category; while it ranks, "Finding the best fits…" (`chat-shimmer`) and a row of skeleton
  cards; in the router's order (no Claude Code, too slow, an answer that didn't read) "Closest matches" with no sparkle or
  badge and a 12/16 `fog` line on why; a failure, its words and a quiet sm Try again; 28 under it the usual groups.
  **A picture**: a 22px round ghost image button (14px gallery glyph, `ash`, `paper` on an `overlay` hover) at the
  field's end, a paste into the field or a drop anywhere on the picker takes one screenshot (PNG, JPEG, WebP or GIF up
  to 8 MB, a new one replacing it), shown as a 22-tall chip at the field's start (an 18px round thumb and the composer's
  ×; Backspace in an empty field removes it), and searched at once with the words, if any; a refused file says why in
  12/16 `attention` over the grid.
- **Role badge**: see the badge table; `h-[23px] px-2 rounded-full border text-xs`. A failed install turns the pill rose (`update-failed-*` tokens): the surface `update-failed-surface` with a rose edge, the "!" glyph and Try again in `update-failed` with dark ink. The pill opens no popover: its words are plain (a failure's reason is their tooltip), and the downloading pill shows a ghost × on hover or focus that cancels the download. The popover stays on the version row and the status bar.

### 404 page (`pages/not-found`, 8 Dec 2026)

Shown for any address the app doesn't know (the router's `*`, which used to bounce to Home), and inside the draft preview as
a site's own 404 page (`/draft?page=404`; the Layers panel and the address bar's page menu list "404" and follow it). One
component, `NotFound`, sizes itself to whatever box it's in (a size container: `cqw` / `cqh`).
- **Behind:** six empty frames, 1px `home-line-1`, corner 12, 16 apart, running off every edge, masked out from 30% to 74%
  down: a canvas that has run out.
- **The open window:** up to 720 wide (70% of the box, never under 520 unless the box is), from 23% down (40–280), `home-0`,
  corner 16 at the top only, a 1px `home-line-3` edge fading out toward the bottom. Its top bar is 64 tall (52 under 600 wide),
  `home-2`, a `home-line-2` rule under it: the 28px mark at the left, three 64 × 8 pill stubs and a 72 × 24 button stub at the right.
- **404:** a drawn 4 · flame · 4 (Inter's bold 4 as one outline; the flame is the mark's outline), `home-5` with the flame a
  step brighter (`home-line-4`), fading out at the foot; 240–400 wide.
- **Words:** "This page has gone out", 600 32–44 / 1.1, −0.04em, balanced; under it, 16 down and at most 400 wide, "The link may be
  wrong, or the page has moved. Head home to pick up where you left off." in `home-fg-2`.
- **Back to Home:** 32 under the words, 36 tall, corner 10, 16 in, 13 / 500, `home-action-fg` on `home-action` (`home-action-hover`).
  Full screen it goes to Home; in the preview it opens the site's Home page instead of leaving the editor.

## Motion

- **One motion spec** (OriginKit Builder), all on `ease-out-soft`, each with its `motion-reduce:` fallback, nothing on
  load: a popover or dropdown menu (`@` and `/`, a field's suggestions and a submenu too) grows in over **250ms** from
  0.97 and the corner by what opened it, and leaves in **150ms**, fading to 0.99 (transitions.dev's Menu dropdown:
  `animate-popup-in` / `-out`, a menu's as `DROPDOWN_IN` / `DROPDOWN_OUT`, kept on screen by `Presence`; the owner's
  call, 30 Nov 2026); what else comes up over a surface (the stage's cards, the Motion panel, the ask bar)
  grows in for 160ms with a 4px drift (`animate-menu-in`) and leaves in 120ms on opacity (`animate-menu-out`); a
  full-window view (a canvas frame's Preview, a variation up close) fades; a drawer slides back the way it came
  (150ms); a tooltip moves as "Tooltips" says; a panel opens in
  **200ms** of transform (`animate-panel-in-left|right|up`); a popover's faces swap with a crossfade (the old one out
  in 120ms, the new one in over 160ms, `animate-fade-out` / `animate-fade-in`) while the box's height tweens 160ms
  (`FaceSwap`), so it never jumps; a row new to a list, or a hint turning on, fades in 160ms (`animate-fade-in`, no
  stagger); a press scales to .96 in 120ms. Menus: arrows, Home and End move the highlight, Enter or Space picks,
  Escape closes with focus back on the trigger.
- Little, fast, purposeful: an editor is used all day, so motion only confirms an action, shows where something went,
  or keeps a change from jumping. Nothing animates on keyboard shortcuts or on page load.
- One curve, `ease-glide` (`cubic-bezier(0.23, 1, 0.32, 1)`); press feedback 120–160ms, small reveals 150–200ms, a
  one-time highlight fade up to 600ms. OriginKit Builder's own (apps/web globals.css): `animate-view-in` (the catalog over the preview and the popover's swapped content, 200ms), the
  problems box's grid-rows tween (250ms) and the session popover gliding between its triggers (250ms). The builder's Claude panel moves on `ease-out-soft` (`cubic-bezier(0.22, 1, 0.36,
  1)`, theme.css), the curve its menus and the sliding pills already use, so the panel and its menu
  move as one; its own motion lives in apps/web's globals.css: `animate-chat-fade-in` (opacity from 0, 240ms),
  `animate-chat-check` (a check's stroke drawing, 360ms), `chat-shimmer` (the "Thinking" sweep) and `scrollbar-none`. Animate `transform` and `opacity` only, with two exceptions that exist to stop
  a jump: the sliding pill (its width / height follow the item, `--tabs-dur` 250ms on `--tabs-ease`) and
  `useWidthTween` (an inline item whose content changed size: held at the old width, tweened 250ms, then released).
- No layout shift on a state change: a control's label does not grow when it turns on (the detail goes to the tooltip
  and accessible name); where the size really changes, tween it (`useWidthTween`). A newly added item (a filter
  condition) is scrolled into view.
- One moving surface, not two: popovers of the same kind share one popup that glides to the next trigger and swaps
  its content (tooltips; the inspector's colour fields via `PanelColorGroup`, `.spatial-popover-*`), and lists share
  one sliding highlight (menus, list selects, the views list, settings tabs).
- State only what the design draws: no extra hover fill or focus ring on a row the design leaves plain. Inside a
  Radix menu the hovered row is also the focused one, so a `focus-visible` ring there shows on hover.
- Every motion has a `motion-reduce:` fallback (a plain fade or nothing); hover-only motion sits behind
  `@media (hover: hover)`.
- A button that waits widens by its spinner and glides there (`LoadingFaces` + `useWidthTween`, see Loading buttons);
  a surface that grows from a trigger is one surface (the Feedback pill → card, on a spring), not a pill under a modal;
  a row leaving a list slides shut where it was (`ArchiveExitRow`); a flash that must be seen gets a stroke as well as
  a fill (`animate-panel-stroke`). A frame that loads (the Embed preview) fades in over the page behind it, never over
  white.

## Do

- Build new UI in the OriginKit look, and move a component to it when you change how it looks (the `originkit-ui` skill).
- Put a control two steps over its surface, or one and a line; draw the line round a whole box with a shadow ("Lines and outlines" says which), never a border.
- Explain a field with its `info` (an (i) by the label), never a line under it.
- Give a tooltip its `kind`, keep a hint to one short line, and show a control's shortcut with `KeyTip` ("Tooltips").
- Compare with the prototype by measuring (the skill's `measure.cjs`), at rest and hovered, then look at it at 4x.
- One primary button per view; everything else ghost or plain text.
- Step surfaces up in small increments (canvas → sidebar → card → popover) instead of adding color.
- Borders only for fields, dashed edges, open sides and one-sided dividers; `shadow-float` only on floating surfaces.
- Corners by their `rounded-*` names ("Corners"), never a number.
- Meta in `home-fg-3`, body in `home-fg-2`, titles in `home-fg-1` (by role: `fog`, `mist`, `paper`).
- Say what happened with `toast()` (bottom centre; `position` for another corner), ask "are you sure" with
  `ConfirmSheet`, hint a control with `Tooltip`, show a wait with `LoadingFaces`, show a select's list with
  `PanelSelect variant="list"` or `@forms/ui/menu`. Each of those is one shared look.
- Let a quiet destructive action be a wash (`danger-wash` + `danger-edge` + `danger-ink`); the solid coral button is
  for the confirm itself.
- Tell the person what a change will do before they commit to it (Delete form's caution strip, a greyed field's tooltip), in one short
  line, not a paragraph.
- Keep a control's size when its state changes: a label that turns on, a count that appears, a value that changes; or
  tween it (`useWidthTween`).

## Don't

- A border round a whole box that isn't a field or dashed, a border and a ring together, a pill button, a tracked word or a fade for disabled, in the OriginKit look.
- Weights over 600 (and 600 only for a wordmark or a full screen's title; Ranobi's most is 590), gradients on buttons or cards (the raised button's faint top light is the one
  exception), colored body text.
- Colored primary buttons (no lime, no blue); color is for role badges and destructive red only.
- Hex values or Tailwind palette colors in components: add a token to `theme.css` instead.
- Shadows on resting cards, or a radius off the corner scale.
- Mono for headings or marketing copy.
- A solid red button for anything but the confirm of a destructive action; red text on a quiet button is `danger-ink`.
- A spinner laid over a label, a hand-drawn spinner, or a fixed-width button that shows one (use `min-w-*` and padding).
- A hand-built toast, snackbar, scrim, "are you sure" sheet or hover bubble; a native `title` for a hint.
- A tooltip that wraps a sentence onto a control, or writes its key in brackets.
- A new dialog, modal, popover or popup of its own: use `Dialog` or `DialogPopover` (`ui/Dialog.tsx`), adding an option
  there when they lack one (see "How it's wired").
- A fixed-position surface in the editor or the data page for a global action (the Feedback pill lives on the dashboard
  only).
- A dialog that can be dismissed by accident when it needs an answer (How did you find us? has no ✕, Escape or outside
  click); and the reverse, a dialog with nothing to answer that can't be closed.
- Borrowing a surface's token family (`chat-*`, `data-*`, `settings-*`…) on another surface; see "Which token".
- A canvas card for what belongs in Settings (conditional logic is Settings rows and a popover; the canvas only carries
  its small "Logic applied" mark).
