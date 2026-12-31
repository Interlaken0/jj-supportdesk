# CI/CD and Releases Guide: JJ SupportDesk

**CI validates**, **CD prepares a
releasable Windows installer**, and a human (Jeff) decides acceptance.
The app never silently updates itself.

## Pipelines

| File | Trigger | Does |
|------|---------|------|
| `.github/workflows/ci.yml` | push to `main`/`week-*`, PRs to `main` | `npm ci --ignore-scripts` → commitlint → Vitest → electron-vite build. ESLint and coverage join once those configs exist |
| `.github/workflows/release.yml` | `workflow_dispatch` (manual, at sprint end / release candidate) | `commit-and-tag-version` → push changelog+tag → build NSIS installer → SHA-256 checksum → GitHub Release with notes |

### Workflow hardening (GitHub Actions secure-use guidance)

- `permissions:` least privilege (`contents: write` only on release).
- Pin actions to full commit SHAs or verified releases; review Dependabot
  bumps for actions.
- `fetch-depth: 0` + `fetch-tags: true` where commitlint/changelog need history.
- The repo is **public**: keep default forked-PR protections (no secrets
  passed to fork PR workflows, read-only token for them), never expose
  release secrets to PR builds, and require approval for outside
  contributors' first workflow runs.
- `cache: npm`, `concurrency` cancel-in-progress for superseded runs.
- Short retention on intermediate artefacts; retain final installers +
  checksums on the release. GitHub Releases on a public repo are
  publicly downloadable; Jeff confirmed that's wanted (Q8a, 11 Dec
  2026), so releases publish the installer + checksum; USB handover
  still happens per D11.
- Check account minutes/storage early; Windows runners burn minutes
  faster (R6 in the PID). Confirmed 14 Dec 2026: account is on the free
  plan: standard Actions minutes on public repos, artefact storage and
  branch rules are all fine.

## Local gates that mirror CI

Everything CI does must be runnable locally as npm scripts:

```jsonc
// package.json (live shape, 31 Dec 2026)
{
  "scripts": {
    "dev": "node scripts/dev.js dev",
    "start": "node scripts/dev.js preview",
    "build": "electron-vite build",
    "build:win": "electron-vite build && electron-builder --win --x64",
    "lint": "eslint .",
    "test": "vitest run",
    "release": "commit-and-tag-version"
  }
}
```

`dev`/`start` go through `scripts/dev.js`, which clears the
machine-wide `ELECTRON_RUN_AS_NODE` variable before spawning
electron-vite (see AGENTS.md). `format:check`/`test:coverage` join
when Prettier and a coverage config are actually added; the `lint`
script exists but ESLint is not installed yet.

Native modules: **none needed.** better-sqlite3 is N-API; its
prebuilds ship inside the npm tarball and load under both host-Node
(for Vitest) and Electron (dev and packaged app). No rebuild step,
no `@electron/rebuild`, no `electron-builder install-app-deps`
postinstall. CI therefore runs `npm ci --ignore-scripts`: that also
skips npm's implicit `node-gyp rebuild` triggered by `binding.gyp`,
which fails on runners without Visual Studio (found Day 9).

## Commit discipline → automated changelog

- **Conventional Commits** (`feat:`, `fix:`, `chore:`, `docs:`,
  `test:`, `refactor:`, `perf:` …) enforced by **commitlint** via a
  **Husky `commit-msg`** hook (`commitlint.config.js` extends
  `@commitlint/config-conventional`).
- Husky `pre-commit` runs lint-staged-style checks (ESLint + Prettier on
  staged files); keep it fast.
- `commit-and-tag-version` (config in `.versionrc`) reads the conventional
  history → bumps `package.json` version → rewrites `CHANGELOG.md` →
  creates the git tag → `release.yml` pushes it and publishes the
  GitHub Release. **Do not hand-edit CHANGELOG.md**. Add context under a
  `<!-- notes -->` marker or in the release notes instead.

### Message rules

- Format: `type(scope): short imperative summary`:
  e.g. `feat(queue): add priority override with reason`,
  `fix(restore): reject oversized import file`.
- Subject ≤ 72 characters, imperative mood, no trailing period. Body
  optional; wrap at 72 if used.
- One logical change per commit; small, specific messages beat
  "misc updates".
- **No tool or AI attribution anywhere in the message**: no
  "Generated with…", "Co-Authored-By: Devin / Windsurf / Copilot …"
  or similar trailers. commitlint enforces the conventional format;
  keeping attribution out is an author discipline: Greg writes and
  owns every commit message.

## Release procedure (per approved plan §14)

1. Identify candidate commit/version; automated gates green.
2. Dispatch `release.yml` → build + smoke-test on Windows runner.
   The workflow is idempotent: if the version tag already exists but
   has no GitHub Release (a failed run's leftover state), it reuses
   the tag instead of bumping again. `build:win` passes
   `--publish never` so electron-builder cannot self-publish; the
   release is owned by action-gh-release.
3. Signing: not required (D11). Record the SmartScreen behaviour honestly.
4. SHA-256 checksum generated; release notes drafted; artefact retained.
5. UAT runs **on that exact build**; Jeff signs the record (D12/D15).
6. Copy the **same approved installer** to Jeff's USB drive (D11), the
   same drive that holds backups (D10).
7. On Jeff's PC: back up existing data → install/update → verify →
   record handover.

Approval applies to the identified build, not a later untested rebuild.
If the repo plan can't enforce branch protection/required reviews,
document the manual checklist; don't pretend it's technically enforced.
A solo dev's self-review is not independent approval; ask Jeff for a few
targeted code/architecture reviews.

## Dependency maintenance

- Dependabot proposes npm + GitHub Actions updates weekly; Greg reviews,
  no unattended major-version merges.
- Prefer releases ≥ ~7 days old; avoid floating `latest`/`*` ranges.

## Trello automation

A few quota-safe rules only (e.g., standard checklist on card create,
due-date complete). Trello ↔ GitHub links are manual.

## AI tooling rule

AI assistants must not receive real customer information or confidential
source without authorisation; Greg reviews, understands and tests any
generated work.
