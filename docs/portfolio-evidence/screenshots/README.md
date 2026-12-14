# Screenshots library — naming convention

One flat folder, kebab-case names, prefix = category:

| Prefix | Content | Examples |
|--------|---------|----------|
| `process-` | CI runs, PRs, releases, commits, Trello board | `process-actions-green.png`, `process-pr12.png`, `process-release-notes.png`, `process-trello-board.png`, `process-commits.png` |
| `code-` | Annotated code snippets | `code-priority-rule.png`, `code-search-scorer.png`, `code-ipc-handler.png` |
| `db-` | Schema/ERD/live rows | `db-erd.png`, `db-live-rows.png` |
| `tests-` | Test runs, coverage | `tests-52-passing.png`, `tests-coverage.png` |
| `wireframe-` | Wireframes/mockups | `wireframe-diagram.png` |
| `sequence-` | Sequence/flow diagrams | `sequence-lifecycle.png` |
| `diagnostics-` | Logs, error output | `diagnostics-log.png` |
| `ui-` | App screens (non-UAT) | `ui-queue-light.png`, `ui-issue-detail-dark.png` |

Rules: synthetic data only · capture real results · crop to what's
relevant · any unavoidable personal detail gets a solid opaque block,
never blur (see `../../security-privacy.md` §6) · UAT evidence uses
`docs/uat/evidence/uatNN-*.png` instead · reference files from evidence
docs with relative paths.
