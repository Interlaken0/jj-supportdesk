# ADR 006: NSIS installer, controlled delivery, manual updates

## Status

Proposed (D14). Flip to Accepted after the Sprint-1 review records it.
Signing deferred: unsigned builds accepted (D11);
distribution is the approved installer copied to Jeff's USB drive.

## Context

The app must install **offline** on Jeff's x64 Windows PC and be
updatable without cloud sync or auto-update infrastructure.

## Options considered

- **electron-builder NSIS (full offline installer)**: chosen; it's the default Windows target [R2].
- **Web installer**: requires network at install time; rejected (NFR01).
- **Portable build**: no installer integration/uninstall path; weaker handover.
- **Automatic updates (electron-updater)**: excluded: needs an update server, signing pressure, scope.

## Decision

- `electron-builder --win nsis` producing `JJ-SupportDesk-Setup-x.y.z.exe`.
- Per-user install where feasible (no admin rights); stable appId; user
  data stored outside the install folder.
- Windows x64 only (D2); standard NSIS config, no custom script unless
  a proven requirement appears.
- Manual versioned updates: new installer built via `release.yml`,
  checksum recorded, Jeff accepts the tested build, USB delivery (D11).

## Reasons

Offline requirement; keeps release a
deliberate human decision (CD = delivery *prepared*, acceptance chosen).

## Consequences

- Positive: single-file handover; reproducible in CI and locally;
  uninstall support; documented update-preserves-data behaviour.
- Negative: unsigned → SmartScreen reputation warning (recorded
  honestly, not bypassed; never instruct users to disable protections);
  downgrade requires a matching-schema restore, documented in the
  recovery guide.
- Keep the previous installer + compatible data backup for rollback.

## Security & testing implications

SHA-256 checksum per installer; artefact retained; install/update/
uninstall tested on a clean profile (UAT01, UAT13).

## Links

- `docs/project-plan.md` §14 · `CI_CD_AND_RELEASES_GUIDE.md` · electron-builder NSIS docs [R2]
