# JJ SupportDesk

Offline, single-user Windows desktop application for JJ Confederation Ltd
that records customer issues, keeps a prioritised work queue and turns
confirmed fixes into a searchable knowledge base.

- **Developer:** Greg Schaerer (Level 4 Software Developer)
- **Stakeholder / product owner / user:** Jeff Evemy
- **Method:** Agile SDLC, Scrumban (3 two-working-week sprints + a 1-working-week completion sprint), Trello
- **Schedule:** Mon 14 Dec 2026 – Fri 5 Feb 2027; Mon–Fri only · Christmas break 21–27 Dec 2026 · no work Fri 1 Jan 2027 · 7 × 16 h = 112 h
- **Baseline plan:** `docs/project-plan.md`
- **Working plan (daily tasks → release):** `AGILE_SDLC_STRATEGY.md`

## Tech stack

Electron · React (JavaScript/JSX) · electron-vite · SQLite
(better-sqlite3) · Zod · Vitest · lucide-react · electron-builder
(NSIS) · GitHub Actions · Conventional Commits + commitlint +
commit-and-tag-version. ESLint and Prettier are in the approved
stack (ADR-002) but not yet installed.

## Commands

```bash
npm ci            # install (locked)
npm run dev       # run in development
npm run build     # production build
npm start         # preview the production build
npm test          # unit tests (Vitest; schema, migrations, boundary validation, theme)
npm run lint      # ESLint (script exists; ESLint itself not installed yet)
npm run build:win # build + NSIS installer into dist/
npm run release   # commit-and-tag-version: version bump + changelog + tag
```

> Script names above match `package.json`; entries marked "from Day N"
> are wired in `package.json` now but only work once that day's
> dependency is installed. Keep this table accurate, as it is part of
> the handover documentation.

## Documentation map

| Area | Where |
|------|-------|
| Requirements (personas, use cases, stories, F/NFR, wireframe) | `docs/requirements/` |
| Architecture, workflow, algorithms | `docs/architecture.md`, `docs/workflow.md`, `docs/algorithms-and-data-structures.md` |
| Database | `docs/database/` |
| Security & privacy | `docs/security-privacy.md` |
| Testing & UAT | `docs/testing-strategy.md`, `docs/uat/`, `docs/uat-signoff.md` |
| Decisions | `docs/adr/` |
| Process (agile, sprints, retros, CI/CD) | `AGILE_SDLC_STRATEGY.md`, `docs/sprints.md`, `docs/retrospectives/`, `CI_CD_AND_RELEASES_GUIDE.md` |
| Evidence & screenshots | `docs/portfolio-evidence/` |
| Handover | `docs/deployment-handover.md` |
