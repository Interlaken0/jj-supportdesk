# Sprint 1 milestone report: JJ SupportDesk

**Sprint:** 1 (Foundations, requirements & design) · Weeks 1–2: 14–18 Dec + 28–31 Dec 2026; Christmas break 21–27 Dec
**Sprint goal:** Confirm baseline; requirements, wireframes, architecture and decisions documented; app shell + SQLite + CI foundations; early packaged installer.
**Report date:** Thu 31 Dec 2026, sent same day as sprint review, by email · **From:** Greg · **To:** Jeff

## Done this sprint

- Week 1: requirements, personas, use cases and 20 user stories; 16
  hand-drawn mockups + design-system token sheet; architecture,
  workflow, schema and algorithm docs; ADRs 001–007; Trello backlog.
- Electron + React scaffold with a hardened IPC boundary
  (contextIsolation, sandbox, no nodeIntegration).
- SQLite data layer live: 7-table schema via a transactional
  migrations ledger, Zod boundary validation, idempotent seed fixture;
  28 unit tests green.
- App shell and design tokens; light/dark/system theme persisted to
  the settings table through validated IPC.
- electron-builder NSIS installer built and verified end to end on a
  real machine: installs, launches, holds data, uninstalls cleanly.
- CI live on GitHub Actions (Windows runner): install, commitlint,
  tests and build on every push and PR; first release workflow run
  published v0.0.1 with installer + SHA-256 checksum.

## Goal vs plan

| Area | Planned h | Actual h | Note |
|------|-----------|----------|------|
| Requirements/design | 12 | 16 | Week 1 incl. mockup set and Mermaid reversal |
| App/data/build foundations | 11 | 14 | Incl. environment debugging Day 6 (6 h) |
| Tests/docs/review | 5 | 5 | 28 tests; CI caught 3 config faults, all fixed |
| Reserve | 4 | 0 | Absorbed into the areas above; sprint total 32 / 35 |

**Carried over:** US10 items 2–3 (keyboard workflow in Sprint 2, full
a11y pass in Sprint 3; both planned that way from the start). Jeff
confirmed on 31 Dec that the placeholder vocabulary carries the work,
so the seed fixture ships as-is (Q6 closed). ESLint/Prettier approved
in ADR-002 but not yet installed; `lint` script exists.

## Demo

- Shown at sprint review 31 Dec · attached screenshots:
  `ui-theme-toggle.png`, `ui-packaged-app.png`,
  `ui-install-uninstall.png`, `process-ci-first-green.png`,
  `process-release-v0.0.1.png`

## Review outcome

_Awaiting Jeff's reply (report emailed 31 Dec 2026); to be recorded
verbatim in `../sprints.md` when received._

## Decisions needed from you

1. Sprint 1 accept, or return anything?

## Next sprint preview

- Customer/product records; issue capture; lifecycle + transactional history; prioritised, filterable, explainable queue; solutions; manual links.

---
Answers recorded verbatim in `../open-questions-jeff.md`; review outcome
in `../sprints.md`; feedback in `../retrospectives/sprint-1.md`.
