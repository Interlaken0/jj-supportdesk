# Functional & Non-Functional Requirements: JJ SupportDesk

> Final check completed 15 Dec 2026, consistent with `project-plan.md`
> §2 and PID exclusions; no changes required.

## Functional scope (F01–F13)

| ID | Feature | Scope boundary |
|----|---------|----------------|
| F01 | Customers and products | Add/edit basic records; archive unused records; prevent new issues selecting archived records while preserving historical references |
| F02 | Issue capture | Permanent ID, title, customer, optional contact, product, type, category, description, optional tags, created/updated timestamps |
| F03 | Work queue | Active issues; filter by customer, product, status; deterministic priority + age ordering |
| F04 | Lifecycle | New → Investigating → Solution Found → Resolved → Closed; validated transitions, history, reopening, exceptional closure reasons |
| F05 | Solutions | Short summary + fuller explanation on the issue; resolved/closed solutions via search filter |
| F06 | Search | Weighted keyword/tag matching with short match explanation; optional small Jeff-approved synonym list if needed for acceptance examples |
| F07 | Priority | Category + age calculation; visible reasons; manual override with reason |
| F08 | Manual relationships | Link related/duplicate issues by ID; reject self-links, missing IDs, duplicates |
| F09 | Reports | Open count, counts by customer/product for a period, average time-to-first-resolution; tables + summary figures + CSV of the displayed report |
| F10 | Data transfer & recovery | Full JSON export + validated restore; issue-table CSV export; backup before restore/migration + daily backup on first use; documented USB-drive copy procedure (D10) |
| F11 | Privacy operations | Export a contact's associated records; controlled removal/redaction procedure covering free text, history and backups |
| F12 | User experience | Light/dark/system appearance, accessible forms, clear feedback, useful empty states, persisted preferences |
| F13 | Windows release | Offline NSIS installer, working installed app, release notes, recovery guide, Jeff's acceptance record |

The searchable knowledge base **is** the set of resolved/closed issues
with solutions. There is no separate article editor.

## Non-functional requirements (NFR01–NFR08)

| ID | Requirement | Target & verification |
|----|-------------|------------------------|
| NFR01 | Offline operation | All core functions work without network; installed app runs without dev tools (UAT01) |
| NFR02 | Performance | Proposed: filtered search/queue < 1 s on the agreed 5,000-record fixture; cold start < 5 s on Jeff's machine; confirm after Sprint-1 measurement |
| NFR03 | Accessibility/usability | Relevant WCAG 2.2 AA aimed for; keyboard workflow, 200% zoom, both themes; record actual checks |
| NFR04 | Security | Context isolation, sandbox, narrow IPC, input validation; threat→test mapping in `docs/security-privacy.md` |
| NFR05 | Data integrity | Transactions, constraints, validated restores; no silent data loss; interrupted ops leave a usable DB |
| NFR06 | Privacy | Minimal contact data; documented export/redaction; no telemetry or cloud transfer of customer content |
| NFR07 | Maintainability | Small modules, automated tests, ADRs, reproducible `npm ci` builds |
| NFR08 | Installability | Per-user offline NSIS where feasible; updates preserve data; uninstall/data-retention documented |
