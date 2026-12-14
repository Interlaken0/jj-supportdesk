# Testing Strategy — JJ SupportDesk

## Levels

| Level | Focus | Tooling / evidence |
|-------|-------|--------------------|
| Unit | Priority boundaries, search tokens/weights, lifecycle guards, report arithmetic, CSV neutralisation | Vitest on pure logic modules; frozen clock; automated results + a representative failure→fix |
| Component | Forms, filters, themes, errors, accessible labels, empty states | React Testing Library + jsdom |
| Integration | Real temporary SQLite: constraints, transactions, import/export, migrations, backup/restore | Isolated fixtures; result logs |
| System | Capture → investigate → solve → close → retrieve → reopen | Scripted E2E checklist |
| Desktop smoke | Packaged app launches, save/restart/load, main views | Small Playwright suite **if** the Sprint-1 spike succeeds; manual installed-app evidence regardless |
| Security | Invalid IPC, malicious text, unsafe queries/imports, leakage | Threat→test mapping (`security-privacy.md` §1) |
| Performance | Search/queue over the agreed 5,000-record generated fixture | Timings + dataset details; recorded machine |
| Accessibility/usability | Keyboard, focus, contrast, 200% zoom, both themes, P04 reviewer session | Checklist + actual observations |
| Deployment/recovery | Clean install, update preserving data, backup restore, uninstall behaviour | Versioned install/recovery record |
| Regression | Affected tests after each fix; full gates before release | CI links + summary |

## Targets (proposed — revisit after Sprint-1 measurement, D6)

- Filtered search/queue < **1 s** on the agreed 5,000-item fixture.
- Cold start < **5 s** on Jeff's agreed machine.
- ≥ **80% branch coverage** on core business-logic modules, with
  justified exclusions — acceptance-critical rules get explicit tests
  regardless of the percentage. No fixed test-count target, no
  meaningless tests.

## Practices

- **TDD where it pays:** write search/priority/lifecycle tests *before*
  the code (initiation §11 suggests it) — the algorithms are the heart.
- Fixtures are **synthetic only** (built from Jeff's fictional
  `sample-data.json` shapes, not real customers).
- Tests run in CI on every PR; `npm test` must rebuild better-sqlite3
  for host Node (separate from the Electron build — see CI guide).
- Every defect gets: reproduction → root cause → fix → regression test →
  retro mention where instructive.
- Determinism: inject the clock; seed RNG; stable ordering assertions.

## UAT (detail in `uat/uat-scripts.md`)

Synthetic records; Greg prepares build + evidence sheet; **Jeff performs
the tasks** and signs the record (D12/D15). Acceptance rule: no open
critical/high security defect, no data-loss defect, no blocked core
workflow; minor defects need Jeff's recorded acceptance + follow-up
card. Approval applies to the identified build only.
