# Project Initiation Document: JJ SupportDesk, Customer Issue and Solution Tracker

| Field | Value |
|-------|-------|
| Project Name | JJ SupportDesk, Customer Issue and Solution Tracker |
| Developer | Greg Schaerer (Level 4 Software Developer) |
| Stakeholder / Product Owner | Jeff Evemy (employer, mentor, primary user) |
| Company | JJ Confederation Ltd (trading as AddMix Flow) |
| Document Date | 10 December 2026 (revised working schedule) |
| Status | Approved: baseline go-ahead confirmed by assessor (reported by Greg, 10 Dec 2026); schedule fixed by the revised working schedule of 10 Dec 2026 |
| Project Start / End | **Mon 14 Dec 2026 → Fri 5 Feb 2027** (development, deployment and handover complete Fri 5 Feb 2027) |
| Sprint Count | 3 two-working-week sprints + 1 one-working-week completion sprint (7 active working weeks), 112 h at 16 h/active week |
| Working rules | Mon–Fri development only; Christmas break Mon 21 – Sun 27 Dec 2026 (0 h); no development Fri 1 Jan 2027; shortened Week 2 (Mon 28 – Thu 31 Dec) retains 16 h |
| Methodology | Agile SDLC: Scrumban (sprint cadence + Kanban pull/WIP limits), Trello |
| Estimation | T-shirt sizes (XS–XL) at refinement; **hours** when a card enters a sprint |

---

## 1. Executive summary

JJ Confederation Ltd develops bespoke software and industrial
communication systems. Customer support currently consumes Jeff's
engineering time, and previously found fixes can be difficult to
retrieve. JJ SupportDesk is an offline Windows desktop application that
records customer issues (customer, product, symptoms, priority), keeps
active work in one explainable prioritised queue, and moves each issue
through a controlled lifecycle (New → Investigating → Solution Found →
Resolved → Closed) with timestamped history and reopening. Confirmed
solutions stay attached to their issues and become a searchable
knowledge base, so a recurring problem retrieves the fix instead of
starting from scratch. Small reports (CSV export), validated
backup/restore, controlled personal-data handling and accessible
light/dark themes are included. Everything runs locally in SQLite; the
app installs from a single NSIS setup file and is built so Jeff can
maintain it after handover.

The project is documented end to end (planning, design, development,
testing, deployment and reflection), with decisions and evidence kept in
the repository as the work happens.

### Explicit exclusions (agreed scope boundary)

Automatic similarity detection, semantic/AI search, marketing views,
article publishing, version/release management of products, time
tracking, attachments, email integration, multi-user accounts, cloud
synchronisation, customer portals, hardware/DLL integration and
automatic updates.

---

## 2. Timeline & methodology

Three two-working-week sprints plus a one-working-week completion
sprint, following Scrumban: sprint planning/review cadence from Scrum
plus Kanban pull, WIP limits and visible flow, a practical arrangement
for one developer, not a claim to run a full Scrum team.

> Schedule note: the delivery window is fixed at 7 active working weeks
> / 112 h, confirmed with Jeff (Q7 in `docs/open-questions-jeff.md`) and
> dated by the revised schedule (10 Dec 2026). Development is Monday to
> Friday only; the Christmas break (Mon 21 – Sun 27 Dec 2026) and
> New Year's Day (Fri 1 Jan 2027) carry zero development hours. Sprint-4
> hardening prep is pulled into Sprint 3 to protect the completion week.

| Sprint | Focus | Exit evidence |
|--------|-------|---------------|
| 1: Wk 1–2 (14–18 Dec + 28–31 Dec 2026) | Baseline, requirements, wireframes, architecture/DB design, ADRs, risk; app+SQLite init, themes, CI, installer spike | Baseline docs; secured app shell + IPC; schema+migrations; packaged build; ADRs; green CI |
| 2: Wk 3–4 (4–15 Jan 2027) | Customer/product records, issue capture, lifecycle, transactional history, solutions, queue, priority, manual links | Persisted issue after restart; valid/invalid transition tests; demonstrated lifecycle; reviewed queue rules |
| 3: Wk 5–6 (18–29 Jan 2027) | Search, reports + CSV, export/restore, backups, privacy ops, security/a11y/recovery testing; feature freeze | Search cases, hand-checked figures, safe restore, release candidate |
| 4: Wk 7 (1–5 Feb 2027, completion sprint) | Regression gates, installed UAT, corrections, release, handover | Accepted tested build, installer, recovery rehearsal, sign-off, final reflection |

