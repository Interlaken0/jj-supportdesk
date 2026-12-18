# Security, Privacy & Recovery: JJ SupportDesk

An offline app still faces hostile **content** (crafted issue text,
malicious import files) and **operational** risk (lost device, bad
restore, personal-data requests). Electron configuration follows the
official security guidance [R1].

> Threat table reviewed 17 Dec 2026 (Sprint 1, Day 4): every risk maps
> to a control and a verification; consistent with `architecture.md`.

## 1. Threats → controls → tests

| Risk | Control | Verification |
|------|---------|--------------|
| Issue text executes as code | Plain-text rendering only; no raw HTML; restrictive CSP | Script-like input in security tests |
| Renderer gains privileged access | contextIsolation + sandbox; nodeIntegration off; narrow preload API | Malformed IPC args rejected |
| SQL injection / bad references | Parameterised queries; Zod validation; FKs | Negative tests on every handler |
| Unexpected navigation / shell | Deny unneeded windows/navigation/permissions; no arbitrary commands or paths from renderer | Config review + tests |
| Corrupt or oversized imports | Size/count limits; version/schema/reference checks; previewed confirmed restore | Corrupt-file test set |
| Partial database update | Transactions (status+history; all-or-nothing restore) | Failure-injection tests |
| Sensitive info leaks | Redacted logs; synthetic fixtures; no customer content, secrets or personal data in the public repo/CI/Trello | Review + checklist |
| Lost device / local access | Dedicated Windows account; screen lock; company-approved disk encryption (confirm w/ Jeff, D8) | Environment record |
| Dependency/release compromise | Supported deps; reviewed updates; least-privilege workflow; pinned actions; checksum per installer | Dependabot log; release record |

## 2. Privacy boundaries (UK GDPR; ICO guidance [R8, R9])

- **Controller = JJ Confederation Ltd via Jeff.** He decides purpose,
  lawful basis, retention and responses, documented **before** real
  data enters (D9). Features existing ≠ compliance declared.
- **Minimisation:** contacts store only `{ name, email }`; don't paste
  whole email threads; keep personal data out of free text where
  practical.
- **No telemetry, no cloud transfer** of customer content, ever.
- **Person-specific request procedure:**
  1. Review structured contacts + linked items + solution text +
     history notes + exports/backups.
  2. Export the person's records where appropriate.
  3. Redact/remove approved data per checklist; ambiguous matches and
     retention exceptions go to Jeff. **Erasure is not absolute**.
  4. Record the action in the privacy-action log (what/when/scope,
     never the removed content itself).
  5. Old backups: documented expiry/removal on the USB drive; a restore
     of an older backup re-applies recorded removals before use.
- Rehearse the whole procedure on **synthetic** data (UAT11).
- **Synthetic data only during development** until D9 compliance is
  confirmed (Jeff's decision stands: compliance sought first).

## 3. Export/backup confidentiality

- SQLite DB and JSON/CSV exports are **not encrypted** → the app warns
  on export; backups go to Jeff's external USB drive (D10), kept away
  from the PC with the last 4 backups retained (agreed 11 Dec 2026);
  optional rotated second drive.
- CSV output **neutralises formula interpretation** when a cell begins
  with `=`, `+`, `-`, `@` (spreadsheet-injection protection).
- `.gitignore` excludes `*.db`, `backups/`, `exports/`; no real data
  can be committed accidentally.

## 4. Backup & recovery procedure

- Consistent SQLite backup API (never blind-copy an open DB).
- Automatic backups: daily on first use; before every restore; before
  every schema migration.
- Restore: validate file → preview replaced content → explicit confirm →
  atomic commit. Invalid/cancelled restores change nothing.
- Recovery success = app opens + records/relationships pass checks.
- USB procedure: weekly copies to Jeff's drive, kept away from the
  PC, last 4 backups retained (agreed 11 Dec 2026, ADR-007).
- Keep previous installer + compatible data backup: downgrades need a
  matching-schema restore rather than an older .exe alone.

## 5. Device & working-environment security

- Public repo: it must never contain customer data, personal
  information or secrets (there are none by design); branch rules where
  the plan supports them; conventional
  commits; least-privilege Action permissions; pinned actions.
- Secrets: none in code; there are no service credentials by design;
  any future key uses env/config, never source.
- Screen lock, dedicated account, disk encryption status recorded with
  Jeff (D8).

## 6. Evidence hygiene: masking personal details

Prevention first: evidence is captured against **synthetic records**, so
real names, emails and phone numbers should never be on screen (§2).
For anything that could still slip in: a live demo on real data, Jeff's
own contact details, an OS notification, a file-explorer filename:

- **Crop first.** The safest mask is a detail that isn't in frame.
- **Mask with a solid opaque block** where cropping isn't possible.
  Never blur, pixelate, highlight or use partial transparency; all are
  reversible and do not count as redaction.
- Check the whole frame: names, email addresses, phone numbers, postal
  addresses, identifiable customer/company names and personal detail
  inside free text (issue descriptions, history notes, solution text).
- The same rule applies to Trello cards, commit messages, PRs and CI
  logs: type synthetic values, never real ones.
- If real personal data is ever committed, deleting the file is not
  enough; it stays in git history and this repo is public. Remove it
  from history, then retake the shot with synthetic data.

## 7. References

- [R1] Electron security guidance: https://www.electronjs.org/docs/latest/tutorial/security
- [R5] GitHub Actions secure use: https://docs.github.com/en/actions/reference/security/secure-use
- [R8] ICO data minimisation: ico.org.uk (data-protection principles)
- [R9] ICO right to erasure: ico.org.uk (individual rights)
- [R10] better-sqlite3 API/backup: github.com/WiseLibs/better-sqlite3
