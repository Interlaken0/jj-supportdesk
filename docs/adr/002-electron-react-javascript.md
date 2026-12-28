# ADR 002: Electron + React + JavaScript/JSX stack

## Status

Proposed (accepted in principle, D14). Flip to Accepted after the
Sprint-1 review records it. Record **exact verified versions** here
once the Sprint-1 compatibility check completes.

## Context

Need: offline Windows desktop app, local relational data, installable by
one setup file, maintainable by Jeff, built by a solo dev in 7 working weeks.

## Options considered

- **Electron + React (JS/JSX) + electron-vite + better-sqlite3 + Vitest**: chosen.
- **TypeScript variant**: adds a compile step and type-safety benefits, but also config surface, native-module typing friction, and a second language for Jeff to maintain.
- **Plain local web app (Node + HTML/JS)**: lighter, but weaker desktop packaging/install story.
- **Tauri**: smaller bundles, but Rust toolchain learning cost in a fixed window.
- **Python/.NET desktop**: away from my JS strength and Jeff's maintenance comfort.

## Decision

Electron (stable), React with JavaScript/JSX, electron-vite build,
better-sqlite3 storage, Zod validation, Vitest + React Testing Library +
jsdom tests, ESLint + Prettier + markdownlint, electron-builder NSIS,
GitHub Actions, Node LTS pinned for tooling.

## Reasons

Familiar stack → speed. Bundled runtime → predictable offline install.
better-sqlite3 gives synchronous transactional access ideal for a
single-user app. Deliberately **JavaScript not TypeScript**: smaller
tooling surface, JSDoc for documentation, and an honest recorded
trade-off.

## Consequences

- Positive: fast iteration, one language, proven packaging path.
- Negative: Chromium bundle size/memory; no static type checking,
  mitigated by Zod boundary validation + tests; native module rebuild
  needed for Electron vs host Node (rebuild steps kept separate; the
  Sprint-1 installer spike de-risks this early, R2).
- Exact versions (installed 28 Dec 2026, mirror lockfile): electron
  45.8.2 · electron-vite 6.0.0 · vite 8.4.5 · @vitejs/plugin-react
  6.3.1 · @electron-toolkit/utils 4.0.0 · react/react-dom 19.3.1 ·
  @commitlint/cli + config-conventional 21.3.0 · husky 9.1.7 ·
  commit-and-tag-version 13.6.2 · tooling on Node LTS v24.22.1.
  Versions published <7 days before install were pinned down to the
  newest release that passed the minimum-age rule (vite 8.4.6 → 8.4.5,
  @vitejs/plugin-react 6.4.0 → 6.3.1, commit-and-tag-version 13.6.3 →
  13.6.2).

## Security & testing implications

Electron hardening required → ADR-004; Zod at IPC/import boundaries;
Vitest runs business logic without Electron.

## Links

- `docs/project-plan.md` §3
- Electron security guidance [R1], electron-vite [R3], Vitest [R4]
