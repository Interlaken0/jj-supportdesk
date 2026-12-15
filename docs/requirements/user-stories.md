# User Stories & Acceptance Criteria: JJ SupportDesk

Proposed requirements (not fabricated quotations). T-shirt sizes are for
backlog triage; sprint commitments use hours. Each story becomes a
Trello card carrying these criteria.

> Final check completed 15 Dec 2026: US01–US13 acceptance criteria
> verified against F01–F13, the use cases and the sprint plan; no
> changes required.

| ID | Story | Acceptance criteria | Size | Sprint |
|----|-------|---------------------|------|--------|
| US01 | As Jeff, I want to maintain customers and products so issues have reliable references. | Add/edit succeeds; required values validate; archive preserves old links and removes options for new records. | M | 2 |
| US02 | As Jeff, I want to capture an issue quickly so support admin stays small. | With existing customer/product, a representative issue is recorded within 60 s after familiarisation; ID is unique; restart preserves it. | M | 2 |
| US03 | As Jeff, I want controlled status changes so the current position is clear. | Legal moves succeed; invalid moves fail in main-process validation; history and status save together. | M | 2 |
| US04 | As Jeff, I want a prioritised queue so I can choose the next task. | Filters combine correctly; computed/overridden priorities are explained; deterministic ties use age then ID. | L | 2 |
| US05 | As Jeff, I want to save solutions so previous work can be reused. | Solution summary required for Solution Found; resolved/closed solutions remain searchable. | S | 2 |
| US06 | As Jeff, I want relevant search results so I can retrieve a known fix. | Each agreed query places ≥1 relevant record in the top 3; empty/punctuation queries handled; result reasons visible. | L | 3 |
| US07 | As Jeff, I want to link related records so I can follow recurring issues manually. | Add/remove link works; self-links and invalid targets rejected; originals stay separate. | S | 2 |
| US08 | As Jeff, I want small reports so I can understand support patterns. | Counts and average match hand calculations; zero-resolved shows "Not available"; date boundaries defined; CSV of the displayed report matches screen. | M | 3 |
| US09 | As Jeff, I want backup and restore so I can recover my information. | Full export/restore preserves logical records and IDs; invalid import changes nothing; cancellation is safe. | L | 3 |
| US10 | As Jeff, I want a comfortable accessible interface so I can work in different conditions. | Light/dark/system persists; keyboard workflow, focus, errors and 200% zoom usable in each theme. | L | 1–3 |
| US11 | As Jeff, I want controlled personal-data handling so unnecessary details can be removed. | Contact-linked export works; redaction checklist covers free text/history; verified on synthetic data. | M | 3–4 |
| US12 | As Greg, I want repeatable checks and packaging so releases are reliable. | PRs run checks; Windows build produces an installable artefact; failed required checks block the release procedure. | L | 1–4 |
| US13 | As Jeff, I want a tested installed release and short guide so I can use and maintain the app. | Runs offline without dev tools; upgrade preserves data; UAT records build version and actual results. | M | 4 |

## Sizing key

XS trivial · S < ~2 h · M ~2–6 h · L ~6–14 h · XL must be split.
Convert to hours when the card enters a sprint (estimation approach in
`AGILE_SDLC_STRATEGY.md`).