Sprints 1–3: 32 h each; Sprint 4 completion week: 16 h, 112 h total
including contingency (the shortened 28–31 Dec week retains its full
16 h). Meetings (sprint planning Day-1 9:30am / 30 min, weekly review
Fridays 10am / 15 min, sprint review on each sprint-end date / 30 min,
retro 20 min, times agreed by Jeff, kick-off email item 1, 11 Dec
2026; UAT Tue 2 Feb 2027 ~2 h) are inside that capacity. Full detail:
`AGILE_SDLC_STRATEGY.md`.

**Key milestones:** start Mon 14 Dec 2026 · Week 1 ends Fri 18 Dec 2026 ·
Christmas break Mon 21 – Sun 27 Dec 2026 · resumes Mon 28 Dec 2026 ·
Sprint 1 ends Thu 31 Dec 2026 · New Year's Day Fri 1 Jan 2027 (no work) ·
Sprint 2: 4 – 15 Jan 2027 · Sprint 3: 18 – 29 Jan 2027 · completion
sprint 1 – 5 Feb 2027 · handover complete Fri 5 Feb 2027.

### Why Agile/Scrumban over Waterfall

Requirements detail (priority constants, search weights, UI shape) is
expected to firm up through Jeff's reviews; an iterative method turns
each review into a checkpoint instead of a crisis, while the fixed end
date is protected by the sprint reserves and the change-control rule.

---

## 3. Stakeholders & roles

| Role | Person | Responsibilities |
|------|--------|------------------|
| Sole developer | Greg | Full SDLC: requirements capture, design, code, tests, CI/CD, packaging, docs, UAT support, handover |
| Stakeholder / product owner | Jeff | Business decisions, scheduled reviews, UAT, acceptance sign-off; owns maintenance after handover (D13) |
| Non-technical reviewer | Jackie (P04, confirmed by Jeff 11 Dec 2026; session w/c 25 Jan 2027) | Usability review on real tasks |

### SDLC stage ownership

| Stage | Responsible | How it plays out |
|-------|-------------|------------------|
| Requirements | Jeff (owns) + Greg (captures) | Jeff defines need; Greg produces personas/stories/criteria Jeff reviews |
| Design | Greg | Wireframes, schema, ADRs, reviewed at boundaries (Jeff accepted proposed ADRs 001–007, D14) |
| Implementation | Greg | All application code, tests, CI |
| Testing | Greg (automated) + Jeff (acceptance) | Vitest/RTL suites; Jeff runs UAT01–15 and signs off (D12/D15) |
| Deployment | Greg (build) + Jeff (release decision) | Installer via release workflow; Jeff accepts the exact tested candidate |
| Maintenance | Jeff | Documented codebase; agreed post-handover ownership |

---

## 4. Objectives & success criteria

### Objectives

1. Deliver the agreed F01–F13 scope within 7 working weeks / 112 h.
2. One prioritised work queue with visible, explainable priority reasons.
3. Issues, lifecycle history and confirmed solutions retrievable via search.
4. Validated backup, restore and controlled privacy operations.
5. A tested NSIS-installed release plus user/maintenance documentation and Jeff's recorded acceptance.
6. Honest documentation across the SDLC, including gaps.

### Success criteria

- For each agreed search query, at least one relevant record appears in the **top three** results.
- Report figures agree with hand calculations; displayed report downloads as CSV matching the screen.
- Full export → restore preserves logical records and IDs; malformed imports change nothing.
- App installs offline and runs without developer tools on Jeff's x64 machine.
- Release gate: **no** unresolved critical/high security defects, data-loss defects, or faults blocking essential tasks, plus Jeff's recorded UAT acceptance.
- Performance targets (proposed, revisit after Sprint-1 measurement): filtered search/queue < 1 s on the agreed 5,000-record fixture; cold start < 5 s on Jeff's machine.

