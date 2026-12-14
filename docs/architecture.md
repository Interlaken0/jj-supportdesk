# Architecture — JJ SupportDesk

## Process boundary

```mermaid
flowchart TD
    UI["React renderer"] -->|"Narrow operations"| PRE["Preload bridge"]
    PRE -->|"Validated IPC"| MAIN["Main-process handlers"]
    MAIN --> LOGIC["Search, priority and lifecycle"]
    MAIN --> STORE["Storage and recovery"]
    STORE --> DB[("Local SQLite")]
    STORE --> FILE["User-selected export or backup"]
```

- **Renderer (untrusted):** React views only. No Node APIs, no SQL, no
  file paths, no network.
- **Preload (bridge):** explicit, named invoke methods — the only door.
- **Main (trusted):** handlers validate sender + args (Zod), own the DB,
  dialogs and file system; call pure logic modules.
- **Logic (pure):** search scoring, priority, lifecycle guards, report
  arithmetic — no Electron imports; unit-testable in plain Node/Vitest.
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
