# Architecture: JJ SupportDesk

## Process boundary

![Process boundary](diagrams/architecture-boundary.svg)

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

- **Renderer (untrusted):** React views only. No Node APIs, no SQL, no
  file paths, no network.
- **Preload (bridge):** explicit, named invoke methods, the only door.
- **Main (trusted):** handlers validate sender + args (Zod), own the DB,
  dialogs and file system; call pure logic modules.
- **Logic (pure):** search scoring, priority, lifecycle guards, report
  arithmetic (no Electron imports; unit-testable in plain Node/Vitest).
- **Storage:** better-sqlite3 behind a small interface (swap-able per
  initiation principle 6); migrations; WAL; consistent backup API.

## Module sketch

```text
src/
├── main/           # Electron main: window, IPC handlers, storage, backup, import/export
│   ├── ipc/        # one file per operation group (issues, customers, search, data-ops)
│   ├── db/         # connection, migrations/, repositories, backup
│   └── logic/      # priority.js, search.js, lifecycle.js, reports.js (pure)
├── preload/        # contextBridge → window.supportDesk API (named methods only)
└── renderer/       # React views: Queue, IssueDetail, Search, Reports, Settings
tests/              # vitest: unit (logic), component (RTL), integration (real temp SQLite)
```

## Security responsibilities by layer

| Layer | Responsibility |
|-------|----------------|
| Renderer | Plain-text rendering, labels/focus/contrast, no secrets |
| Preload | Smallest possible surface; no dynamic channel names |
| Main | Validate everything, parameterised SQL, transactions, file dialogs, CSP |
| Logic | Deterministic, side-effect-free, frozen-clock testable |
| Storage | Constraints, FKs, migrations, atomic restore |

## Paradigm

Event-driven shell + pure functional core (justification in
`PROJECT_INITIATION.md` §7).

## Technical specifications

Confirmed 17 Dec 2026 against the agreed stack (ADR-002/003/004) and the
strategy's tech table.

- **Packaging:** electron-builder → `JJ-SupportDesk-Setup-x.y.z.exe`
  (NSIS, per-user, offline); unsigned by decision (D11/Q5); updates are
  manual reinstalls that preserve data (ADR-006).
- **Runtime:** bundled Electron runtime ships with the installer; the
  app needs nothing installed on Jeff's PC. Dev tooling pins Node LTS.
- **Window:** native Windows title bar, sensible minimum size; zoom up
  to 200% keeps controls usable (NFR03).
- **IPC surface:** named invoke methods only, one file per operation
  group (`issues`, `customers`, `search`, `data-ops`); every call
  validates sender + args with Zod in main before touching storage.
- **Storage engine:** SQLite via better-sqlite3 in the main process
  only; WAL mode, foreign keys ON, ordered migrations recorded in
  `schema_migrations`; schema draft in `database/schema.md`.
- **Pure logic:** priority scoring, search scoring, lifecycle guards,
  report arithmetic live in `src/main/logic/` with no Electron imports,
  so they run under plain Node/Vitest with a frozen clock.
- **Theme:** CSS custom properties only; light/dark/system resolved at
  startup and persisted in `settings`; identical layout both themes.
- **File access:** renderer never sees paths; export, restore and
  backups go through main-process dialogs to user-selected locations
  (local disk or Jeff's USB stick, ADR-007).
- **Offline guarantee:** no telemetry, no auto-update calls, no
  network access anywhere in the app (`PROJECT_INITIATION.md` §1:
  "an offline Windows desktop application", "everything runs locally
  in SQLite").
