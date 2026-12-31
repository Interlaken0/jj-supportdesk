# Sprint 1 Retrospective

**Dates:** 14–18 Dec + 28–31 Dec 2026 (Weeks 1–2; Christmas break 21–27 Dec)
**Sprint goal:** Confirm baseline; requirements, wireframes, architecture and decisions documented; app shell + SQLite + CI foundations; early packaged installer.

> Fill this in at the sprint boundary: honest, dated, no invented
> results. Suggested prompt for this sprint: **packaging assumptions**.

## Goal vs actual outcome

Goal met in substance. Everything on the sprint-goal list shipped:
design baseline confirmed, app shell live, SQLite schema migrated and
seeded, CI green, and the packaged installer verified end to end.
The v0.0.1 release (installer + checksum) was a bonus on top of the
planned spike. Sprint total ran 35 h against 32 planned.

## Completed / carried over

- Completed: US12 all 4 items; US10 item 1 (tokens, shell, persisted theme).
- Carried (with reason): US10 items 2–3, planned for Sprints 2 and 3
  by design; Q6 closed 31 Dec, Jeff confirmed placeholders carry the
  work so the seed fixture ships as-is.

## Estimate vs actual hours

| Area | Planned | Actual | Note |
|------|---------|--------|------|
| Requirements/design | 12 | 16 | Mockup set + Mermaid reversal |
| App/data/build foundations | 11 | 14 | Environment debugging Day 6 (6 h) |
| Tests/docs/review | 5 | 5 | |
| Reserve used | 4 | 0 | Absorbed above; total 32 / 35 |

## What helped

- better-sqlite3 being N-API: the assumed hardest packaging risk
  simply vanished; no rebuild, no @electron/rebuild.
- Drawing the design-system token sheet in Week 1: tokens.css was a
  translation exercise, not a design exercise.
- CI on a clean runner caught real faults the dev machine masked
  (node-gyp implicit rebuild; commitlint --last; electron-builder
  implicit publish). Fixing them now is far cheaper than at handover.

## What hindered

- This machine's environment quirks cost the most time: the
  ELECTRON_RUN_AS_NODE system variable and the skipped Electron
  postinstall (Day 6), and the allowScripts config that hid the
  binding.gyp fault until CI.
- Compressed week: 4 working days carrying a 5-day workload ran to
  19 h against a nominal 16 h week.

## One genuine defect / learning example

The migration runner scanned `migrations/` on disk at runtime. Unit
tests passed, dev launch failed: electron-vite bundles main into a
single `out/main/index.js`, so `__dirname` pointed at `out/main/`
where no such directory exists. Reproduced via `npm start`, root
cause identified, fixed by a static `migrations/index.js` registry
the bundler includes, verified in the packaged app and via the
existing migrate tests. New convention recorded: never fs-scan
runtime directories in bundled code.

## Jeff's feedback

_Awaiting his reply to the 31 Dec milestone report; record verbatim here._

## Improvements for next sprint (owner: Greg)

1. Verify through the packaged path before claiming done on anything
   that touches the filesystem or native modules.
2. Test workflow YAML flags locally before pushing (the `--last 1`
   failure was preventable in one local command).
3. Pad compressed-week estimates: 19 h delivered in a 16 h week says
   the plan should have said ~19 h.
