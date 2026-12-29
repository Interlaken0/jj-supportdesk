# Database Schema: JJ SupportDesk

SQLite via better-sqlite3 · WAL mode · foreign keys ON · migrations in
`src/main/db/migrations/` applied in order, recorded in
`SchemaMigrations`. IDs are text (`CUS-0001`, `ITM-0042`), never reused.
Timestamps ISO-8601 UTC. Optional missing values are `NULL`.

> Status: **v1 live** (28 Dec 2026): DDL confirmed against migration
> `001-initial-schema.js` in `src/main/db/migrations/`. Vocabulary
> columns carry no CHECK constraint because vocabularies live in
> `settings` (principle 8). Mapping decisions from Jeff's
> `data-model.md` are in `design-notes.md`.

## ERD

PNG export: `../portfolio-evidence/screenshots/db-erd.png`
(generated from this source, 17 Dec 2026).

```mermaid
erDiagram
    CUSTOMERS ||--o{ CONTACTS : has
    CUSTOMERS ||--o{ ITEMS : raises
    PRODUCTS ||--o{ ITEMS : concerns
    ITEMS ||--o{ STATUS_HISTORY : records
    ITEMS ||--o{ ITEM_LINKS : links
    ITEM_LINKS }o--|| ITEMS : targets

    CUSTOMERS {
        text id PK "CUS-nnnn"
        text name
        text cohort
        int active
    }
    CONTACTS {
        int id PK
        text customer_id FK
        text name
        text email
    }
    PRODUCTS {
        text id PK "PRD-nnnn"
        text name
        text components "JSON array"
        int active
    }
    ITEMS {
        text id PK "ITM-nnnn"
        text type "problem wish question feedback"
        text title
        text customer_id FK
        text product_id FK
        text status
        text category
        text solution_summary
        int priority_override
        int archived
    }
    STATUS_HISTORY {
        int id PK
        text item_id FK
        text from_status
        text to_status
        text by
        text note
        text at
    }
    ITEM_LINKS {
        int id PK
        text item_id FK
        text kind "related-to duplicate-of"
        text target_id FK
    }
```

`settings` and `schema_migrations` are internal stores (key/value
vocabularies, migration ledger), not domain entities, so they stay off
the ERD.

## Tables

### customers
| Column | Type | Notes |
|--------|------|-------|
| id | TEXT PK | `CUS-nnnn` |
| name | TEXT NOT NULL | org/trading name |
| cohort | TEXT | `beta`/`release`/`internal`/`other` (vocabulary) |
| notes | TEXT NULL | |
| active | INTEGER NOT NULL DEFAULT 1 | 0 = archived, never deleted |
| created_at | TEXT NOT NULL | ISO-8601 UTC |

### contacts  *(minimal personal data, see security-privacy)*
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK | |
| customer_id | TEXT NOT NULL → customers(id) | |
| name | TEXT | |
| email | TEXT | |

### products
| Column | Type | Notes |
|--------|------|-------|
| id | TEXT PK | `PRD-nnnn` |
| name | TEXT NOT NULL | |
| components | TEXT (JSON array) | optional finer split, e.g. Designer/Connector/Help |
| active | INTEGER NOT NULL DEFAULT 1 | |

### items  *(central record: problem/wish/question/feedback are all items)*
| Column | Type | Notes |
|--------|------|-------|
| id | TEXT PK | `ITM-nnnn` |
| type | TEXT NOT NULL | `problem`,`wish`,`question`,`feedback` |
| title | TEXT NOT NULL | |
| customer_id | TEXT NOT NULL → customers(id) | |
| contact_name | TEXT NULL | which of the customer's people raised it |
| product_id | TEXT NOT NULL → products(id) | |
| component | TEXT NULL | must be one of product.components if set |
| symptoms | TEXT NOT NULL | what the customer observed |
| details | TEXT NULL | steps/environment |
| tags | TEXT (JSON array) | lower-case keywords, documented compromise (ADR/design-notes) |
| category | TEXT NULL | `critical`,`irritating`,`improvement`,`nice-if`,`off-topic`,`other` |
| status | TEXT NOT NULL DEFAULT 'new' | `new`,`investigating`,`solution-found`,`resolved`,`closed` |
| solution_summary | TEXT NULL | required for Solution Found (guard) |
| solution_text | TEXT NULL | fuller explanation |
| fix_kind | TEXT NULL | `engineering-fix`,`published-workaround`,`better-documentation`,`other` |
| close_reason | TEXT NULL | required on exceptional closure |
| source | TEXT | `email`,`phone`,`meeting`,`in-app`,`other` |
| priority_override | INTEGER NULL | manual band; `priority_override_reason` TEXT NULL required with it |
| archived | INTEGER NOT NULL DEFAULT 0 | closed → hidden from queue, still searchable |
| owner | TEXT NOT NULL DEFAULT 'jeff' | |
| created_at / updated_at | TEXT NOT NULL | |

Computed-not-stored: priority score/band/factors, queue membership,
statistics, similarity, derived per
`docs/algorithms-and-data-structures.md`. (Priority factors may be cached
for display but are always re-derivable.)

### status_history  *(append-only)*
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK | |
| item_id | TEXT NOT NULL → items(id) | |
| from_status | TEXT NULL | NULL on creation |
| to_status | TEXT NOT NULL | |
| by | TEXT NOT NULL DEFAULT 'jeff' | |
| note | TEXT NULL | reason where required |
| at | TEXT NOT NULL | |

### item_links
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK | |
| item_id | TEXT NOT NULL → items(id) | |
| kind | TEXT NOT NULL | `related-to` / `duplicate-of` |
| target_id | TEXT NOT NULL → items(id) | |
| created_at | TEXT NOT NULL | |
| table-level | UNIQUE(item_id, kind, target_id) | + CHECK(item_id != target_id) |

### settings
Key/value for vocabularies (type, category, fixKind, closeReason,
cohort, source), theme preference, counters. **Vocabularies live in
data, not code** (initiation principle 8).

### schema_migrations
| version INTEGER PK | applied_at TEXT | description TEXT |

## Integrity rules

- Status + history insert in **one transaction** (all-or-nothing).
- Archived customers/products can't be selected for **new** items but
  remain valid for existing references.
- Restore validates version/schema/references → atomic commit.
- Parameterised statements only. No string-built SQL anywhere.
