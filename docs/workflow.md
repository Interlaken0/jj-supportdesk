# Workflow: how a customer report becomes reusable knowledge

**Owner:** Greg; business rules reviewed by Jeff.
**Inputs:** manually entered issue + customer/product references.
**Outputs:** prioritised task, history, solution, searchable closed record.
**Exceptions:** invalid input, failed fix, duplicate, reopening, save
failure, privacy redaction.

```mermaid
flowchart TD
    A["Customer report"] --> B["Capture and validate"]
    B --> C{"Valid?"}
    C -->|"No"| D["Explain errors and retain input"]
    D --> B
    C -->|"Yes"| E["Save as New"]
    E --> F{"Answer already known?"}
    F -->|"No"| G["Investigate"]
    F -->|"Yes"| H["Record solution"]
    G --> H
    H --> I{"Works when checked?"}
    I -->|"No"| G
    I -->|"Yes"| J["Mark Resolved"]
    J --> K{"Closure evidence complete?"}
    K -->|"No"| L["Await confirmation"]
    L --> K
    K -->|"Yes"| M["Close and retain in search"]
    M -->|"Problem returns"| G
```

## Lifecycle state rules

| From | To | Condition |
|------|----|-----------|
| New | Investigating | none |
| New | Solution Found | answer already known |
| New | Closed | exceptional reason only: duplicate, off-topic, withdrawn, no action required |
| Investigating | Solution Found | `solution.summary` required |
| Investigating | Closed | exceptional reason only |
| Solution Found | Resolved | recorded confirmation the fix works |
| Solution Found | Investigating | fix failed |
| Resolved | Closed | recorded customer confirmation **or** documented N/A reason (D5) |
| Resolved | Investigating | reopen |
| Closed | Investigating | reopen; clears `archived` |

Every move appends `{ at, from, to, by, note }` to history (append-only).
Closing hides from the active queue; it never erases. Exceptional
closures record their reason alongside the transition.

## Data flow

```mermaid
flowchart LR
    J["Jeff (user)"] -->|"Issue, customer and product details"| P1["Capture and validate"]
    J -->|"Filters, queries and decisions"| P2["Queue, search and reports"]
    J -->|"Backup and privacy requests"| P3["Backup, restore and privacy"]
    A["Customer report (via Jeff)"] -.->|"Symptoms and outcome"| P1
    P1 -->|"Validated records"| D1[("SQLite: items, history, links")]
    D1 --> P2
    P2 -->|"Priorities, results and figures"| J
    P3 <-->|"Export, restore and redaction"| D1
    P3 <-->|"JSON, CSV and backup files"| D2[("User-selected files and backups")]
```

All data stays on the local machine. External input arrives only through
Jeff; no customer system connects directly. Every flow to a store
crosses the validated IPC boundary (`docs/architecture.md`).

## Plain-language rules (for the P04 reviewer)

- **Priority:** start with the category's base points; add a little for
  each few days the issue stays open (capped); Jeff's manual choice
  always wins and keeps its reason.
- **Search:** clean the query into single terms; points for matching
  tags > title > solution > description; highest score first; ties break
  the same way every time.
- **Reports:** count what was created in the period; average the time
  from creation to first Resolved; never-resolved items are left out.
