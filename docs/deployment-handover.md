# Deployment & Handover — JJ SupportDesk

## Packaging

- `electron-builder --win nsis` → `release/JJ-SupportDesk-Setup-x.y.z.exe`
  (setup file ≠ installed app executable).
- Windows x64 only (D2); per-user install where feasible; stable appId;
  user data under `%APPDATA%` (outside the install folder).
- Unsigned at present (D11) → expect a SmartScreen "unrecognised app"
  prompt; record actual behaviour; **never** advise disabling security.

## Release procedure

1. Candidate commit/version identified; `ci.yml` gates green.
2. Dispatch `release.yml`: `commit-and-tag-version` → tag → NSIS build →
   SHA-256 → GitHub Release (notes + artefact retained).
3. UAT on **that exact build** → Jeff's signed record (D15) in
   `docs/uat-signoff.md`.
4. Copy the same approved installer to Jeff's USB drive (D11).
5. On Jeff's PC: back up data → install/update → verify → record below.

## Update path

Manual versioned updates only (no auto-update, ADR-006). An upgrade
must preserve data (UAT13). Rollback = previous installer + a
matching-schema backup restore — documented in the recovery guide.

## Handover walkthrough (agenda + evidence)

30–45 min with Jeff covering: daily use · queue/priority behaviour ·
search tips · backup + restore drill (incl. USB copy) · updates · where
docs live. File brief notes + date here — they're the training evidence.

- Date / attendees:
- Topics covered / questions raised:
- Jeff's comfort level / follow-ups:

## Maintenance ownership

Jeff owns maintenance after handover (D13). Agreed arrangement for
dependencies/defects: _record here._ Keep `README.md` commands,
`docs/database/schema.md` and ADRs current — they *are* the maintenance
manual.

## Recovery guide summary (full detail: `security-privacy.md` §4)

Daily auto-backup + pre-restore/pre-migration backup via the SQLite
backup API; periodic copies to Jeff's USB drive (D10 — drive/location/
retention recorded in ADR-007); restore = validate → preview → confirm
→ atomic commit; older backups re-apply recorded privacy removals;
downgrade needs matching-schema restore.
