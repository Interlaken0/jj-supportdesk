# UAT Scripts — JJ SupportDesk

Synthetic records only. Greg prepares the build + evidence sheet; **Jeff
performs the tasks.** For each test record: expected result · actual
result · pass/fail · defect ID · retest date. Screenshots →
`docs/uat/evidence/uatNN-<what>.png`.

| ID | Task | Pass condition |
|----|------|----------------|
| UAT01 | Install and start offline | Opens without Node.js/VS Code; version shown |
| UAT02 | Create customer/product + issue | Saved correctly; familiar-user capture meets agreed timing |
| UAT03 | Enter invalid data | Clear errors; no partial or misleading save |
| UAT04 | Filter queue + override priority | Correct membership/order; visible override reason |
| UAT05 | Move through solution → closure | Guards work; history complete; closed item leaves queue |
| UAT06 | Search a previous solution | Agreed relevant result within top three |
| UAT07 | Reopen a failed fix | Returns to Investigating; prior history/solution preserved |
| UAT08 | Manually link issues | Valid links work; self/missing/duplicate links rejected |
| UAT09 | Inspect reports | Figures agree with the supplied hand calculation |
| UAT10 | Export then restore | Logical content preserved; malformed file leaves data intact |
| UAT11 | Privacy-removal example | Synthetic personal data handled per documented checklist |
| UAT12 | Change theme; keyboard + zoom | Preference persists; critical tasks usable |
| UAT13 | Install an update | Existing data retained; app remains usable |
| UAT14 | Recover from a backup incl. a copy from Jeff's USB drive | Restored data verified incl. relationships and history |
| UAT15 | Download displayed report as CSV | File opens correctly; figures match the screen |

## Acceptance rule

No open critical/high security defect · no data-loss defect · no blocked
core workflow. Minor known defects need Jeff's recorded acceptance + a
follow-up card. Changed behaviour is retested. Approval applies to the
identified build — not a later untested rebuild.

## Sign-off record

Completed in the dedicated record: **`docs/uat-signoff.md`** — build
identity, per-test results, accepted limitations, decision and Jeff's
dated confirmation. Nothing is filled in until the tests actually run.
