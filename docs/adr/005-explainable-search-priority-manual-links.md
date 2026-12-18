# ADR 005: Explainable search/priority + manual issue links

## Status

Proposed (D14). Flip to Accepted after the Sprint-1 review records it.
Constants confirmed by Jeff: D3 (priority), D4 (search
weights; synonym list only if justified for acceptance examples).

## Context

The core value is *retrieving known fixes*. Two tempting routes: fancy
similarity/AI search, or a transparent scorer Jeff can read, tune and
trust within a fixed 7-week window.

## Options considered

- **Weighted keyword/tag scoring + manual links**: chosen.
- **Automatic similarity detection (e.g. Jaccard suggestions)**: deferred backlog item; tuning + false-positive UX costs scope.
- **Semantic/AI search**: excluded: offline constraint, dependency weight, unexplainable results, scope.

## Decision

- **Search:** normalise case/punctuation; score per field with visible
  weights (tags ×4, title ×3, solution ×2, description ×1), restricted
  by product/category filters; stable deterministic tie-break; optional
  small Jeff-approved synonym list only if needed for agreed acceptance
  queries. Results always show **match reasons**.
- **Priority:** category base (critical 40, irritating 20, improvement
  10, nice-if 5, other 5, off-topic 0) + 1 point per 3 complete open
  days capped at +10 (off-topic never ages) → mapped to P1–P4 by agreed
  thresholds; manual override wins and requires a reason; the factors
  are displayed ("why is this high?").
- **Relationships:** manual `related-to` / `duplicate-of` links by ID;
  reject self-links, missing IDs, duplicate links.

## Reasons

Explainability is a feature: Jeff must see *why* an item ranks where it
does, and a reviewer can follow plain-language pseudocode (in
`docs/algorithms-and-data-structures.md`). Pure functions → fully
unit-testable with a frozen clock.

## Consequences

- Positive: predictable, tunable, demonstrable acceptance (top-3
  retrieval on agreed queries); directly testable and demonstrable.
- Negative: no fuzzy/semantic matching: genuinely different wordings
  may miss; mitigated by tags + the optional synonym list.
- Clock is injected so age logic is deterministic under test.

## Security & testing implications

Queries are normalised tokens against parameterised reads; unit tests
cover weight boundaries, tie-breaks, empty/punctuation queries, override
precedence.

## Links

- `docs/project-plan.md` §6 algorithms · `docs/algorithms-and-data-structures.md`
