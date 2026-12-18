# ADR 007: Backup, restore, USB retention and privacy redaction

## Status

Proposed (D14). Flip to Accepted after the Sprint-1 review records it.
Jeff provides an external USB drive (D10). Arrangement
agreed 11 Dec 2026: stick kept away from the PC, backup copied across
weekly, last 4 backups kept.

## Context

A single local SQLite file is one disk failure away from data loss, and
privacy requests must be honoured across live data **and** backups.

## Options considered

- **In-app consistent backup + validated atomic restore + documented USB copies**: chosen.
- **Same-disk copies only**: protects against mistakes, not disk loss; insufficient alone.
- **Cloud backup**: excluded (offline product; no customer content off-device).

## Decision

- Use SQLite's consistent backup operation (not blind file copy of an
  open DB): daily backup on first use + automatic backup before every
  restore or schema migration.
- Documented procedure copies backups to Jeff's **external USB drive**
  (D10): kept away from the PC, copied weekly, last 4 backups kept
  (agreed 11 Dec 2026); optional second rotated drive.
- Restore: validate file → preview what will be replaced → confirm →
  atomic commit. Preserve IDs/history. A failed/invalid restore leaves
  the current database untouched.
- Restoring an **older** backup re-applies recorded privacy removals
  before normal use; a small privacy-action record tracks what must be
  re-run (without storing the removed content).
- Backup expiry/removal responsibilities for the USB drive are
  documented in the recovery guide.
- Warn clearly: SQLite data and JSON/CSV exports are **not** encrypted;
  exported files may contain sensitive information.

## Reasons

Availability (recoverable) + confidentiality (sensitive data stays
local/removable) + integrity (atomic, validated). Aligns with data
minimisation and honest erasure limits: physical deletion from every
backup/free text can't be proven by clearing one field [R8–R9].

## Consequences

- Positive: demonstrated recovery (UAT14); clear operational owner
  (Jeff, D13); privacy procedure is auditable.
- Negative: redaction across backups is procedural, not automatic;
  the checklist and privacy-action record carry the burden; test on
  synthetic examples.

## Security & testing implications

Interrupt/corrupt/disk-failure restore tests; privacy redaction
rehearsal on synthetic data; CSV formula-neutralisation on export.

## Links

- `docs/project-plan.md` §12 · `docs/security-privacy.md` · ICO guidance [R8, R9]
