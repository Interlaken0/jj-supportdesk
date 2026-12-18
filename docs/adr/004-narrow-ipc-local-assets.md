# ADR 004: Narrow IPC boundary and local-only assets

## Status

Proposed (D14). Flip to Accepted after the Sprint-1 review records it.

## Context

Electron renders UI in a Chromium process that must not be trusted with
OS-level power. The plan's threat model requires the renderer to be
unable to reach arbitrary channels, SQL, file paths or the network.

## Options considered

- **Narrow preload API + validated IPC**: chosen.
- **Permissive `ipcRenderer` passthrough**: convenient but exposes everything.
- **nodeIntegration on / contextIsolation off**: simplest to write, worst for security. Rejected outright.

## Decision

- `contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`.
- Preload exposes a **small explicit API** (invoke methods per
  operation); the renderer cannot send arbitrary channel names.
- Every IPC handler validates arguments (Zod) and sender; main process
  owns SQL, files and dialogs.
- Restrictive CSP; plain-text rendering only (no `dangerouslySetInnerHTML`);
  no navigation to external content; deny unneeded windows/permissions.
- Release loads packaged local assets, with no production HTTP server.

## Reasons

Follows Electron's official security guidance [R1]. An offline app still
faces hostile *content* (issue text that tries to execute, crafted
import files); the boundary is where validation lives.

## Consequences

- Positive: renderer compromise can't reach data/OS directly; clear,
  testable boundary (handlers unit-testable without the UI).
- Negative: every operation needs an explicit bridge method, a little
  boilerplate; kept small by grouping related ops.

## Security & testing implications

Security tests send malformed IPC args and hostile text (script-like
input) expecting rejection; threat→test mapping in
`docs/security-privacy.md`.

## Links

- `docs/project-plan.md` §7, §12 · `docs/security-privacy.md`
