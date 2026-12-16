# Wireframes: JJ SupportDesk

Three primary views plus a reports panel and settings. Restrained neutral
surfaces, one accent colour, consistent spacing, readable type; icons
support labels. System theme default with light/dark override.

Drawn wireframes now replace the original ASCII sketches (still in git
history). The agreed screen set is:

- `design/mockups/work-queue-light.svg` / `-dark.svg`
- `design/mockups/issue-detail-light.svg` / `-dark.svg`
- `design/mockups/new-issue-light.svg` / `-dark.svg`
- `design/mockups/search-solutions-light.svg` / `-dark.svg`
- `design/mockups/reports-light.svg` / `-dark.svg`
- `design/mockups/settings-light.svg` / `-dark.svg`
- `design/mockups/notifications-dialogues-light.svg` / `-dark.svg`
- `design/mockups/design-system.svg` (colour, type, spacing, components)
- `design/mockups/master-wireframe-overview.svg` (all screens, one sheet)
- `../portfolio-evidence/screenshots/wireframe-diagram.png` (exported
  overview at 3200×2500, generated from the master overview SVG)

## Navigation and layout decision (16 Dec 2026)

Confirmed: a **horizontal top bar** across every screen, matching the
agreed sketches and Jeff's approved design direction. Wordmark left;
`Queue`, `Search`, `Reports` centre-left; `Settings` (icon + label)
right. The active view carries a tinted pill indicator. Native Windows
title bar above; no sidebar, no custom chrome. **Work queue is the home
screen** and the default view on launch.

Issue Detail uses a two-column layout (roughly 70% content, 30%
properties) at comfortable widths; the properties panel stacks beneath
the content at narrow widths or 200% zoom. New Issue reuses the same
form layout as a full view rather than a drawer.

Jeff confirmed the visual direction and this layout on 16 Dec 2026
(recorded in `../open-questions-jeff.md`).

## 1. Work queue (home)

Mock-up: `work-queue-light.svg` / `work-queue-dark.svg`.

- Rows show band badge (text + colour), ID, title, customer, product,
  status, age, and the **priority explanation** (US04) as a visible
  `Why P#:` line inside every row.
- Overridden priorities show `Manual: <reason>`.
- Filters (Customer, Product, Status), active-filter chips, Clear all,
  result count, `New issue +` top right.
- Footer hint bar: keyboard shortcuts and current theme.
- Hover, keyboard-selected (accent ring) and default row states shown;
  sticky column headings; designed empty state.
- Archived items stay hidden from the active queue.

## 2. Issue detail

Mock-up: `issue-detail-light.svg` / `issue-detail-dark.svg`.

- Back navigation, permanently visible `ITM-0000` ID, editable title,
  priority and status badges, `Move status` button.
- Move ▾ only offers **legal** transitions; illegal ones explain why.
- Properties panel: Customer, Contact, Product, Type
  (problem/wish/question/feedback), Category, Tags.
- Symptoms, Solution (required before Solution Found), linked-issue
  chips with remove + Link issue by ID, append-only history timeline
  (timestamp, actor, reason).
- Sticky bottom action bar: unsaved-changes indicator, Revert, Save.
- Unsaved-change warning on navigation.

## 3. Search / solutions

Mock-up: `search-solutions-light.svg` / `search-solutions-dark.svg`.

- Prominent input, Product and Category filters, Clear control, result
  count.
- Every hit shows its **score and match reasons** (US06) as labelled
  chips (for example `tags +4 · title +3 · solution +2`), a solution
  snippet, matched-term highlighting and a View issue action.
- The app never invents an answer; an empty result is a designed empty
  state.

## 4. Reports panel & settings

Mock-ups: `reports-light/dark.svg`, `settings-light/dark.svg`.

- Reports: open count, counts by customer/product for a chosen period,
  average time-to-first-resolution; figures carry their definitions;
  **[Download CSV]** exports exactly what's on screen (US08).
  Horizontal bar charts with a tabular equivalent for screen readers;
  `Not available` when nothing resolved in the period.
- Settings: customer/product maintenance · appearance (system/light/
  dark, shown as preview cards) · data operations (export, validated
  restore, backups, privacy actions in a separated danger zone) ·
  about/version.

## 5. New issue

Mock-up: `new-issue-light.svg` / `new-issue-dark.svg`. Same form
components as Issue Detail, shown with required-field markers, inline
validation and the error summary region.

## 6. Notifications and dialogues

Mock-up: `notifications-dialogues-light.svg` / `-dark.svg`. Toasts
bottom-right (~4 s auto-dismiss, persistent errors stay), centred
confirmation dialogues for important decisions (unsaved changes, restore,
archive, destructive privacy actions with typed confirmation), and small
popovers for dropdowns, filter menus, keyboard tooltips, tag selection
and status-transition explanations.

## Visual design system (informs `tokens.css`)

Full component sheet: `design-system.svg`. `tokens.css` itself is a
Week 2 task and is not implemented here.

Colour tokens (light / dark):

| Token | Light | Dark |
|---|---|---|
| App background | #F6F7FB | #0D1017 |
| Surface | #FFFFFF | #151922 |
| Nav surface | #FDFDFF | #10131B |
| Accent | #635BEE | #8B83FF |
| Primary text | #172033 | #F1F5F9 |
| Secondary text | #64748B | #A1AAB9 |
| Muted text | #8A94A6 | #5F6B7E |
| Border | #E2E8F0 | #292F3D |
| Hover fill | #F8FAFC | #1A1F2C |
| Selected tint | #EEF2FF | #8B83FF26 |
| Success / Warning / Error / Info | #15803D / #B45309 / #DC2626 / #2563EB | #4ADE80 / #FBBF24 / #F87171 / #60A5FA |

Badge tints (soft tint + contrasting text, never colour alone):
P1 red, P2 amber, P3 blue, P4 slate. Statuses: New blue, Investigating
amber, Solution Found purple, Resolved green, Closed grey. Dark theme
uses translucent tints of the dark semantic colours.

Typography: Inter (system-ui fallback), weights 400/500/600. Page
headings 26–28px, section 16–18px, body 14px, supporting 12–13px.
Monospace (`Cascadia Mono`/`Consolas` fallback) for item IDs.

Spacing: 8px base scale (4/8/12/16/24/32/48). Content padding 24–32px,
buttons 36–40px high, inputs 40px, queue rows 64px. Radius: buttons 8px,
panels 12px, badges pill. Borders 1px subtle; shadows only on
dropdowns/dialogues. Focus ring: 2px accent outline, always visible.

Motion: transitions 150–200ms, modal fade+scale, toast fade+slide,
theme change as colour-token swap only. All non-essential motion respects
reduced-motion.

## Usability details added beyond the original requirements

These are design decisions, not new scope: footer keyboard-hint bar,
"6 of 14 issues" result counter, `Ctrl K` affordance in the shell,
manual-override chip styling, dark-theme translucent badge tints,
theme preview cards in Settings, typed confirmation for destructive
privacy actions, table-equivalent text under charts, and the
error-summary panel pattern.

## Accessibility wireframe rules

Visible focus ring · logical tab order · labelled fields · error summary
region · status badges use text **and** colour · consistent buttons,
forms, tables and dialogue boxes · usable at 200% zoom and on a small
laptop window (properties panel stacks) · sensible window-resizing
behaviour · respect reduced-motion · icons support rather than replace
labels · body text targets ≥ 4.5:1 contrast (NFR03). Mock-ups show the
intended treatments; actual compliance is proven in implementation and
testing.