---

## 5. Business value

| Need | First-release response | How value is assessed |
|------|------------------------|------------------------|
| Support competes with engineering time | One prioritised active-work list | Jeff completes a prioritisation task and judges the ordering |
| Previous fixes hard to retrieve | Weighted search over symptoms/tags/solutions | Timed retrieval tasks where a baseline exists |
| Engineering knowledge must persist | Timestamped history + saved solutions | Jeff follows a closed issue report → outcome |
| Support effort needs visibility | Counts by customer/product, time-to-first-resolution | Compare reports with hand calculations |
| Maintainable handover | Modular JS, tests, docs, reproducible builds | Jeff follows install/maintenance guides |

No percentage time-saving claims without measurements.

---

## 6. Tech stack

| Layer | Technology | Justification |
|-------|------------|---------------|
| Desktop | Electron (stable) | Familiar JS desktop dev; bundled runtime |
| UI | React + JavaScript/JSX | Reusable forms/views without adding a TS toolchain (ADR-002) |
| Build | electron-vite / Vite | One config for main, preload, renderer |
| Styling | CSS Modules + custom properties | Small design system, theme tokens |
| Storage | SQLite via better-sqlite3 | Relational data, transactions, embedded file |
| Validation | Zod | Boundary schemas for ops and imports |
| Tests | Vitest + RTL + jsdom; Playwright spike optional | Vite-aligned; user-centred component tests |
| Quality | ESLint, Prettier, markdownlint, Husky | Automated consistency; pre-commit checks |
| Commits/changelog | Conventional Commits, commitlint, commit-and-tag-version | Readable history; automated CHANGELOG + tags + releases |
| Packaging | electron-builder, offline NSIS | `JJ-SupportDesk-Setup-x.y.z.exe`, per-user install |
| CI/CD | GitHub Actions (`ci.yml`, `release.yml`) | Locked install, lint, tests, build; manual release gate |
| Planning | Trello | Visible backlog, WIP limits |
| Runtime | Node.js LTS (24 line), pinned | Tooling baseline; `npm ci` in CI |

Version policy: verify compatible stable versions in Sprint 1, record in
ADR-002 + lockfile. Test
better-sqlite3 rebuild/packaging immediately.

---

## 7. Architecture overview

![Process boundary](docs/diagrams/architecture-boundary.svg)

<details>
<summary>Mermaid source</summary>

```mermaid
flowchart TD
    UI[React renderer] -->|Narrow operations| PRE[Preload bridge]
    PRE -->|Validated IPC| MAIN[Main-process handlers]
    MAIN --> LOGIC[Search, priority and lifecycle]
    MAIN --> STORE[Storage and recovery]
    STORE --> DB[(Local SQLite)]
    STORE --> FILE[User-selected export or backup]
```

</details>

The renderer only sees the methods it needs: no arbitrary channels, SQL
or file paths. Release loads packaged local assets; no production HTTP
server. Detail: `docs/architecture.md`, `docs/workflow.md`.

### Programming paradigm

Primarily **event-driven**: IPC handlers in main, event/state-driven
renderer: a support tool is reactive (click → validated IPC →
transaction → updated view). Business rules (priority, search, lifecycle
guards, report arithmetic) are implemented as **pure functions** in
separate modules so they run and test without Electron, satisfying the
initiation requirement that the logic core is UI-free and testable.

---

## 8. Risk register

| ID | Risk | Likelihood | Impact | Mitigation |
|----|------|-----------|--------|------------|
| R1 | Capacity exceeded | Medium | High | Track hours per sprint; 4 h reserve/sprint; agree reductions before adding work |
| R11 | Compressed Week 2 (4 days around the break) or holiday disruption slips Sprint 1 | Medium | Medium | Week 1 carries no production code; reserve hours; Mon–Fri rule and zero-hour break keep the calendar honest |
| R2 | Native SQLite packaging fails late | Medium | High | Package+install in Sprint 1; document rebuild; keep test/package builds separate |
| R3 | Jeff's review time limited | Medium | Medium | Short scheduled reviews; concise async decision notes (`docs/open-questions-jeff.md`) |
| R4 | Search targets become open-ended | Medium | Medium | Agree representative queries; bounded algorithm; log unsupported examples |
| R5 | Import/privacy work grows | Medium | Medium | Constrain schema; explicit procedures; synthetic fixtures; early effort review |
| R6 | GitHub/Trello limits | Low | Medium | Confirm minutes/permissions early; keep reproducible local scripts |
| R7 | Data loss | Low | High | Transactions, consistent backups, demonstrated recovery |
| R8 | Polish consumes test time | Medium | Medium | Small design system; accessibility first; no decorative expansion |
| R9 | Evidence gaps appear late | Low | High | Update evidence docs at every review |
| R10 | Real customer data slips into dev | Low | High | Synthetic fixtures only until D9 compliance confirmed |

