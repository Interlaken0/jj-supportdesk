# Acceptance & Sign-off Record — JJ SupportDesk

**Status:** ☐ Blank — prepared in advance, completed at UAT (Week 7, w/c 1 Feb 2027).

This is the formal record of Jeff's acceptance of the **final tested
build** of JJ SupportDesk (decision D15: Jeff agreed to record his
acceptance of the final tested build at UAT). It is completed once —
against a specific, identified build — after UAT01–UAT15 have been
executed on the **installed** application per `docs/uat/uat-scripts.md`.

> Scope approval, ADR acceptance and sprint reviews are **not** product
> acceptance. Approval applies to the identified build only — not to a
> later untested rebuild. Leave every field blank until testing occurs;
> record actual results, not expected ones.

---

## 1. Build under test

| Field | Value |
|-------|-------|
| Application version | _e.g. 1.0.0_ |
| Git tag / commit SHA | _fill in_ |
| Installer file name | _e.g. `JJ-SupportDesk-Setup-1.0.0.exe`_ |
| Installer SHA-256 checksum | _fill in_ |
| Build source (CI run / release ref) | _link_ |
| Release notes reference | _link to GitHub Release / CHANGELOG entry_ |
| Signing status | Unsigned (D11 — SmartScreen behaviour recorded: _fill in_) |
| Test date(s) | _fill in_ |
| Test machine / Windows environment | Jeff's agreed x64 machine (D2): _fill in details_ |
| Application data state | _fresh install / upgrade from vX — which?_ |
| Test data | Synthetic records only (no real customer data, D9) |

## 2. Acceptance criteria (agreed rule)

Acceptance requires **all** of:

- [ ] No open critical or high-severity security defect
- [ ] No data-loss defect
- [ ] No fault preventing an essential task (capture → lifecycle →
      search → reports → backup/restore)
- [ ] UAT01–UAT15 executed and results recorded
- [ ] Any minor known defects have follow-up cards and are listed in §4

## 3. UAT results summary

Detail in `docs/uat/uat-scripts.md`; evidence in `docs/uat/evidence/`.

| ID | Test | Result (Pass/Fail) | Defect ID / retest date | Evidence file |
|----|------|--------------------|-------------------------|---------------|
| UAT01 | Install and start offline | | | |
| UAT02 | Create customer/product + issue | | | |
| UAT03 | Invalid data handling | | | |
| UAT04 | Queue filter + priority override | | | |
| UAT05 | Solution → closure lifecycle | | | |
| UAT06 | Search retrieves known fix (top 3) | | | |
| UAT07 | Reopen a failed fix | | | |
| UAT08 | Manual issue links | | | |
| UAT09 | Reports match hand calculation | | | |
| UAT10 | Export then restore | | | |
| UAT11 | Privacy-removal procedure | | | |
| UAT12 | Theme + keyboard + zoom | | | |
| UAT13 | Update preserves data | | | |
| UAT14 | Backup recovery incl. USB copy | | | |
| UAT15 | Report CSV download | | | |

## 4. Known limitations accepted / follow-up cards

| # | Limitation or minor defect | Follow-up card (Trello link) | Jeff's agreement noted? |
|---|----------------------------|------------------------------|-------------------------|
| | | | |

## 5. Decision

> Select one and delete the others.

- ☐ **Accepted** — the build meets the acceptance criteria.
- ☐ **Accepted with minor limitations** — as listed in §4, with follow-up
  cards agreed.
- ☐ **Rejected** — reasons and returned cards recorded: _fill in_.

## 6. Confirmation

| Role | Name | Confirmation / signature | Date |
|------|------|--------------------------|------|
| Stakeholder — acceptance | Jeff Evemy | _signature or written confirmation_ | |
| Developer — handover | Greg Schaerer | _signature or written confirmation_ | |

A photo/scan of the signed record may also be saved to
`docs/uat/evidence/uat-signoff.png`.

## 7. Post-acceptance actions (checklist)

- [ ] Approved installer + checksum archived (release artefact retained)
- [ ] Same approved installer copied to Jeff's USB drive (D11)
- [ ] Existing data backed up before install/update on Jeff's PC
- [ ] Install/update verified on Jeff's PC; version confirmed in-app
- [ ] Handover walkthrough completed and noted in
      `docs/deployment-handover.md`
- [ ] Maintenance ownership confirmed — Jeff (D13)
- [ ] Final retrospective + project reflection completed
      (`docs/retrospectives/sprint-4.md`)
- [ ] Follow-up cards from §4 created and scheduled
