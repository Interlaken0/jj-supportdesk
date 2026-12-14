# Database Design Notes — JSON → SQLite mapping

Jeff's `data-model.md` is the shared spine. This file
records how it maps to SQLite and every **deliberate reduction** — the
evidence that reductions were chosen, not dropped silently.

## Mapping decisions

| Jeff's model | SQLite implementation | Note |
|--------------|------------------------|------|
| `Customer.contacts` list | `contacts` table (FK) | keeps personal data in one place for privacy ops |
| `Item.solution` object | columns on `items` | one solution per item; guard requires `solution_summary` for Solution Found |
| `Item.history` list | `status_history` table | append-only, FK'd, drives resolution-time stats |
| `Item.links` list | `item_links` table | UNIQUE + self-link CHECK |
| `Item.priority` object | **derived, not stored** | factors may be cached for display; recomputable |
| `Item.signOff`, `foundInVersion`, `fixedInVersion` fields, `Version` table | **designed-for, deferred (Phase 2)** | fields may exist as nullable columns or be migration-added; record which |
| `Article`, `PublicationBatch`, `Communication`, `TimeEntry` | **not built** (Phases 3–5) | documented future shape only |
| `consentToQuote` | deferred (Phase 3) | no marketing use in scope |
| `tags` | JSON array column | validated list; upgrade path = Tags table |
| vocabularies | `settings` table | Jeff-editable lists, not hardcoded |
| `id` counters | text IDs with per-prefix counters in `settings` | never reuse/renumber |
| `archived` | flag on items | closure hides, never deletes (principle 3) |

## Why relational (and not a document store / plain JSON)

Issues↔customers↔products↔history↔links are connected records where
consistency matters (status + history commit together). SQLite gives
FKs, CHECK constraints, UNIQUE indexes and ACID transactions in one
embedded file — no server, offline-friendly, trivially back-up-able via
the SQLite backup API. A JSON file is an interchange format here
(export/backup), not the database. Full discussion: `project-plan.md`
§6 — that comparison is recorded there.

## Import policy

- General restore only accepts the app's **versioned export schema**.
- A separate documented dev importer adapts Jeff's fictional
  `sample-data.json` — it must not silently drop unsupported fields;
  unknown fields are reported.
- Compare logical content on restore, not byte-for-byte JSON formatting.

## Index plan (start)

- `items(status, archived)` — queue query
- `items(customer_id)`, `items(product_id)` — filters/reports
- `status_history(item_id, at)` — history + resolution time
- `item_links(item_id)`, `item_links(target_id)`
- Revisit with the 5,000-record performance fixture (NFR02).

## Reserved-but-designed fields

Keep the "fields before screens" principle: where a later phase needs a
field (`fix_kind`, `found_in_version`), prefer including the nullable
column now over a migration later — record choices above as they're made.
