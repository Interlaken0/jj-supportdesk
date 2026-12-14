# Algorithms & Data Structures — JJ SupportDesk

Each rule is stated twice: the working description, then plain-language
pseudocode a non-technical reader (P04) can follow. All logic is pure
functions — no Electron, no UI — unit-tested with an injected clock.

## 1. Priority scoring (F07)

**Working description:** score = category base + capped age; band via
thresholds; explicit override wins and stores a reason.

Bases (D3): critical 40 · irritating 20 · improvement 10 · nice-if 5 ·
other 5 · off-topic 0. Age: +1 per 3 complete open days, cap +10;
off-topic never ages. Bands P1–P4 at agreed thresholds.

```text
GIVEN an open issue
    START with the base points for its category
    ADD 1 point for every 3 complete days it has stayed open, up to +10
        (off-topic issues never gain age points)
    CONVERT the total into P1/P2/P3/P4 using the agreed thresholds
IF Jeff has chosen a priority himself
    USE his choice instead and keep his reason on record
```

Data structures: config `Map<category, basePoints>`; factor list
`string[]` persisted with the score for display
(e.g. `"category critical: +40"`, `"open 12 days: +4"`).
Queue ordering: priority score desc → age desc → ID asc (deterministic).

## 2. Weighted search (F06)

**Working description:** tokenise query (lowercase, strip punctuation);
per issue sum field weights for each matched term; filter by optional
product/category; sort desc, stable tie-break; return score + reasons.

Weights (D4): tags 4 · title 3 · solution 2 · description 1.

```text
GIVEN Jeff's search words
    CLEAN them (ignore capitals and punctuation) and split into terms
    FOR EACH issue
        score = 0
        ADD 4 for each term found in its tags
        ADD 3 for each term found in its title
        ADD 2 for each term found in its solution
        ADD 1 for each term found in its description
    KEEP only issues matching chosen product/category filters
    SHOW highest scores first; break equal scores the same way always
```

Structures: normalised term `Set`s per field (Set lookup O(1));
candidates as arrays scanned linearly — fine at 5,000 records (NFR02);
result objects `{ itemId, score, reasons[] }`. A small Jeff-approved
synonym `Map` may expand terms — only if needed for agreed acceptance
queries. This is keyword relevance, not language understanding.

## 3. Reports (F09)

**Working description:** count created-in-period grouped by
customer/product; average time-to-first-Resolved for items first
resolved in the period (created → first `resolved` history entry);
never-resolved excluded; reopening doesn't change the first-resolution
measure. Definitions displayed; CSV = exactly the on-screen figures.

```text
GIVEN a chosen period
    COUNT issues created in that period, grouped by customer and product
    FOR EACH issue first resolved in that period
        measure creation → its first Resolved status
    AVERAGE those; leave out never-resolved issues
    SHOW figures with definitions; CSV download matches the screen
```

Structures: history scanned once per item → first-resolution timestamp
map; grouped counts via `Map<key, count>`; UTC timestamps stored, local
dates displayed with consistent boundary translation.

## 4. Lifecycle state machine (F04)

Transition table (`Map<from, Set<to>>` + per-edge guard predicates):
guards enforce "solution summary required", "closure reason required",
"reopen clears archived". Guards return either the appended history
entry or a rejection reason — the DB layer wraps status+history in **one
transaction**.

## 5. Storage structures

- Relational tables: Customers, Contacts, Products, Items (solution
  fields on Items), StatusHistory, ItemLinks, Settings (vocabularies),
  SchemaMigrations.
- Tags: validated JSON array column initially — documented compromise;
  a Tags table is the upgrade path if tag queries outgrow it.
- IDs: `CUS-0001` / `ITM-0042` style text keys, never reused.
- Derived values (priority, queue membership, statistics, similarity)
  are **calculated, not stored as truth** — rule changes never
  invalidate data.