> Register reviewed 18 Dec 2026 (Sprint 1, Day 5): all eleven risks
> remain live. R1 (capacity) and R11 (compressed Week 2) are the
> closest watch items going into the four-day second week; R2 starts
> burning down on Day 9 with the installer spike. No likelihood or
> impact scores changed.

---

## 9. Security & data protection (summary; detail in `docs/security-privacy.md`)

- Electron hardening: context isolation, sandbox, no Node integration in
  renderer, narrow validated IPC, restrictive CSP, plain-text rendering
  (no raw HTML), no unexpected navigation/shell.
- Parameterised queries, foreign keys, Zod validation, transactions.
- Import safety: size/count limits, version/schema checks, previewed
  confirmed restore with automatic pre-restore backup.
- Privacy: minimal contact data, documented export/redaction procedure,
  no telemetry, no customer content in CI/Trello; CSV formula
  neutralisation; SQLite/exports unencrypted → warn + USB backup (D10).
- Synthetic data only until Jeff confirms purpose/lawful basis/retention (D9).
- Release security: least-privilege workflow permissions, pinned/verified
  action refs, no release secrets to untrusted PRs, checksum per installer.
- Signing deferred (D11: unsigned builds accepted; SmartScreen warning
  expected and recorded). Distribution: approved installer copied to
  Jeff's USB drive.

---

## 10. Supporting practices

- **ADRs**: `docs/adr/`, seeded 001–007 from the plan, template in `000`.
- **CI/CD**: `ci.yml` gates every PR; `release.yml` (manual) generates
  changelog/tag/installer/GitHub Release.
- **Conventional Commits + commitlint + Husky**: history feeds
  `commit-and-tag-version` for the automated `CHANGELOG.md`.
- **Retrospectives**: `docs/retrospectives/sprint-N.md` each boundary.
- **UAT**: scripted UAT01–15 with per-test evidence + signed record.
- **Portfolio evidence**: `docs/portfolio-evidence/` with a screenshots
  library, kept current each sprint.
- **Learning log**: CPD entries in `docs/learning-log.md`.

---

## 11. Confirmed decisions (Jeff, 14 Oct 2026)

D1 dates after approval · D2 x64 + agreed test machine · D3 priority
constants/thresholds stand (age cap reviewable) · D4 search weights
stand, synonym list only if justified · D5 closure needs recorded
customer confirmation or documented N/A reason · D6 performance targets
stand pending Sprint-1 measurement · D7 repo/licence agreed · D8 access/
retention agreed · D9 compliance before real data · D10 USB drive
provided for backups · D11 unsigned OK; USB delivery · D12 UAT dates
scheduled once dates set · D13 Jeff owns maintenance · D14 ADRs 001–007
accepted · D15 Jeff will sign the tested build at UAT.

> Update (10 Dec 2026): the working dates D1 deferred are now set by the
> revised schedule: Mon 14 Dec 2026 to Fri 5 Feb 2027, Mon–Fri, 16 h
> per active week, breaks as per section 2. Jeff's review availability
> across those dates and the Week-7 UAT slot remain to be confirmed
> (Q1/Q4 in `docs/open-questions-jeff.md`).

---

## 12. Documentation checklist

Docs stay current as work lands; see `AGILE_SDLC_STRATEGY.md` (repository layout) for the full
map. Every structural choice gets an ADR; every sprint gets a
retrospective; every feature keeps its story → card → PR → test → UAT
chain.
