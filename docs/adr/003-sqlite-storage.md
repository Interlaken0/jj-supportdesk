# ADR 003: SQLite (better-sqlite3) as the storage engine

## Status

Proposed (D14). Flip to Accepted after the Sprint-1 review records it.

## Context

Issues, customers, products, contacts, history and links are connected
records: a status change and its history entry must commit **together**.
The app is single-user, offline, and must export/restore reliably.

## Options considered

- **SQLite via better-sqlite3**: embedded, transactional, relational, single file.
- **JSON file**: a file format, not a database: no indexed queries, transactions or integrity constraints. (JSON remains our *interchange* format for export/backup, not the store.)
- **Document store (e.g. MongoDB-style)**: flexible schema but weak relationship enforcement; needs a server, wrong fit.
- **Key-value / column-family / graph stores**: optimise for patterns this app doesn't have.
- **LocalStorage/IndexedDB only**: renderer-side, weaker integrity, awkward backup.

## Decision

SQLite through better-sqlite3, accessed only from the **main process**
behind a small storage module (`save/load/list/find`-style interface,
initiation principle 6). Migration-based schema with a
`SchemaMigrations` table; foreign keys + constraints + transactions;
WAL mode. Data file lives under the Windows user app-data location,
separate from installed binaries.

## Reasons

Data is genuinely relational; a single embedded file suits offline
desktop; synchronous API keeps the code readable and testable against a
real temporary database.

## Consequences

- Positive: ACID guarantees for multi-step writes; easy file backup
  (SQLite backup API, not blind file copy); portable.
- Negative: native module, but better-sqlite3 13.x is N-API
  (ABI-stable), so the shipped prebuild loads under Electron with no
  rebuild step; single-writer (fine for one user).
- JSON-to-SQLite mapping from Jeff's `data-model.md` is documented in
  `docs/database/design-notes.md`, including deliberate reductions;
  imports reject unknown shapes loudly rather than silently dropping
  fields.

## Security & testing implications

Parameterised queries only (no string-built SQL); FK + CHECK
constraints; transaction/failure-injection tests; restore validates
version/schema/references before committing atomically.

## Links

- `docs/project-plan.md` §6 (relational vs non-relational discussion) · `data-model.md` · better-sqlite3 docs [R10]
