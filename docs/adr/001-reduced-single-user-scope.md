# ADR 001: Reduced single-user scope

## Status

Proposed — Jeff accepted the proposed ADR set on 14 Oct 2026 (D14);
flip to Accepted after the Sprint-1 review records it.

## Context

Jeff's original wishes (`initiation.md` §3) span six areas: customer
focus, marketing, engineering workflow, literature, lifetime tracking
and organisation — far more than a 7-week / 112-hour solo build can
deliver. Attempting all of it guarantees a shallow, unfinished product.

## Options considered

- **Full wish-list build** — broad but undeliverable in the window; high risk of nothing working end-to-end.
- **Reduced core (F01–F13), single user, offline** — the brief's spine: capture, lifecycle, queue, search, solutions, reports, backup/privacy, installer.
- **Core + Phase-2 stretch (versions, sign-off pairs, fix kinds)** — only if capacity allows with Jeff's recorded approval.

## Decision

Build the reduced F01–F13 scope. Data model is *designed* so later
phases fit (fields-before-screens, archive-not-delete, vocabularies in
data), but Phase 2+ features are not built.

## Reasons

The lifecycle + searchable solutions are the spine every later wish
hangs from. A working narrow product with UAT acceptance beats a wide
broken one. Explicit exclusions are recorded in `PROJECT_INITIATION.md`.

## Consequences

- Positive: deliverable scope; deep evidence per feature.
- Negative: some of Jeff's wishes wait for later phases; recurring-issue
  detection is manual links (F08) not automatic suggestions.
- Handling: phased pathway documented; ADR-005 covers the manual-link
  trade-off; change control requires Jeff's recorded decision.

## Security & testing implications

Smaller attack surface; test effort concentrates on the core paths.

## Links

- `docs/project-plan.md` §2 (scope), §17 (D14)
- `initiation.md` §6 (phases)
