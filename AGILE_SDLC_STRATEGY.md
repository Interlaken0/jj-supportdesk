# Agile SDLC Strategy: JJ SupportDesk

**Project:** JJ SupportDesk, Customer Issue and Solution Tracker
**Company:** JJ Confederation Ltd (trading as AddMix Flow)
**Developer:** Greg Schaerer, Level 4 Software Developer
**Stakeholder / product owner / primary user:** Jeff Evemy
**Method:** Agile SDLC, Scrumban, Trello board
**Baseline document:** `docs/project-plan.md` (the approved full plan;
this file is the working plan that turns it into action)

## Project timeline

| Field | Value |
|-------|-------|
| Duration | 7 active working weeks: 3 two-working-week sprints + a 1-working-week completion sprint (Sprint 4) |
| Capacity | 16 h per active working week → 112 h total (incl. contingency): Sprints 1–3 at 32 h, completion week 16 h |
| Start / end dates | **Mon 14 Dec 2026 → Fri 5 Feb 2027** (development, deployment and handover complete Fri 5 Feb 2027) |
| Working rules | Development **Mon–Fri only**: no weekend work. Christmas break **Mon 21 – Sun 27 Dec 2026** (0 h). No development **Fri 1 Jan 2027** (New Year's Day). The shortened Week 2 (Mon 28 – Thu 31 Dec, 4 days) keeps its full 16 h |
| Sprint calendar | S1: 14–18 Dec + 28–31 Dec 2026 · S2: 4–15 Jan 2027 · S3: 18–29 Jan 2027 · S4: 1–5 Feb 2027 |
| Method | Scrumban: Scrum sprint cadence + Kanban pull and WIP limits |
| Board | Trello (shared with Jeff) |
| Estimation | T-shirt (XS–XL) at refinement → **hours** when pulled into a sprint |
| Language | British English throughout all documentation |

## How to use this file (daily)

This is the working document you open each day: setup through handover.

- The preparation checklist (below) is folded into Week 1; nothing
  begins before authorisation on **Mon 14 Dec 2026**.
- Each sprint is broken into **working days** (~3 h each; the four-day
  Week 2 runs ~4 h days to keep its 16 h) with checkbox tasks and a
  "Done when" line.
- Tick `[x]` as you finish tasks. The remaining unticked boxes ARE
  your "what's left in this sprint" at a glance.
- Each day carries a **T-shirt size + hour estimate** (the in-sprint
  unit; T-shirt sizes were the refinement-stage triage).
- Days are a plan, not a cage: if a day overruns, the 4 h reserve per
  sprint absorbs it, noting the slip in your daily board update.
- After each working day: ~5 min written board update. Last working day
  of the week: email update to Jeff
  (`docs/milestone-reports/README.md`).
- Story/ADR/NFR references point at `docs/requirements/`,
  `docs/project-plan.md` and `docs/adr/` for the acceptance detail.

## The end state: what "done" looks like

- An offline, single-user Windows desktop app (Electron + React + SQLite)
  installed from `JJ-SupportDesk-Setup-x.y.z.exe` on Jeff's x64 PC.
- Jeff can maintain customers/products, capture issues, work a prioritised
  queue, move issues through New → Investigating → Solution Found →
  Resolved → Closed, save solutions, search past fixes, link related
  issues, view small reports with CSV export, and run backup/restore and
  privacy operations. Light/dark themes, accessible.
- Jeff's dated UAT sign-off on the tested build (UAT01–UAT15).
- A public GitHub repo with green CI, tagged releases, generated
  CHANGELOG, and a complete `docs/` documentation and evidence set.
- Jeff owns maintenance after handover (D13); you deliver user,
  maintenance and recovery guides.

## Why Scrumban (and not Waterfall, and not full Scrum)

- The requirements baseline is agreed, but detail (priority constants,
  search behaviour, UI polish) firms up through Jeff's reviews;
  iterative checkpoints beat one big reveal. Waterfall would freeze
  requirements too early and make Jeff's mid-project decisions expensive.
- Full Scrum assumes a team: velocity, poker estimation, a Scrum Master.
  One developer can't estimate against himself meaningfully, so points
  and velocity are **deliberately dropped** (table below); hours map
  directly onto the fixed 112 h capacity. Kanban pull + WIP limits give
  the visual control instead.
- Every element that is adapted or dropped is recorded; that honesty is
  itself evidence.

## Elements used, adapted, dropped

| Element | Used? | How / why |
|---------|-------|-----------|
| Sprint planning | Used | 30 min with Jeff at each sprint boundary |
| Prioritised backlog | Used | Trello, Must/Should/Could labels |
| WIP limits | Used | 1 card In Progress, 2 in Review/Test |
| Definition of Ready & Done | Used | Governs card movement (below) |
| Sprint review | Used | Demo + Jeff's decision each boundary |
| Retrospective | Used | 20 min, template below → `docs/retrospectives/` |
| Daily stand-up | Adapted | Solo dev → brief written board update each working day |
| T-shirt sizing | Used | Coarse triage at refinement; hours in-sprint |
| Fibonacci points / velocity / poker | Dropped | Velocity needs several sprints of a stable team; poker needs multiple estimators; hours fit the fixed capacity directly |
| Scrum Master / Product Owner roles | Adapted | Jeff = stakeholder/approver in scheduled reviews; Greg runs his own board |
| Pair programming / peer review | Adapted | Solo self-review checklist + targeted reviews from Jeff; self-review is **not** independent approval |

## Trello board

Lists: **Backlog → Ready → In Progress (WIP 1) → Review/Test (WIP 2) →
Jeff Review/UAT → Done**. Labels: Sprint 1–4, feature, defect, security,
documentation, priority. A **Blocked** label names the blocker and next
action; blocked work stays visible.

Each card carries: story ID, outcome, acceptance checklist, estimate
(T-shirt → hours), dependencies, PR link, test evidence,
review decision. Trello = planning record; GitHub = code/review/build
evidence. Link manually; no sync service. **No customer data in cards or
screenshots.**

## Cadence (inside the 16 h/week)

| Ceremony | When | Length | Purpose |
|----------|------|--------|---------|
| Sprint planning | Day 1 of each sprint, 9:30am: Mon 14 Dec, Mon 4 Jan, Mon 18 Jan, Mon 1 Feb (times agreed Jeff, kick-off email item 1, 11 Dec 2026) | 30 min | Pull Ready cards, agree acceptance criteria + hour estimates |
| Board update | Each working day | ~5 min | Written progress/blockers note (stand-up substitute) |
| Weekly update to Jeff | Last working day of each working week (Thu 31 Dec in Week 2; none during the Christmas break) | ~5 lines (email) | Short progress/blockers summary + numbered questions (see `docs/milestone-reports/README.md`) |
| Weekly review | Fridays 10am; Week 2's lands Thu 31 Dec (agreed Jeff, 11 Dec 2026) | 15 min | Progress check with Jeff; combine with sprint review at boundaries |
| Sprint review | Last day of each sprint: Thu 31 Dec, Fri 15 Jan, Fri 29 Jan, Fri 5 Feb (dates agreed Jeff, 11 Dec 2026) | 30 min | Demo; Jeff accepts or returns cards |
| Milestone report | Last day of sprint | written (email) | Sprint outcome + hours + decisions needed → `docs/milestone-reports/` |
| Retrospective | Last day of sprint | 20 min | Template below; one or two owned improvements |
| UAT | Tue 2 Feb 2027, ~2 h, on Jeff's usual PC (agreed Jeff, 11 Dec 2026, Q4) | ~2 h | Formal acceptance of the installed build |

## Tech stack (what you're building with)

| Layer | Choice | Used for / notes |
|-------|--------|------------------|
| Desktop shell | Electron (supported stable) | Packaged offline Windows app; bundled runtime |
| UI | React + JavaScript/JSX | Component views and forms; deliberately **not** TypeScript, smaller tooling surface (ADR-002) |
| Build/dev | electron-vite + Vite | Coordinated main / preload / renderer builds, hot reload in dev |
| Styling | **CSS Modules + CSS custom properties** | Scoped per-component styles + a small token design system. Deliberately not Tailwind, fewer deps, Jeff can maintain it (plan §3) |
| Icons | Lucide React (small selected set) | Always paired with text labels, never icon-only |
| Storage | SQLite via better-sqlite3 | Synchronous API, migrations, transactions, FKs, official backup API |
| Validation | Zod (from JavaScript) | Boundary validation on IPC inputs + JSON imports |
| Tests | Vitest + React Testing Library + jsdom | Unit (pure logic), component (RTL), integration (real temp SQLite) |
| Desktop smoke | Playwright (small suite, if spike succeeds) | Electron support is experimental; manual installed-app evidence regardless |
| Quality | ESLint, Prettier, markdown lint | Pre-commit via Husky hooks |
| Commits | Conventional Commits + commitlint | Feeds the automated changelog |
| Changelog | commit-and-tag-version + `.versionrc` | Generates CHANGELOG.md, bumps version, tags |
| Packaging | electron-builder → NSIS | `JJ-SupportDesk-Setup-x.y.z.exe`, per-user offline; uninstall + update-preserves-data |
| CI/CD | GitHub Actions: `ci.yml` / `release.yml` | Windows runners; locked `npm ci --ignore-scripts`, commitlint, Vitest, build; least-privilege permissions; manual release workflow |
| Dependencies | Dependabot weekly | Reviewed updates only; no unattended major-version merges |
| Planning | Trello | Board per the section above |
| Dev runtime | Node.js LTS (compatible Node 24 line) | Dev tooling only; Electron ships its own bundled runtime |

**Native-module rule:** rebuild
better-sqlite3 for Electron (`@electron/rebuild` /
`electron-builder install-app-deps`); keep host-Node test builds and
packaged builds separate; verify the packaged runtime early (Sprint 1
Day 9 spike).

**Version policy:** verify current stable, mutually compatible releases
in the Sprint-1 spike; record exact versions in ADR-002 + lockfile; pin
the dev runtime; `npm ci` in CI. No preview/nightly picks.

## UI, UX & styling approach (what "modern, accessible" means here)

**Design language** (from `docs/requirements/wireframe.md`): restrained
neutral surfaces, one accent colour, consistent spacing, readable type.
Icons support labels. Never replace them. System theme by default with
a persisted light/dark override in Settings (US10).

**Structure:**

- `src/renderer/styles/tokens.css`: the whole design system as custom
  properties: `--color-bg`, `--color-surface`, `--color-text`,
  `--color-muted`, `--color-accent`, `--color-danger`, spacing scale
  `--space-1…6`, `--radius`, `--font-*`. `[data-theme="dark"]` overrides
  the colour tokens only; spacing/type identical across themes.
- One `Component.module.css` per component: scoped class names, no
  global styles beyond tokens + a minimal reset.
- Theme: `prefers-color-scheme` default; Settings override writes to
  `data-theme` on `<html>` and persists the choice.

**Views to build** (4; keep the wireframe file in sync as you build):

1. **Work queue (home)**: filters, `New issue +`, rows showing band
   badge (text + colour), ID, title, customer, product, status, age and
   the priority explanation (US04). Overridden rows show `Manual: <reason>`.
2. **Issue detail**: full form, `Move ▾` offering only legal
   transitions (illegal ones explain why), links, history timeline,
   unsaved-change warning.
3. **Search/solutions**: every hit shows score + match reasons (US06);
   empty result = designed empty state, never a fake answer.
4. **Reports panel + Settings**: open count, counts by
   customer/product, avg time-to-first-resolution (definitions shown),
   Download CSV; settings for customer/product maintenance, appearance,
   data operations, about.

**Accessibility rules (NFR03 / US10: WCAG 2.2 AA aim):** visible focus
ring · logical tab order · labelled fields · error summary region ·
status badges carry text AND colour · usable at 200% zoom and small
windows · `prefers-reduced-motion` respected · keyboard-complete
workflows. Checked in the Sprint-3 accessibility pass.

## Repository layout

```text
JJ SupportDesk/
├── AGILE_SDLC_STRATEGY.md         ← you are here: setup → sprints → daily tasks → release
├── START-HERE.md                  ← redirect stub → this file
├── README.md                      ← purpose, setup, run/test/build commands
├── PROJECT_INITIATION.md          ← PID: scope, roles, risks
├── CI_CD_AND_RELEASES_GUIDE.md    ← GitHub Actions, releases, changelog automation
├── CHANGELOG.md                   ← generated by commit-and-tag-version
├── .gitignore                     ← node_modules, dist, release, *.db, backups, exports, .env
├── package.json / eslint.config.js / commitlint.config.js / .versionrc / .husky/
├── .github/workflows/ci.yml       ← lint + test + build on PR/push
├── .github/workflows/release.yml  ← manual release: changelog, tag, installer, GitHub Release
├── src/                           ← main / preload / renderer (electron-vite layout)
├── tests/                         ← Vitest unit/component/integration suites
└── docs/
    ├── project-plan.md            ← approved baseline (the big plan)
    ├── architecture.md            ← process-boundary diagram, security responsibilities
    ├── workflow.md                ← issue lifecycle workflow + plain-language pseudocode
    ├── algorithms-and-data-structures.md
    ├── security-privacy.md        ← threats→controls, GDPR, backup/recovery, evidence hygiene
    ├── testing-strategy.md
    ├── deployment-handover.md
    ├── learning-log.md            ← CPD entries
    ├── sprints.md                 ← sprint goals, review outcomes, retro links
    ├── open-questions-jeff.md     ← questions log + Jeff's verbatim answers
    ├── requirements/
    │   ├── personas.md            ← P01–P04
    │   ├── use-cases.md           ← UC01–UC07
    │   ├── user-stories.md        ← US01–US13 + acceptance criteria
    │   ├── functional-non-functional.md  ← F01–F13, NFR01–NFR08
    │   └── wireframe.md           ← wireframe diagrams + screen inventory
    ├── adr/
    │   ├── 000-adr-template.md
    │   └── 001-…007-*.md          ← the seven seeded decisions (drafted Sprint 1)
    ├── database/
    │   ├── schema.md              ← tables, keys, constraints, migrations
    │   └── design-notes.md        ← JSON→SQLite mapping, reductions, ERD
    ├── uat-signoff.md             ← Jeff's acceptance record (blank until UAT)
    ├── uat/
    │   ├── uat-scripts.md         ← UAT01–UAT15 test scripts
    │   ├── uat-dry-run.md         ← your rehearsal notes before Jeff's session
    │   └── evidence/              ← uat01-*.png … sign-off scans
    ├── retrospectives/
    │   └── sprint-1..4.md         ← one per sprint, honest, dated
    ├── milestone-reports/
    │   └── README + template + sprint-1..4.md  ← email updates to Jeff
    └── portfolio-evidence/
        ├── README.md              ← index of numbered evidence docs
        ├── 01-…07-*.md            ← write these as each area completes
        └── screenshots/           ← ALL evidence screenshots (see Evidence conventions below)
```

## Definition of Ready

Clear outcome · acceptance criteria · dependencies known · estimated ·
agreed priority.

## Definition of Done

Acceptance criteria pass · relevant tests pass · solo-review checklist
done · docs/evidence links current · no unresolved blocking/security/
data-loss defect · demonstrated where stakeholder review is needed.

> A green pipeline alone does not mean Jeff has accepted a story.

## Scope control

Must/Should/Could. All core acceptance criteria = Must. A change request
records: reason, effort, displaced work, Jeff's decision. **Never trade
backup integrity or essential security for a visual feature.** No
Phase-2 stretch work starts unless Jeff approves an equivalent reduction.

## MVP: minimum release scope (what the 7 working weeks must deliver)

The MVP is the full F01–F13 functional scope plus the NFR01–08 quality
bar, nothing more. Every feature maps to a sprint below; anything not
listed is out of scope unless Jeff approves a change request that
displaces equal work.

| Feature | IDs | Delivered in |
|---------|-----|--------------|
| Requirements, wireframes, architecture, ADRs, backlog | design/preparation | Sprint 1 (Week 1) |
| App shell, SQLite, themes, installer spike + CI skeleton | F12, F13 → US10, US12 (start) | Sprint 1 (Week 2) → themes continued S2, a11y pass S3, release S4 |
| Customers/products maintenance + issue capture | F01, F02 → US01, US02 | Sprint 2 |
| Lifecycle + transactional history; prioritised, filterable queue; solutions; manual issue links | F03, F04, F05, F07, F08 → US03, US04, US05, US07 | Sprint 2 |
| Search + match reasons; reports + CSV | F06, F09 → US06, US08 | Sprint 3 |
| Export/restore, backups, USB procedure, privacy ops | F10, F11 → US09, US11 | Sprint 3 |
| Tested release, recovery guide, Jeff's acceptance | F13 → US12, US13 | Sprint 4 |

**Explicitly outside the MVP** (plan §2.2): customer accounts and
electronic approval workflows · cloud sync · semantic/AI search ·
hardware/DLL integration · telemetry · any Phase-2 stretch work.

## Sprint plan

> The delivery window is fixed at 7 working weeks / 112 h, confirmed
> with Jeff (recorded as Q7 in `docs/open-questions-jeff.md`) and dated
> by the revised schedule (10 Dec 2026): **Mon 14 Dec 2026 – Fri 5 Feb
> 2027**, Mon–Fri working only, Christmas break Mon 21 – Sun 27 Dec
> 2026, no development Fri 1 Jan 2027. Consequence of the fixed window:
> Sprint-4 hardening prep (UAT scripts, dry run, accessibility and
> performance checks) is pulled into Sprint 3 so the completion week is
> genuinely just gates, UAT, fixes, release and handover.

### Branching

`main` stays green: never commit directly to it. All work happens on
that week's branch; open a PR into `main` every last working day of the
week (checks run on the PR, US12), merge when green, then check out the
next week's branch. All seven branches are pre-created and pushed:
`week-1` … `week-7` on GitHub.

| Branch | Dates | Sprint |
|--------|-------|--------|
| `week-1` | Mon 14 – Fri 18 Dec 2026 | 1 |
| `week-2` | Mon 28 – Thu 31 Dec 2026 | 1 |
| `week-3` | Mon 4 – Fri 8 Jan 2027 | 2 |
| `week-4` | Mon 11 – Fri 15 Jan 2027 | 2 |
| `week-5` | Mon 18 – Fri 22 Jan 2027 | 3 |
| `week-6` | Mon 25 – Fri 29 Jan 2027 | 3 |
| `week-7` | Mon 1 – Fri 5 Feb 2027 | 4 |

End-of-week rhythm (also flagged under each week's last day):

```bash
git push -u origin week-N          # push the week's work
# Open PR week-N → main on GitHub; merge when checks pass
git checkout main && git pull      # update local main
git checkout week-N+1              # start the next week
```

### Preparation checklist (inside Week 1)

No implementation begins before authorisation on **Mon 14 Dec 2026**.
These non-coding preparation tasks are part of Week 1: do them **in
order**, none are optional, later work depends on them:

| # | Task | Output / evidence |
|---|------|-------------------|
| 0.1 | Baseline approved: assessor go-ahead confirmed (10 Dec 2026); working dates fixed by the revised schedule: **Mon 14 Dec 2026 – Fri 5 Feb 2027** | Dates written into `PROJECT_INITIATION.md` and this file's timeline table |
| 0.2 ✓ | Confirm GitHub plan limits (public repos get free standard Actions minutes; still check artefact storage + branch rules) | Note in `CI_CD_AND_RELEASES_GUIDE.md`, done 14 Dec 2026 (free plan OK) |
| 0.3 ✓ | Create **public** GitHub repo `jj-supportdesk`; `git init`; first commit; **MIT** LICENCE file; public + MIT confirmed by Jeff (Q8, 10 Dec 2026) | Repo URL, first commit on `main`, done 14 Dec 2026: github.com/Interlaken0/jj-supportdesk, commit `16446df` |
| 0.4 ✓ | Create Trello board with lists: Backlog, Ready, In Progress (WIP 1), Review/Test (WIP 2), Jeff Review/UAT, Done; labels: Sprint 1–4, feature, defect, security, documentation, priority; Blocked label | Screenshot → `process-trello-board.png`, done 14 Dec 2026, saved to `docs/portfolio-evidence/screenshots/` |
| 0.5 ✓ | Populate Backlog from US01–US13 (one card each, with acceptance criteria) | Cards linked from `docs/requirements/user-stories.md`, done 14 Dec 2026 |
| 0.6 | Confirm `PROJECT_INITIATION.md`, this file, `docs/requirements/*` are current (personas, use cases, stories, F/NFR, wireframe draft) | Docs committed; Jeff reviews |
| 0.7 ✓ | Kick-off review with Jeff (all kick-off questions already answered via email 11 Dec 2026: USB Q2, reviewer Q3, UAT Q4, signing Q5, vocab Q6, releases Q8a) | Answers recorded in `docs/open-questions-jeff.md`; baseline docs + acceptance criteria confirmed by Jeff's email, 14 Dec 2026 |
| 0.8 ✓ | Schedule the standing meetings: sprint planning 30 min, weekly review 15 min, sprint review 30 min, retro 20 min, all inside working hours, Mon–Fri only | Calendar + the cadence table above, done 14 Dec 2026: 16 entries in Google Calendar, invitations sent to Jeff; schedule confirmed by Jeff's email same day ("all dates good") |

Application scaffolding, test configuration and CI/CD set-up are
implementation work; they happen in Week 2 (Days 6–9 below), not before
14 Dec 2026.

### Sprint 1: foundations, requirements & design (Weeks 1–2)

**Goal:** confirm baseline; requirements, wireframes, architecture and
decisions documented; app shell + SQLite + CI foundations; early
packaged installer.

Week 1 (Mon 14 – Fri 18 Dec 2026, 5 working days, 16 h): project
initiation, stakeholder requirements, design and backlog preparation,
no production code. Christmas break Mon 21 – Sun 27 Dec 2026, 0 h.
Week 2 (Mon 28 – Thu 31 Dec 2026, 4 working days, 16 h): application,
database and tooling foundations.

Planned: requirements/design 12 h · app/data/build foundations 11 h ·
tests/docs/review 5 h · reserve 4 h.

Key backlog: wireframes + design system decisions · threat review ·
ADRs 001–007 drafted · NFR02 baseline measurement · US10 theme
foundation (start) · US12 CI/packaging (start).

**Exit:** baseline docs confirmed · secured app shell + IPC round-trip ·
SQLite schema + migrations initialised · both themes render and persist ·
installer spike installs · green CI · retro 1.

#### Days: Week 1 (Mon 14 – Fri 18 Dec 2026)

- **Day 1, Mon 14 Dec: kick-off & baseline** · ~3 h · M
  - [x] Sprint planning with Jeff (30 min, 9:30am): pull Ready cards, agree
        acceptance + hours; confirm requirements baseline (stories +
        acceptance criteria)
  - [x] Preparation checklist items 0.1–0.5 (repo, board, backlog) and
        0.8 (standing meetings scheduled)
  - [x] Open questions logged; Jeff kick-off review requested (0.7)
  - **Done when:** board live, Sprint-1 cards estimated and pulled,
        meetings booked.

- **Day 2, Tue 15 Dec: requirements & stories** · ~3 h · M
  - [x] Functional/non-functional requirements final check against
        `docs/requirements/functional-non-functional.md`
  - [x] User stories US01–US13 + acceptance criteria reviewed; personas
        and use cases confirmed current
  - **Done when:** requirements docs committed; each story has
        acceptance criteria on its card.

- **Day 3, Wed 16 Dec: UI/UX & wireframes** · ~3 h · M
  - [x] Application navigation and layout decided
  - [x] Drawn wireframes for all 4 views replace the ASCII sketches
        (low-fi → high-fi) → `wireframe-diagram.png`
  - [x] Visual design system drafted: colour tokens, type, spacing,
        component conventions (feeds `tokens.css` in Week 2)
  - **Done when:** wireframe file matches the agreed screens; design
        decisions recorded.

- **Day 4, Thu 17 Dec: architecture & technical specifications** · ~3 h · M
  - [x] Process-boundary architecture + technical specifications
        (`docs/architecture.md` confirmed)
  - [x] Database design: schema draft + ERD + JSON→SQLite mapping
        (`docs/database/`) → `db-erd.png`
  - [x] Threat review → `security-privacy.md` §1 table completed
  - **Done when:** architecture/database docs committed; threat table
        complete.

- **Day 5, Fri 18 Dec: decisions, risk & backlog** · ~3 h · M
  - [x] ADRs 001–007 drafted (status proposed → record Jeff's existing
        acceptance, D14)
  - [x] Risk register reviewed (incl. the compressed Week 2 risk)
  - [x] Trello backlog finalised; development workflow preparation
        complete; weekly email update to Jeff
  - **Done when:** artefacts committed; backlog ready for Week 2.

- **End of week, branch:** push `week-1` → PR `week-1` into `main` → merge when checks are green → `git checkout main && git pull` → `git checkout week-2`.

#### Christmas break: Mon 21 – Sun 27 Dec 2026, no development (0 h)

#### Days: Week 2 (Mon 28 – Thu 31 Dec 2026, shortened week, full 16 h)

- **Day 6, Mon 28 Dec: scaffold & secure shell** · ~4 h · M
  - [x] Git/GitHub configuration; electron-vite + React (JS/JSX)
        scaffold; `src/main`, `src/preload`, `src/renderer` structure
  - [x] Main-process window + preload bridge + renderer boot; narrow IPC
        round-trips
  - [x] Electron security flags: `contextIsolation` + `sandbox` on,
        `nodeIntegration` off, restrictive CSP (NFR04)
  - [x] Exact dependency versions recorded → ADR-002 + lockfile;
        Conventional Commits + commitlint + Husky hooks +
        `commit-and-tag-version` / `.versionrc`
  - **Done when:** dev app launches from `npm run dev`; security config
        reviewed against `security-privacy.md` §1.

- **Day 7, Tue 29 Dec: data layer** · ~4 h · M
  - [x] better-sqlite3 initialised; schema v1 (customers, contacts,
        products, issues, history) per `docs/database/schema.md` +
        `SchemaMigrations` table
  - [x] Migration runner (versioned steps recorded in
        `SchemaMigrations`, one transaction per migration)
  - [x] Zod schemas for every input boundary; first validation unit
        tests (Vitest configuration)
  - **Done when:** schema creates empty DB; bad input rejected at
        boundary.

- **Day 8, Wed 30 Dec: UI foundations (US10 start)** · ~4 h · M
  - [x] `tokens.css` written (colour/spacing/type/radius, light + dark)
  - [x] App shell: header nav (Queue · Search · Reports · ⚙), first
        reusable `.module.css` components, chosen Lucide icons + labels
  - [x] Theme detection (`prefers-color-scheme`) + persisted override
  - **Done when:** both themes render; preference survives restart.

- **Day 9, Thu 31 Dec: installer, CI & close** · ~4 h · M
  - [x] electron-builder NSIS per-user offline target (US12): the
        project's biggest technical risk, deliberately early.
        electron-builder 26.18.1, `build:win` →
        `dist/JJ SupportDesk Setup 0.0.0.exe`
  - [x] better-sqlite3 for the **packaged** Electron runtime: no
        rebuild needed, the shipped N-API prebuild loads in
        production; installer installed, launched and uninstalled
        cleanly (evidence `ui-install-uninstall.png`)
  - [x] `ci.yml` + `release.yml`: `npm ci --ignore-scripts` →
        commitlint → Vitest → build on a Windows runner; green on run
        #3 after two config fixes logged in the learning log;
        `process-ci-first-green.png` filed. ESLint/coverage steps
        omitted, neither exists in the project yet
  - [x] NFR02 baseline recorded: packaged app cold start → DB open
        = 0.94 s on the dev machine (31 Dec); docs sweep done
  - [x] Sprint review → milestone report emailed 31 Dec
        (`milestone-reports/sprint-1.md`) · retro 1 filed · weekly
        email sent in the same message; Jeff's accept decision awaited,
        to be recorded verbatim in `sprints.md` when it lands
  - **Done when:** spike installer installs; green pipeline on `main`;
        exit criteria met; report sent; retro filed.

- **End of week, branch:** push `week-2` → PR `week-2` into `main` → merge when green → `git checkout main && git pull` → `git checkout week-3`.

**Evidence shots this sprint:** `code-schema.png` · `db-erd.png` ·
`wireframe-diagram.png` · `process-trello-board.png` ·
`process-trello-sprint1.png` · `process-ci-first-green.png` /
`process-actions-green.png`

### Sprint 2: core application functionality (Weeks 3–4)

**Goal:** customer/product records and issue capture working end to end;
validated lifecycle with transactional history; prioritised, filterable,
explainable queue; solutions and manual links.

Week 3 (Mon 4 – Fri 8 Jan 2027, 16 h): records, capture, lifecycle,
queue. Week 4 (Mon 11 – Fri 15 Jan 2027, 16 h): solutions, history,
reopening, links, integrity, testing, review.

Planned: refinement 2 h · implementation 18 h · tests/docs/review 8 h ·
reserve 4 h.

Key backlog: US01 customers/products · US02 issue capture · US03
lifecycle · US04 queue+priority · US05 solutions · US07 manual links ·
US10 keyboard/errors continued.

**Exit:** issue persists after restart · valid/invalid transition tests
green · full lifecycle demoed · queue rules reviewed with Jeff · retro 2.

#### Days: Week 3 (Mon 4 – Fri 8 Jan 2027)

- **Day 1, Mon 4 Jan: plan & customer/product records (US01)** · ~3 h · M
  - [ ] Sprint planning with Jeff; refine US01–US05/US07 → hour estimates
  - [ ] Settings → customer/product maintenance: add/edit/archive;
        required-value validation; archived records preserved for old
        references but unselectable for new issues
  - **Done when:** customers/products editable; archive rules enforced.

- **Day 2, Tue 5 Jan: issue capture (US02)** · ~3 h · M
  - [ ] Capture form per wireframe: title, customer, contact, product,
        type, category, tags, symptoms
  - [ ] Narrow IPC `issue:create` handler → Zod validate → transaction
  - [ ] Issue list reloads saved issue **after app restart** (exit
        criterion, prove it, screenshot `db-live-rows.png`)
  - **Done when:** a valid issue saves and survives restart; invalid
        input explains itself inline.

- **Day 3, Wed 6 Jan: lifecycle core (US03)** · ~3 h · M
  - [ ] Lifecycle state machine module: New → Investigating →
        Solution Found → Resolved → Closed (+ reopening, exceptional
        closures), guard rules per `docs/workflow.md`. Update the file
        to match what ships
  - **Done when:** state machine rejects illegal transitions in unit
        tests.

- **Day 4, Thu 7 Jan: transitions & history** · ~3 h · M
  - [ ] `issue:transition` IPC handler → guard → **transaction**
        (status + history row atomic, NFR05)
  - [ ] Rejected transitions return a plain-English reason
  - **Done when:** failure-injection test proves no partial updates.

- **Day 5, Fri 8 Jan: priority engine (US04 core)** · ~3 h · M
  - [ ] Scoring module: category base + capped age → P1–P4 bands per
        agreed constants; deterministic order + stable tie-break →
        update `docs/algorithms-and-data-structures.md`
  - [ ] `Why P1` explanation string generated per issue
  - [ ] Manual priority override stores `reason` → shows `Manual: <reason>`
  - **Done when:** boundary tests green; explanation matches the maths.

- **End of week, branch:** push `week-3` → PR `week-3` into `main` → merge when green → `git checkout main && git pull` → `git checkout week-4`.

#### Days: Week 4 (Mon 11 – Fri 15 Jan 2027)

- **Day 6, Mon 11 Jan: queue view + issue detail** · ~3 h · L
  - [ ] Queue per wireframe: band badge (text + colour), filters
        (customer · product · status), age shown, explanation per row;
        `New issue +` entry point wired
  - [ ] Issue detail view: fields, `Move ▾` (legal moves only, illegal
        greyed + reason), history timeline, unsaved-change warning
  - **Done when:** queue orders/filters correctly; history renders
        newest-first.

- **Day 7, Tue 12 Jan: solutions & reopening (US05)** · ~3 h · M
  - [ ] Solution field **required** to enter Solution Found; editable
        summary afterwards; resolved/closed solutions retrievable
  - [ ] Reopen path: Resolved/Closed → Investigating; unarchives
  - [ ] Validation + component tests for the requirement
  - **Done when:** transition blocked without solution; saved solution
        displays; reopening works with history intact.

- **Day 8, Wed 13 Jan: manual links (US07)** · ~3 h · M
  - [ ] Link issue by ID; `related-to` chips on detail view; self-link,
        duplicates and missing IDs rejected
  - [ ] Linked issues navigable both directions
  - **Done when:** links persist; bad links rejected with reasons.

- **Day 9, Thu 14 Jan: keyboard, errors & queue rules review** · ~3 h · M
  - [ ] Keyboard-complete workflow pass: tab order, visible focus ring;
        error summary region + plain-English messages; consistent
        unsaved-changes warnings (US10 cont.)
  - [ ] Queue rules demoed to Jeff: his decision on ordering/overrides
        recorded (exit criterion)
  - **Done when:** create→transition flow doable keyboard-only; Jeff's
        queue-rules decision logged.

- **Day 10, Fri 15 Jan: test depth, demo & close** · ~3 h · M
  - [ ] Transition matrix tests (all valid + invalid pairs); priority
        boundary tests; queue filter tests; history atomicity
  - [ ] Defect fixes + functional-testing sweep; full lifecycle demo
        end-to-end (New → Closed + reopen)
  - [ ] Sprint review → decision · retro 2 · milestone report
        (`milestone-reports/sprint-2.md`) · weekly email update
  - **Done when:** suite green; coverage on logic modules tracking
        ≥80%; exit criteria met; report sent; retro filed.

- **End of week, branch:** push `week-4` → PR `week-4` into `main` → merge when green → `git checkout main && git pull` → `git checkout week-5`.

**Evidence shots this sprint:** `code-priority-rule.png` ·
`db-live-rows.png` · `queue-filters.png` ·
`tests-lifecycle-transitions.png` · `process-trello-sprint2.png`

### Sprint 3: search, reporting, security & integration (Weeks 5–6)

**Goal:** search, reports + CSV, export/restore, backups, privacy ops.
**Feature freeze** at sprint end.

Week 5 (Mon 18 – Fri 22 Jan 2027, 16 h): search, reporting, CSV export,
algorithm evaluation, performance testing. Week 6 (Mon 25 – Fri 29 Jan
2027, 16 h): backup/restore, privacy, security/integration/accessibility/
recovery testing, defects, review.

Planned: refinement 2 h · implementation 16 h · tests/docs/review 10 h ·
reserve 4 h.

Key backlog: US06 search · US08 reports · US09
export/restore · US11 privacy ops · **pulled forward:** UAT scripts
finalised + dry run, accessibility pass, performance re-measure.

**Exit:** agreed queries hit top-3 · figures hand-checked · restore
rehearsed · release candidate + UAT-ready checklist · retro 3.

#### Days: Week 5 (Mon 18 – Fri 22 Jan 2027)

- **Day 1, Mon 18 Jan: plan & search core (US06)** · ~3 h · M
  - [ ] Sprint planning with Jeff
  - [ ] Search module: tokenise/normalise; field weights: tags ×4,
        title ×3, solution ×2, description ×1 (D4); product/category
        filters; stable tie-break
  - **Done when:** scorer unit tests green on the fixture.

- **Day 2, Tue 19 Jan: search UI** · ~3 h · M
  - [ ] Results view: score + match reasons per hit (wireframe 3)
  - [ ] Designed empty state; query set agreed with Jeff, verified
        top-3 (exit)
  - **Done when:** every hit explains itself; empty state looks intentional.

- **Day 3, Wed 20 Jan: reports (US08)** · ~3 h · M
  - [ ] Reports panel: open count, counts by customer/product for chosen
        period, avg time-to-first-resolution, each figure labelled with
        its definition; consistent presentation of search results and
        reports
  - [ ] Figures hand-checked against manual calc (exit criterion)
  - **Done when:** report matches hand-check on fixture data.

- **Day 4, Thu 21 Jan: CSV export** · ~3 h · M
  - [ ] `[Download CSV]` exports exactly what's on screen
  - [ ] Formula-injection neutralisation on `= + - @` cell starts;
        round-trip tests
  - **Done when:** CSV opens clean in a spreadsheet; hostile cells neutral.

- **Day 5, Fri 22 Jan: algorithm evaluation & performance** · ~3 h · M
  - [ ] Search accuracy testing on the agreed query set; algorithm
        evaluation recorded
  - [ ] Performance test on the 5,000-record fixture vs NFR02; UI/UX
        refinement pass
  - [ ] Weekly email update to Jeff
  - **Done when:** accuracy + performance results recorded; refinement
        noted.

- **End of week, branch:** push `week-5` → PR `week-5` into `main` → merge when green → `git checkout main && git pull` → `git checkout week-6`.

#### Days: Week 6 (Mon 25 – Fri 29 Jan 2027)

- **Day 6, Mon 25 Jan: export & restore (US09)** · ~3 h · L
  - [ ] Full JSON export + issue-table CSV export (F10)
  - [ ] Validated restore: file checks → preview replaced content →
        explicit confirm → atomic commit; invalid/cancelled = no change
  - **Done when:** corrupt/oversized/wrong-version files all rejected;
        restore rehearsal passes (exit).

- **Day 7, Tue 26 Jan: backups** · ~3 h · M
  - [ ] Consistent SQLite backup API (never blind-copy an open DB)
  - [ ] Automatic backups: daily on first use, before every restore,
        before every migration
  - [ ] USB-copy procedure written into recovery guide (D10, agreed 11 Dec 2026: weekly copy, last 4 kept, stored away from PC)
  - **Done when:** backup→corrupt→restore cycle proven on a copy.

- **Day 8, Wed 27 Jan: privacy ops (US11)** · ~3 h · M
  - [ ] Contact-linked export for review; redaction checklist covering
        free text, history, exports/backups
  - [ ] Privacy-action log (what/when/scope, never the removed content);
        restore of old backup re-applies recorded removals
  - [ ] Rehearsed end-to-end on synthetic data
  - **Done when:** documented procedure proven on synthetic person.

- **Day 9, Thu 28 Jan: UAT + a11y + security + perf (pulled forward)** · ~3 h · L
  - [ ] Usability session with **Jackie** (non-technical reviewer,
        confirmed by Jeff 11 Dec 2026, ~30–45 min this week, Jeff
        arranging): basic task attempt + plain-English feedback logged
  - [ ] UAT scripts finalised (`docs/uat/uat-scripts.md`) + dry run
        rehearsed (`docs/uat/uat-dry-run.md`) + fixes
  - [ ] Accessibility pass: keyboard-complete, focus ring, error summary,
        contrast, both themes, 200% zoom, reduced-motion
  - [ ] Security checks: invalid IPC, malicious text, unsafe imports →
        threat→test mapping in `security-privacy.md`; integration and
        recovery testing
  - [ ] Performance re-measure vs NFR02 on 5,000-record fixture;
        performance optimisation + defect resolution
  - **Done when:** dry run clean; a11y/security/perf results recorded.

- **Day 10, Fri 29 Jan: freeze, RC, close** · ~3 h · M
  - [ ] **Feature freeze**: only defects/polish after this; release
        candidate built + verified on installed app
  - [ ] UAT-ready checklist; docs sweep; review + retro 3 + milestone
        report (`milestone-reports/sprint-3.md`) · weekly email
        update
  - **Done when:** RC tagged; only gates/UAT/fixes/release remain.

- **End of week, branch:** push `week-6` → PR `week-6` into `main` → merge when green → `git checkout main && git pull` → `git checkout week-7`.

**Evidence shots this sprint:** `search-match-reasons.png` ·
`report-csv.png` · `backup-restore.png` · `tests-XX-passing.png` (real
count) · `ui-queue-light.png` / `ui-issue-detail-dark.png` ·
`process-trello-sprint3.png`

### Sprint 4: final completion sprint (Week 7), testing, deployment & handover

**Goal:** accepted, installed, documented, handed over, in one week
(Mon 1 – Fri 5 Feb 2027, 5 working days, 16 h).

Planned: checks/UAT 6 h · essential corrections 3 h ·
release/docs/evidence 3 h · reserve 4 h. (Prep pulled into Sprint 3;
see the schedule note above.)

Key backlog: regression gates (suite, coverage, security, a11y, perf
re-check) · UAT01–15 on the installed app · defect fixes + retest ·
release via `release.yml` + checksum + notes · USB delivery (D11) ·
handover walkthrough · US13 sign-off (D15) · final retro + evidence
docs complete.

**Exit:** Jeff's dated acceptance on the tested build · docs current ·
portfolio evidence assembled.

#### Days (5 working days, Mon 1 – Fri 5 Feb 2027, ~3 h each)

- **Day 1, Mon 1 Feb: regression gates** · ~3 h · M
  - [ ] Full suite green; ≥80% branch coverage on logic modules
  - [ ] Security + accessibility + performance checks finished from
        their Sprint-3 start; installed-app and installer verification
  - [ ] Any red → triage: fix-forward now or reserve-hours defect
  - **Done when:** all gates green on the release candidate.

- **Day 2, Tue 2 Feb: UAT with Jeff** · ~3 h · L
  - [ ] UAT session ~2 h on Jeff's usual PC (agreed Jeff, kick-off
        email item 1, 11 Dec 2026, Q4)
  - [ ] Jeff runs UAT01–15 on the **installed** app; you capture
        `uatNN-*.png` evidence per script
  - [ ] Record expected vs actual, pass/fail, defect IDs
  - **Done when:** every UAT row has a recorded result.

- **Day 3, Wed 3 Feb: corrections & docs** · ~3 h · M
  - [ ] Essential defect fixes + retest (UAT failures first); final
        UI/UX review
  - [ ] Final docs: user guide, recovery guide, deployment-handover,
        maintenance notes, README
  - **Done when:** UAT retests pass; docs match the shipped build.

- **Day 4, Thu 4 Feb: release** · ~3 h · M
  - [ ] `release.yml`: changelog + tag + NSIS + SHA-256 checksum +
        release notes
  - [ ] Verify the released artefact is the tested one; copy the **same
        approved installer** to Jeff's USB drive (D11)
  - [ ] Verify install on Jeff's PC, data preserved
  - **Done when:** installer on USB installs cleanly on Jeff's machine.

- **Day 5, Fri 5 Feb: handover & sign-off** · ~3 h · L
  - [ ] Handover walkthrough: daily use, backup/restore, applying
        updates, where docs live, notes captured
  - [ ] US13 sign-off recorded (D15): Jeff's dated acceptance on the
        tested build
  - [ ] Final retro + project reflection; portfolio evidence assembled +
        cross-checked vs plan §19; outstanding documentation completed;
        milestone report (`milestone-reports/sprint-4.md`) · final
        weekly email update
  - **Done when:** signed-off build delivered; evidence index complete.

- **End of week, branch:** push `week-7` → PR `week-7` into `main` → merge when green. Final PR, then tag the release per `CI_CD_AND_RELEASES_GUIDE.md`.

**Evidence shots this sprint:** `uat01-…uat15-*.png` ·
`process-release-*.png` · `process-commits.png` · `diagnostics-log.png`
(if applicable) · `process-trello-sprint4.png`

## Evidence & screenshot conventions

- **Process screenshots** → `docs/portfolio-evidence/screenshots/` with
  prefixes: `process-` (CI runs, PRs, releases, commits, Trello),
  `code-` (annotated code), `db-` (ERD, live rows), `tests-`,
  `wireframe-`, `sequence-`, `diagnostics-`, `ui-`.
- **UAT evidence** → `docs/uat/evidence/` named `uatNN-<what>.png`
  matching the script ID.
- Never put real customer data in screenshots, cards, commits or CI.
  If a personal detail could appear, crop it out or mask with a solid
  opaque block, never blur (`docs/security-privacy.md` §6).
- Every retrospective names at least one **genuine** defect/learning;
  do not invent problems.
- Evidence habit: link each story to its card, PR/commit, test and UAT.
  Add the links while the work is fresh.

## Standing rules

1. Definition of Ready / Done: see the sections above. A green pipeline
   ≠ Jeff's acceptance.
2. Scope control: Must/Should/Could. Changes need Jeff's recorded
   decision + displaced work noted. Never trade backup integrity or
   security for visuals.
3. Synthetic data only until Jeff confirms purpose, lawful basis and
   retention (D9).
4. Meetings are inside the 16 h/week, not on top.
5. Honest evidence only: record actual results, actual feedback, actual
   dates; record actual hours worked alongside the planned allocation.
6. Development Mon–Fri only, no weekend work, none during the
   21–27 Dec 2026 Christmas break, none on Fri 1 Jan 2027; no
   implementation before authorisation on Mon 14 Dec 2026.

## Retrospective template (per sprint)

Goal vs actual · completed/carried work · estimate vs actual hours ·
what helped · what hindered · one genuine defect/learning example ·
Jeff's actual feedback · 1–2 improvements with owner + next-sprint check.

Reflection prompts: Sprint 1 packaging assumptions · Sprint 2 workflow
clarity · Sprint 3 search/recovery reliability · Sprint 4 acceptance +
handover.

## Contingency rules

- Reserve hours are for defects/packaging/estimation error, not new scope.
- If remaining work > capacity at a review, agree a reduction **before**
  committing more; don't rely on unpaid extra hours.
- Slipped critical path: protect (in order) backup integrity → security
  controls → lifecycle correctness → UAT → reports/polish.
