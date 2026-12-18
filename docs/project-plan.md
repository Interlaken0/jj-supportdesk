# JJ SupportDesk: Full Project Scope and Delivery Plan

**For Jeff: what this project is, in plain terms**

JJ SupportDesk is an offline Windows desktop app I'm building for JJ Confederation Ltd to help you manage customer support alongside your engineering work. When a customer reports a problem by email or phone, you record it as an issue (symptoms, customer, product, priority) and the app keeps your active work in one prioritised queue so you can see what needs attention next. As you investigate, the issue moves through a controlled lifecycle (New → Investigating → Solution Found → Resolved → Closed), and when you find a fix you save the solution against the issue. The real benefit comes later: when a similar problem comes in, you search past issues and retrieve the solution instead of starting from scratch. That is how it becomes a reusable knowledge base. It also gives you small reports on support patterns you can download as CSV, full backup and restore, and controlled handling of personal data. Everything runs locally in SQLite with no cloud or internet dependency, installs from a single Windows setup file, and is built so you can maintain it yourself after handover. The seven-working-week build also generates my apprenticeship evidence across planning, design, development, testing, deployment and reflection.

**Project:** Customer Issue and Solution Tracker  
**Company:** JJ Confederation Ltd  
**Developer:** Greg Schaerer, Level 4 Software Developer Apprentice  
**Employer, product owner, mentor and primary user:** Jeff Evemy (JJ Confederation Ltd)  
**Duration:** Seven active working weeks; three two-working-week sprints plus a one-working-week completion sprint; 112 hours at 16 hours per active week  
**Schedule:** Monday 14 December 2026 to Friday 5 February 2027. Monday–Friday development only; Christmas break Monday 21 to Sunday 27 December 2026; no development Friday 1 January 2027  
**Method:** Agile software development lifecycle (SDLC), delivered using Scrumban and Trello  
**Document version:** 1.5, 10 December 2026 (revised working schedule)  
**Decision status:** Greg reports that Jeff has approved the scope reduction, and that the tutor/EPA assessor has given the project the go-ahead (recorded 10 December 2026). The detailed rules, estimates, personas, stories and acceptance targets below form the delivery baseline. Working and sprint dates are fixed by the revised schedule of 10 December 2026 (section 10). Section 17 records Jeff's decisions, confirmed on 14 October 2026.
**Delivery window:** agreed with Jeff; the plan below is the working baseline for delivery.

> Evidence integrity: the personas and scenarios are realistic planning examples, written in a stakeholder-ready style. They are not records of interviews, quotations, completed meetings or customer research. Approval of the reduction does not imply that every detail below has already been approved. Record actual decisions and sign-offs as they happen.

## 1. Purpose and business value

Build an offline Windows desktop application that helps Jeff record customer issues, decide what needs attention and retrieve solutions to previous problems.

JJ Confederation Ltd develops bespoke software and industrial communication systems. Technical investigations can involve detailed product knowledge. JJ SupportDesk preserves the useful account of a problem and its solution without itself connecting to hardware or integrating the company's DLLs.

Greg remains the sole implementation developer. Jeff continues his own development work and provides short, focused reviews as stakeholder and mentor. This project does not assume that Jeff is available as a second full-time developer.

| Need | First-release response | How value will be assessed |
|---|---|---|
| Support competes with development time | One prioritised active-work list | Jeff completes a prioritisation task and explains whether the ordering is useful |
| Previous fixes may be difficult to retrieve | Search across symptoms, tags and solutions | Time a small set of representative retrieval tasks before and after introduction where a meaningful baseline exists |
| Engineering knowledge needs to be retained | Timestamped issue history and saved solutions | Jeff can follow a closed issue from report to outcome |
| Support effort needs to be understood | Counts by customer/product and time to first resolution | Compare reports with hand calculations and discuss their usefulness |
| Greg must hand over maintainable software | Modular JavaScript, tests, readable documentation and reproducible builds | Jeff follows the installation and maintenance guidance |

Do not claim a percentage time saving without measurements. If a before/after comparison is unavailable, report observed task times and Jeff's actual feedback.

### Objectives

- Deliver a working, offline Windows application covering the agreed F01-F13 scope within the seven-working-week, 112-hour allocation.
- Give Jeff a single prioritised work queue with visible, explainable priority reasons.
- Record issues, lifecycle history and confirmed solutions so previous fixes can be retrieved through search.
- Provide validated backup, restore and controlled privacy operations so information can be recovered and handled responsibly.
- Produce a tested NSIS-installed release, user and maintenance documentation and Jeff's recorded acceptance.
- Maintain honest evidence across the SDLC mapped to all 38 KSBs, including gaps.

### Assumptions

- Greg is the sole implementation developer; Jeff provides short scheduled reviews and business decisions, not a second developer.
- Capacity is 16 hours per active working week for seven active working weeks, including the agreed meetings; development is Monday–Friday only, with no work during the 21–27 December 2026 Christmas break or on Friday 1 January 2027.
- The application is single-user, offline and Windows desktop only; no accounts, cloud synchronisation or hardware/DLL integration.
- Jeff's PC is a supported Windows x64 environment, confirmed by Jeff as the agreed test machine (D2).
- Development and testing use synthetic records. Real customer information is introduced only after Jeff confirms purpose, lawful basis and retention.
- Jeff's original data model and supplied sample JSON are the starting point for the schema, with reductions documented.
- GitHub and Trello accounts are assumed available within their plan limits; confirm Actions minutes, storage and branch-rule features.
- Personas and scenarios in this document are planning devices, not interview records or research findings.
- A real non-technical reviewer (Jackie, confirmed by Jeff 11 Dec 2026, usability session w/c 25 Jan 2027) is planned for usability and collaboration evidence; if that falls through, usability evidence is limited to Jeff's use and documented observations.
- Tooling is open source or already licensed; the only anticipated external cost is optional installer signing, confirmed at kick-off.

## 2. Minimum release scope

### 2.1 Core features

| ID | Feature | Scope boundary |
|---|---|---|
| F01 | Customers and products | Add/edit basic records; archive unused records; prevent new issues selecting archived records while preserving historical references |
| F02 | Issue capture | Permanent ID, title, customer, optional contact, product, type, category, description, optional tags, creation/update timestamps |
| F03 | Work queue | Active issues; filter by customer, product and status; deterministic priority and age ordering |
| F04 | Lifecycle | New, Investigating, Solution Found, Resolved, Closed; validated transitions, history, reopening and exceptional closure reasons |
| F05 | Solutions | Store a short summary and fuller explanation on the issue; show resolved/closed solutions through a search filter |
| F06 | Search | Weighted keyword/tag matches with a short match explanation; optional small agreed synonym list if needed for acceptance examples |
| F07 | Priority | Simple category and age calculation; visible reasons; manual priority override with reason |
| F08 | Manual relationships | Link related/duplicate issues by ID; reject self-links, missing IDs and duplicate links |
| F09 | Small reports | Open count, counts by customer/product for a selected period, average time to first resolution; tables and summary figures with a CSV download of the displayed report |
| F10 | Data transfer and recovery | Full JSON export and validated restore; issue-table CSV export; local backup before restore/migration and a daily backup on first use; a documented procedure copies backups to the external USB drive Jeff is providing (D10) |
| F11 | Privacy operations | Export a selected contact's associated records for review; controlled removal/redaction procedure covering free text, history and backups |
| F12 | User experience | Light/dark/system appearance, accessible forms, clear feedback, useful empty states and persistent local preferences |
| F13 | Windows release | Offline NSIS installer, working installed application, release notes, recovery guide and Jeff's acceptance record |

The searchable knowledge base consists of existing resolved/closed issues with solutions. There is no separate article editor.

### 2.2 Outside the seven-working-week commitment

Automatic similarity detection, semantic/AI search, marketing views, article publishing, full version/release management, time tracking, attachments, email integration, multi-user accounts, cloud synchronisation, customer portals and hardware integration are excluded.

Automatic related-issue suggestions are a future backlog item. Manual issue links provide the useful relationship feature without the extra algorithm and tuning work.

Simple recorded confirmation is included; customer accounts and electronic approval workflows are excluded. No Phase 2 stretch work starts within these seven working weeks unless Jeff approves an equivalent reduction elsewhere.

### 2.3 Definition of ready and done

**Ready:** a card has a clear outcome, acceptance criteria, dependencies, estimate and agreed priority.

**Done:** acceptance criteria pass; relevant tests pass; code has been reviewed using the agreed solo-developer checklist; documentation and evidence links are current; no unresolved blocking/security/data-loss defect remains; the change is demonstrated when stakeholder review is needed.

A green pipeline alone does not mean a story has been accepted by Jeff.

### 2.4 Non-functional requirements

Consolidated here for review; details and verification methods remain in the sections referenced.

|| ID | Requirement | Target and verification |
||---|---|---|
|| NFR01 | Offline operation | All core functions work without network access; the installed app runs without developer tools (UAT01) |
|| NFR02 | Performance | Proposed: filtered search/queue within one second on the agreed 5,000-record fixture; cold start within five seconds on Jeff's agreed machine; confirm after Sprint 1 measurement (section 13) |
|| NFR03 | Accessibility and usability | Relevant WCAG 2.2 AA criteria aimed for; keyboard workflow, 200% zoom and both themes usable; actual checks recorded (section 8) |
|| NFR04 | Security | Electron hardening: context isolation, sandbox, narrow IPC and input validation; threat-to-test mapping (section 12) |
|| NFR05 | Data integrity | Transactions, constraints and validated restores; no silent data loss; interrupted operations leave a usable database (section 12) |
|| NFR06 | Privacy | Minimal contact data, documented export/redaction procedure, no telemetry or cloud transfer of customer content (section 12) |
|| NFR07 | Maintainability | Small modules, automated tests, ADRs and reproducible `npm ci` builds so Jeff can maintain the application (sections 11, 15) |
|| NFR08 | Installability | Per-user offline NSIS installation where feasible; updates preserve data; uninstall and data-retention behaviour documented (section 14) |

## 3. Recommended technology

This is the recommended fit for Greg's experience, a local data application and the time available. It is not a claim that one stack is universally best.

| Layer | Choice | Reason |
|---|---|---|
| Desktop | Electron, supported stable release | Familiar JavaScript desktop development and bundled runtime |
| Interface | React with JavaScript/JSX | Reusable forms and views without adding TypeScript |
| Build | electron-vite and Vite | Coordinated development/build configuration for main, preload and renderer |
| Styling | CSS Modules and CSS custom properties | Small design system, theme tokens and limited dependencies |
| Icons | Small selected set of Lucide React icons | Consistent icons with accompanying text labels where needed |
| Storage | SQLite through better-sqlite3 | Relationships, transactions and straightforward queries |
| Validation | Zod schemas used from JavaScript | Reusable boundary validation for app operations and imported records |
| Unit/integration/component tests | Vitest, React Testing Library and jsdom | A Vite-aligned test setup and user-centred component tests |
| Desktop smoke checks | A small Playwright suite if the Sprint 1 spike succeeds | Electron support is experimental; keep a repeatable manual installed-app fallback |
| Quality | ESLint, Prettier and Markdown linting | Automated consistency checks |
| Packaging | electron-builder with full offline NSIS target | Windows setup executable and uninstall support |
| CI/CD | GitHub Actions | Automated checks, Windows packaging and controlled release delivery |
| Planning | Trello | One visible backlog with work-in-progress limits |
| Development runtime | Supported Node.js LTS, initially the compatible Node 24 line | Stable tooling baseline; Electron's bundled Node runtime is separate |

Application code is JavaScript/JSX. SQL, CSS, JSON and YAML serve their usual supporting roles. Dependencies may contain other implementation languages; this is not hardware/DLL integration work.

**Version policy:** verify the current stable, mutually compatible releases during Sprint 1, record exact versions in ADR-002 and the lockfile, and pin the development runtime. Use `npm ci` in CI. Do not select preview/nightly packages simply because they are newer.

Test better-sqlite3 rebuilding and packaging for the selected Electron version immediately. Host-Node integration tests and Electron packaging may require different native builds; keep those jobs/build steps separate and verify the packaged runtime.

## 4. Personas and realistic scenarios

These are design personas, not evidence of completed interviews.

| Persona | Role and needs | Design consequence |
|---|---|---|
| P01: Jeff, technical owner and support lead | An experienced solo developer switching between engineering and customer support. Needs quick capture, confidence in saved information and fast retrieval. | Few compulsory fields, visible priorities, concise history, offline operation |
| P02: Greg, developer and maintainer | Sole developer responsible for implementation, testing and handover alongside apprenticeship evidence. Needs understandable code and repeatable releases. | Small modules, automated tests and decision records |
| P03: Alex, fictional engineering customer | Reports a software problem by email or phone and expects a useful response without repeated explanation. Does not use the app directly. | Record symptoms and the confirmed solution; minimise copied personal information |
| P04: Jackie (confirmed 11 Dec 2026), non-technical reviewer | Checks whether a basic task can be understood without developer terminology. Usability session w/c 25 Jan 2027. | Plain-English labels, keyboard navigation, clear errors; provides usability and collaboration evidence once the reviewer participates |

### Use cases

| ID | Actor and trigger | Main flow | Alternative/error outcome |
|---|---|---|---|
| UC01 | Jeff receives a report from Alex | Select customer/product, enter symptoms, save issue, see it in New | Missing required data is explained; save failure does not report success or clear the form |
| UC02 | Jeff starts a support session | Open queue, filter, inspect priority reasons, choose an issue | Override priority with a reason; archived items remain outside the active queue |
| UC03 | Jeff recognises a repeated symptom | Search terms, inspect a prior solution, manually link records | No matches produces a helpful empty state; never invent a suggested answer |
| UC04 | Jeff finds a workaround | Record solution, move through validation and confirmation to closure | Failed solution returns to Investigating; exceptional closure requires a reason |
| UC05 | Jeff prepares for an update or recovery | Create/export backup, validate restore file, preview replacement and confirm | Invalid file rejected; failed restore leaves the original database usable |
| UC06 | Jeff handles a personal-information request | Review associated records, export where appropriate, redact/remove approved data | Retention exceptions and ambiguous matches are referred to Jeff; review backups before declaring completion |
| UC07 | Greg delivers a release | Build, verify installer, conduct UAT, record acceptance and hand over | Failed checks block release; failed acceptance returns relevant cards to development |

## 5. User stories and acceptance criteria

All stories below are proposed requirements, not fabricated interview quotations.

| ID | User story | Acceptance criteria | Size | Sprint |
|---|---|---|---|---|
| US01 | As Jeff, I want to maintain customers and products so issues have reliable references. | Add/edit succeeds; required values validate; archive preserves old links and removes options for new records. | M | 2 |
| US02 | As Jeff, I want to capture an issue quickly so support administration remains small. | With existing customer/product, a representative issue is recorded within 60 seconds after familiarisation; ID is unique; restart preserves it. | M | 2 |
| US03 | As Jeff, I want controlled status changes so the current position is clear. | Legal moves succeed; invalid moves fail in main-process validation; history and status save together. | M | 2 |
| US04 | As Jeff, I want a prioritised queue so I can choose the next task. | Filters combine correctly; computed/overridden priorities are explained; deterministic ties use age then ID. | L | 2 |
| US05 | As Jeff, I want to save solutions so previous work can be reused. | Solution summary required for Solution Found; resolved/closed solutions remain searchable. | S | 2 |
| US06 | As Jeff, I want relevant search results so I can retrieve a known fix. | Each agreed query places at least one relevant record in the top three; empty/punctuation queries handled; result reasons visible. | L | 3 |
| US07 | As Jeff, I want to link related records so I can follow recurring issues manually. | Add/remove link works; self-links and invalid targets rejected; original records remain separate. | S | 2 |
| US08 | As Jeff, I want small reports so I can understand support patterns. | Counts and average match hand calculations; zero resolved issues displays 'Not available'; date boundaries are defined; the displayed report downloads as CSV matching the on-screen figures. | M | 3 |
| US09 | As Jeff, I want backup and restore so I can recover my information. | Full export/restore preserves logical records and IDs; invalid import changes nothing; cancellation is safe. | L | 3 |
| US10 | As Jeff, I want a comfortable, accessible interface so I can work in different conditions. | Light/dark/system selection persists; keyboard workflow, focus, errors and zoom are usable in each theme. | L | 1-3 |
| US11 | As Jeff, I want controlled personal-data handling so unnecessary details can be removed. | Contact-linked export works; redaction checklist covers related free text/history; action verified on synthetic data. | M | 3-4 |
| US12 | As Greg, I want repeatable checks and packaging so releases are reliable. | Pull requests run checks; Windows build produces installable artefact; failed required checks block the release procedure. | L | 1-4 |
| US13 | As Jeff, I want a tested installed release and short guide so I can use and maintain the application. | Runs offline without developer tools; upgrade preserves data; UAT records build version and actual results. | M | 4 |

Sizes are coarse T-shirt estimates (XS/S/M/L/XL) for backlog triage; sprint commitments use hours (section 9).

## 6. Business rules and data design

### Lifecycle rules

- New -> Investigating, or directly to Solution Found when the answer is already known.
- Investigating -> Solution Found only with a solution summary.
- Solution Found -> Resolved after recorded confirmation that the answer/fix works; -> Investigating if it fails.
- Resolved -> Closed after Jeff's internal confirmation and either recorded customer confirmation or a documented reason it is not applicable.
- New/Investigating -> Closed only for an exceptional reason such as duplicate, off-topic, withdrawn or no action required.
- Resolved/Closed -> Investigating to reopen; remove the archived flag.
- Each change includes timestamp, actor and reason where required. Normal operation appends history rather than rewriting it. Controlled privacy redaction is a separately recorded exception.
- Closure hides the issue from the active queue; it does not erase it.

### Small, explainable algorithms

Each rule is stated twice: the working description for technical review, then pseudocode in plain steps so non-technical readers (such as the P04 reviewer) can follow the same logic without reading code.

**Proposed priority rule:** category base plus capped age contribution. Initial bases: critical 40, irritating 20, improvement 10, nice-if 5, other 5, off-topic 0. Add one point per three complete open days, capped at 10, except off-topic. Map score to P1/P2/P3/P4 through agreed thresholds. An explicit override takes precedence and requires a reason. Jeff confirms the constants before implementation; freeze the clock in tests.

```text
GIVEN an open issue
    START with the base points for its category
        (critical 40, irritating 20, improvement 10, nice-if 5, other 5, off-topic 0)
    ADD 1 point for every 3 complete days it has stayed open, up to 10 extra points
        (off-topic issues never gain age points)
    CONVERT the total into P1/P2/P3/P4 using the agreed thresholds
IF Jeff has chosen a priority himself
    USE his choice instead and keep his reason on record
```

**Search:** normalise case and punctuation; match query tokens against title, tags, description and solution; initial weights 3, 4, 1 and 2 respectively. Product/category filters restrict candidates. Use a stable tie-break and a small Jeff-approved synonym list only if justified. This is keyword relevance, not general language understanding.

```text
GIVEN Jeff's search words
    CLEAN them (ignore capitals and punctuation) and split them into single terms
    FOR EACH issue
        score = 0
        ADD 4 for each term found in its tags
        ADD 3 for each term found in its title
        ADD 2 for each term found in its solution
        ADD 1 for each term found in its description
    KEEP only issues that match any chosen product or category filters
    SHOW the highest scores first; always break equal scores the same way
```

**Reports:** count issues created within the chosen period, grouped by customer/product. Average resolution time uses creation to first Resolved for issues first resolved during that period; exclude never-resolved issues. Reopening does not change that historical first-resolution measure. Display the definition. The displayed report downloads as CSV containing exactly the on-screen figures, using the same export pathway as the issue-table CSV and the formula-neutralisation rule in section 12.

```text
GIVEN a chosen period
    COUNT the issues created in that period, grouped by customer and product
    FOR EACH issue first resolved in that period
        measure the time from creation to its first Resolved status
    AVERAGE those times; leave out issues that were never resolved
    SHOW the figures with their definitions; the CSV download matches the screen
```

Store UTC timestamps and display local dates. Translate date-filter boundaries consistently. Derive priority and statistics instead of trusting illustrative values in sample JSON.

### Core entities

Customers, Contacts, Products, Items, StatusHistory, ItemLinks, Settings and SchemaMigrations. Store the one-per-item solution within Items. Tags may be a validated JSON array initially; document that compromise.

Use foreign keys, constraints, stable IDs and transactions. Avoid repeating names in structured history where IDs suffice. Store app data under the Windows user's application-data location, separate from installed binaries.

Adopt the ideas in Jeff's original data model, documenting reductions and the JSON-to-SQLite mapping. Do not silently drop unsupported fields during import. Restrict general restore to the application's versioned export schema; a separate documented development importer adapts the supplied fictional sample. Compare logical content, not byte-for-byte JSON formatting.

### Relational and non-relational storage

A relational database stores structured records in tables with a defined schema, enforces relationships through foreign keys and guarantees multi-step changes through ACID transactions. That fits this project: issues, customers, products, contacts, history and links are connected records whose consistency matters; for example, a status change and its history entry must save together or not at all.

Non-relational databases organise data differently to suit other access patterns. Document stores (such as MongoDB) keep flexible JSON-like documents, suiting variable record shapes but enforcing relationships more weakly. Key-value stores (such as Redis) give fast lookups by a single key but little structure. Column-family stores (such as Cassandra) optimise large write volumes. Graph databases (such as Neo4j) treat relationships as first-class edges for highly connected data. These trade schema enforcement for flexibility or scale, advantages this single-user offline application does not need.

A plain JSON file is a file format, not a non-relational database: it has no indexed queries, no transactions and no integrity constraints. This project's JSON and CSV outputs are interchange formats for export and backup, not the database itself. SQLite was chosen because the data is genuinely relational and a single embedded file suits an offline desktop application; ADR-003 records the alternatives considered.

## 7. Architecture and workflow

### Architecture

![Process boundary](diagrams/architecture-boundary.svg)

<details>
<summary>Mermaid source</summary>

```mermaid
flowchart TD
    UI[React renderer] -->|Narrow operations| PRE[Preload bridge]
    PRE -->|Validated IPC| MAIN[Main-process handlers]
    MAIN --> LOGIC[Search, priority and lifecycle]
    MAIN --> STORE[Storage and recovery]
    STORE --> DB[(Local SQLite)]
    STORE --> FILE[User-selected export or backup]
```

</details>

Inter-process communication (IPC) is the controlled boundary between the interface and privileged operations. The renderer receives only the methods it needs; it cannot send arbitrary channels, SQL or file paths. The release loads packaged local assets, with no production HTTP server.

### Data flow

![Data flow](diagrams/workflow-dataflow.svg)

<details>
<summary>Mermaid source</summary>

```mermaid
flowchart TD
    A[Customer report via Jeff] -->|Symptoms and outcome| P1[Capture and validate]
    J[Jeff] -->|Issue, customer and product details| P1
    P1 -->|Validated records| D1[(SQLite store)]
    D1 --> P2[Queue, search and reports]
    J -->|Filters, queries and decisions| P2
    P2 -->|Priorities, results and figures| J
    J -->|Backup and privacy requests| P3[Backup, restore and privacy]
    P3 -->|Export, restore and redaction| D1
    D1 -->|Store contents| P3
    P3 -->|JSON, CSV and backup files| D2[(Files and backups)]
    D2 -->|Restored files| P3
```

</details>

All data stays on the local machine. External input arrives only through Jeff; no customer system connects directly. Every flow to a data store crosses the validated IPC boundary described above.

### Content for docs/workflow.md

**Purpose:** explain how a customer report becomes reusable knowledge.  
**Owner:** Greg; business rules reviewed by Jeff.  
**Inputs:** manually entered issue and customer/product references.  
**Outputs:** prioritised task, history, solution and searchable closed record.  
**Exceptions:** invalid input, failed fix, duplicate, reopening, save failure and privacy redaction.

![Workflow](diagrams/workflow-lifecycle.svg)

<details>
<summary>Mermaid source</summary>

```mermaid
flowchart TD
    A[Customer report] --> B[Capture and validate]
    B --> C{Valid}
    C -->|No| D[Explain errors and retain input]
    D --> B
    C -->|Yes| E[Save as New]
    E --> F{Answer already known}
    F -->|No| G[Investigate]
    F -->|Yes| H[Record solution]
    G --> H
    H --> I{Works when checked}
    I -->|No| G
    I -->|Yes| J[Mark Resolved]
    J --> K{Closure evidence complete}
    K -->|No| L[Await confirmation]
    L --> K
    K -->|Yes| M[Close and retain in search]
    M -->|Problem returns| G
```

</details>

Exceptional closure follows the reason rules in section 6 and is documented alongside the main flow.

## 8. Modern UI/UX without expanding scope

- Three primary views: Work queue, Issue detail and Search/solutions. Small reports appear as a panel with a CSV download; settings hold customer/product maintenance, theme and data operations.
- Restrained neutral surfaces, one accent colour, consistent spacing, rounded controls and readable typography. Use bundled/system fonts and local assets.
- System theme by default, with light/dark overrides; persist preference without contacting a service.
- Status badges use text as well as colour. Icons support labels rather than replacing important meaning.
- Visible keyboard focus, logical tab order, explicit field labels, accessible error summaries and sufficient contrast.
- Test 200% zoom and an agreed small laptop window. Tables remain usable through wrapping or contained scrolling.
- Clear loading, success, empty and failure states. Do not show 'Saved' until persistence succeeds.
- Consistent buttons, forms, tables and dialogue boxes; responsive desktop layout with sensible window-resizing behaviour down to the agreed small laptop window.
- Warn before abandoning unsaved edits or replacing data. Keep issue IDs visible.
- Small search debounce and pagination only where measurement warrants them.
- Respect reduced-motion preferences; avoid decorative animation, custom window chrome and extra dashboard charts.

Aim for relevant WCAG 2.2 AA criteria for the interface and record actual checks. A checklist alone is not a claim of certified accessibility.

## 9. Agile SDLC and Trello Scrumban

Use two-working-week planning/review cycles (plus a final one-working-week completion sprint) with Kanban-style pull and work-in-progress limits. This is a practical Scrumban arrangement for one implementation developer, not a claim to operate a full Scrum team.

### Trello board

Lists: Backlog, Ready, In Progress, Review/Test, Jeff Review/UAT, Done. Use a Blocked label with the blocker and next action; keep blocked work visible.

- In Progress limit: one implementation card.
- Review/Test limit: two cards. Finish or unblock before starting more.
- Labels: Sprint 1-4, feature, defect, security, documentation, priority.
- Each card: story ID, outcome, acceptance checklist, estimate (T-shirt size at refinement, then hours when pulled into a sprint), KSB links, dependencies, PR link, test evidence and review decision.
- Trello is the planning record; GitHub holds code, review and build evidence. Link them manually first; do not build a synchronisation service.
- Keep customer data out of cards and screenshots.

### Cadence

Sprint planning: 30 minutes with Jeff. Weekly review: 15 minutes, combined with sprint review where appropriate. Sprint review: 30 minutes at each sprint boundary. Retrospective: 20 minutes, with a short self-review plus Jeff's input where available. Greg makes a brief board update each working day; urgent blockers are raised promptly. Greg sends Jeff a short written update each working week (email; none during the Christmas break) and an emailed milestone report at each sprint boundary, kept in `docs/milestone-reports/`; Jeff's answers are recorded verbatim in `docs/open-questions-jeff.md`.

These meetings are included in the capacity below, not additional hours.

### Definition of scope control

Use Must/Should/Could priorities. All core acceptance criteria remain Must; polish is Should; automatic similarity and new integrations remain outside the release. A change records reason, effort, displaced work and Jeff's decision. Never trade away backup integrity or essential security to add a visual feature.

### Elements used and deliberately dropped

This records which Agile/Scrum elements the project adopts and which it adapts or drops as a one-developer arrangement: the justification, not a claim to run full Scrum.

|| Element | Used? | How or why |
||---|---|---|
|| Sprint planning | Used | 30 minutes with Jeff at each sprint boundary |
|| Prioritised backlog | Used | Trello board with Must/Should/Could labels |
|| Work-in-progress limits | Used | One card in progress, two in review/test |
|| Definition of ready and done | Used | Section 2.3 governs card movement |
|| Sprint review | Used | Demonstration and Jeff's decision each boundary |
|| Retrospective | Used | 20 minutes with the template in section 15 |
|| Daily stand-up | Adapted | One developer; a brief written board update each working day instead |
|| T-shirt sizing | Used | Coarse XS-XL triage on cards at refinement; hours when a card enters a sprint |
|| Fibonacci story points, velocity and estimation poker | Dropped | Velocity only becomes predictive over several sprints of a stable team; poker needs multiple estimators; hours map directly onto the fixed 112-hour capacity |
|| Scrum Master and Product Owner roles | Adapted | Jeff acts as stakeholder and approver in scheduled reviews; Greg runs his own board |
|| Pair programming and peer review | Adapted | Solo self-review checklist plus targeted reviews from Jeff |

### Estimation

Two levels are used. Cards carry a coarse T-shirt size (XS/S/M/L/XL) at refinement for quick backlog triage; the initial sizes appear in section 5. When a card is pulled into a sprint it receives an hours estimate tracked against the fixed 112-hour capacity and the sprint allocations in section 10. Relative point scales were considered and dropped for the reasons in the table above.

The full working strategy document is `AGILE_SDLC_STRATEGY.md` at the repository root: method choice and justification, the estimation approach, cadence and meeting records, roles, board setup and the adopted/dropped decisions above, plus the day-by-day sprint plan. This section is the baseline summary, not the full strategy.

## 10. Four-sprint delivery plan

Seven active working weeks of 16 hours each, 112 hours total including contingency. Development is Monday to Friday only: no weekend work, no work during the Christmas break (Monday 21 to Sunday 27 December 2026) and no work on New Year's Day (Friday 1 January 2027). The shortened Week 2 (Monday 28 to Thursday 31 December, four working days) retains its full 16-hour allocation. Working dates are fixed by the revised schedule of 10 December 2026. Assign Trello deadlines against the dates below and record planned hours separately from actual hours worked.

| Sprint | Dates | Goal and activities | Planned allocation | Exit evidence |
|---|---|---|---|---|
| **1: Weeks 1-2** | 14–18 Dec + 28–31 Dec 2026 (Christmas break 21–27 Dec between) | Project initiation; stakeholder requirements; stories and acceptance criteria; UI/UX design, wireframes and design system; architecture, technical specifications and database design; ADRs; risk; Trello backlog and workflow preparation; then application structure, Electron/React foundations, reusable UI components, navigation, themes, secure IPC, SQLite, initial installer, test configuration, Git/GitHub and CI/CD foundations | Requirements/design 12h; app/data/build foundations 11h; tests/docs/review 5h; reserve 4h | Baseline documents; secured app shell + IPC; schema and migrations; themes persist; installer spike; green CI; ADRs |
| **2: Weeks 3-4** | 4–15 Jan 2027 | Customer/product records; issue capture; lifecycle and status-transition validation; transactional history; prioritisation; work queue; solutions; reopening; manual issue linking; data integrity; UI/UX refinement; unit/integration/functional testing; defect resolution; stakeholder review | Refinement 2h; implementation 18h; tests/docs/review 8h; reserve 4h | Persisted issue after restart; valid/invalid transition tests; demonstrated lifecycle; reviewed queue rules |
| **3: Weeks 5-6** | 18–29 Jan 2027 | Weighted search, ranking and result presentation; reports and CSV export; algorithm evaluation and search-accuracy/performance testing; backup, validated restore, personal-data controls; integration, security, accessibility and recovery testing; performance optimisation; UAT scripts finalised and dry run pulled forward from the completion week; feature freeze | Refinement 2h; implementation 16h; tests/docs/review 10h; reserve 4h | Search cases, hand-checked figures, safe restore and privacy test; release candidate and UAT-ready checklist |
| **4: Week 7, completion sprint** | 1–5 Feb 2027 | Regression/system/installed-app testing; installer verification; UAT with Jeff; final defect correction and UI/UX, accessibility, security and performance verification; release; deployment; user and maintenance documentation; handover; final evaluation and retrospective | Checks/UAT 6h; essential corrections 3h; release/docs/evidence 3h; reserve 4h | Accepted tested build, installer, recovery rehearsal, sign-off and final reflection |

These are planning estimates, not guaranteed delivery. At every review, compare remaining work with capacity. If insufficient, agree a reduction before committing more work; do not rely on unpaid extra hours.

Cost basis: effort is the 112-hour allocation above. Tooling (Node.js, Electron, Vitest, GitHub Actions, Trello and electron-builder) is open source or within existing account allowances, confirmed against current terms. The only anticipated external cost is optional installer signing; confirm availability and cost at kick-off. No other licence, hosting or service spend is planned. Record any actual spend in the final documentation.

Handover completes Friday 5 February 2027 under the revised schedule; still confirm this fits the apprenticeship timetable. Seven working weeks is a fixed duration, not an assumption that a later date is acceptable.

## 11. CI/CD and useful automation

Continuous integration (CI) validates changes. Continuous delivery (CD) prepares a releasable Windows installer. Jeff decides when to accept and install it; the app does not silently update itself.

| Trigger | Automated action | Human decision |
|---|---|---|
| Local check command | Lint, formatting check, focused tests | Greg corrects failures before requesting review |
| Pull request | Locked install, lint, formatting, unit/component/integration tests, coverage report and build | Review requirements, code and results |
| Merge to main | Windows package and limited desktop smoke checks; upload private artefacts | Select a candidate for UAT |
| Approved version tag/manual release workflow | Verify version/commit, rerun gates or verify the same tested artefact, package/sign if configured, produce checksum and draft release notes | Jeff accepts the exact candidate; Greg copies the approved installer to a USB drive for Jeff (D11) |
| Weekly maintenance | Dependabot update proposals for npm/GitHub Actions; dependency/advisory review | Review updates; no unattended major-version merge |
| Trello card movement | Add a standard checklist or mark a due date complete when appropriate | Greg moves cards only when their acceptance conditions are met |

Use `ci.yml` for validation and `release.yml` for Windows delivery. Keep required operations documented as npm scripts so they can also run locally.

Use least-privilege workflow permissions, isolated release credentials and verified action references. Prefer available workflow dependency lockfiles; otherwise pin actions to full commit SHAs and review updates. Do not expose release secrets to untrusted pull requests.

Apply branch rules and required checks where the repository plan supports them. Where enforcement/reviewer features are unavailable, document the manual release checklist; do not pretend it is technically enforced. A solo developer's self-review is not independent approval. Ask Jeff for a few targeted code/architecture reviews within the agreed time.

Use short artefact retention for intermediate builds; retain final installers, checksums and evidence privately. Cache dependencies where safe, cancel superseded CI runs and check account minutes/storage before increasing Windows builds.

Trello automation is limited to a few useful rules within the available quota. AI coding tools, if used, must not receive real customer information or confidential source without authorisation; Greg reviews, understands and tests generated work.

## 12. Security, privacy and recovery

### Threats and controls

| Risk | Control and verification |
|---|---|
| Issue text executes as code | Render plain text; prohibit raw HTML; restrictive Content Security Policy; test script-like input |
| Renderer gains privileged access | Context isolation and sandbox enabled; Node integration disabled; narrow preload API; validate sender and arguments |
| SQL injection or invalid references | Parameterised queries, schema validation, foreign keys and negative tests |
| Unexpected navigation or shell use | Deny unneeded windows/navigation/permissions; no arbitrary commands or paths from renderer |
| Corrupt or oversized imports | File-size/count limits, version/schema/reference checks and preview; restore only after confirmation and pre-restore backup |
| Partial database update | Transactions for issue/history changes and all-or-nothing restore; failure injection tests |
| Sensitive information leaks | Redacted logs, private repository, synthetic fixtures and no customer content in CI/Trello |
| Lost device or unwanted local access | Dedicated Windows user access, screen lock and company-approved disk encryption; confirm protections with Jeff |
| Dependency/release compromise | Supported dependencies, reviewed updates, restricted release secrets and installer verification |

Electron configuration follows its official security guidance [R1]. An offline app still needs validation and safe data handling.

### Privacy boundaries

The app stores business contacts and potentially confidential issue text. JJ Confederation Ltd, through Jeff, decides the processing purpose, lawful basis, retention and response to requests. Document actual decisions before real data is introduced. This plan does not declare the company compliant merely because export/erase buttons exist.

Collect only necessary contact details; do not copy complete email threads by default. No telemetry, advertising, marketing quotation workflow or customer-data cloud transfer is included. Development infrastructure is online, but only code and synthetic evidence belong there.

A person-specific operation must review structured contacts, linked issues, solution text, history notes and exported/backup copies. Retain anonymised technical knowledge only where the reviewed content no longer identifies a person and retention is appropriate. Do not assume the right to erasure is absolute [R8-R9].

Maintain a small privacy-action record without copying removed content. Physical deletion from all storage, backups and free text cannot be proven by clearing a single database field. Test the documented procedure on synthetic examples.

SQLite data and JSON/CSV exports are not encrypted by this application. Store backups on the external USB drive Jeff is providing (D10). Warn that exported files may contain sensitive information. CSV output should neutralise spreadsheet formula interpretation where text begins with formula-control characters.

### Backup and recovery

Use a consistent SQLite backup operation rather than copying an open database blindly. Keep a daily backup on first use and one before import/schema migration. Jeff has confirmed that a separate-device backup system will be provided (D10): an external USB drive. Record the actual drive, where it is kept and how long copies are retained in ADR-007 and the recovery guide once known. Same-disk copies protect against some mistakes, not disk failure, so the guide includes the separate-device backup procedure: periodic copies to the USB drive, ideally stored away from the PC; a second rotated drive is optional. The same drive may also carry delivered installers (D11).

Restoration previews what will be replaced, validates the complete dataset and commits atomically. Preserve IDs and history. Test interrupted restore, corrupt backup and disk/write failures where practical.

Restore of an older backup must reapply recorded privacy removals before normal use. Document backup expiry and removal responsibilities for Jeff's provided USB drive. Recovery success means the restored application opens and its records and relationships pass checks.

## 13. Testing and UAT

### Test strategy

| Test level | Focus | Evidence |
|---|---|---|
| Unit | Priority boundaries, search tokens/weights, lifecycle guards, report arithmetic | Automated results and representative failure/fix |
| Component | Forms, filters, themes, errors and accessible labels | React Testing Library results |
| Integration | Real temporary SQLite, constraints, transactions, import/export, migrations | Isolated fixtures and result logs |
| System | Capture -> investigate -> solve -> close -> retrieve -> reopen | Scripted end-to-end checklist |
| Desktop smoke | Launch packaged app, save/restart/load, open main views | Small Playwright suite if viable; manual installed-app evidence regardless |
| Security | Invalid IPC, malicious text, unsafe queries/imports, accidental data leakage | Threat-to-test mapping |
| Performance | Search/queue over 5,000 generated records on a recorded Windows machine | Timings and dataset details |
| Accessibility/usability | Keyboard, focus, contrast, 200% zoom and both themes | Checklist and actual user observations |
| Deployment/recovery | Clean installation, update preserving data, backup restore and uninstall behaviour | Versioned installation/recovery record |
| Regression | Re-run affected tests after each fix and full gates before release | CI links and test summary |

Proposed performance targets: ordinary filtered search/queue response within one second on the agreed 5,000-item fixture; cold start within five seconds on Jeff's agreed machine. Confirm or adjust after Sprint 1 measurement. These are targets, not observed results.

Aim for at least 80% branch coverage in core business-logic modules, with justified exclusions. Acceptance-critical rules require explicit tests even if the percentage passes. Avoid a fixed test-count target or meaningless tests.

### UAT script

Use synthetic records; Greg prepares the build and evidence sheet, Jeff performs the business tasks. Record expected result, actual result, pass/fail, defect ID and retest date.

| ID | Task | Pass condition |
|---|---|---|
| UAT01 | Install and start offline | Opens without Node.js/VS Code; version shown |
| UAT02 | Create a customer/product and issue | Saved correctly; familiar-user issue capture meets the agreed timing |
| UAT03 | Enter invalid data | Clear errors; no partial or misleading save |
| UAT04 | Filter queue and override priority | Correct membership/order and visible override reason |
| UAT05 | Move through solution and closure | Guards work; history complete; closed item leaves active queue |
| UAT06 | Search a previous solution | Agreed relevant result is within top three |
| UAT07 | Reopen a failed fix | Returns to investigation; previous history/solution preserved |
| UAT08 | Manually link issues | Valid links work; self/missing links rejected |
| UAT09 | Inspect reports | Figures agree with the supplied manual calculation |
| UAT10 | Export and restore | Logical content preserved; malformed file leaves current data intact |
| UAT11 | Review privacy-removal example | Synthetic personal data dealt with according to the documented checklist |
| UAT12 | Change theme and use keyboard/zoom | Preference persists; critical tasks remain usable |
| UAT13 | Install an update | Existing data retained and application remains usable |
| UAT14 | Recover from an available backup, including a copy from Jeff's external USB drive | Restored data verified, including relationships and history |
|| UAT15 | Download the displayed report as CSV | File opens correctly; figures match the on-screen report |

**Acceptance rule:** no open critical/high security defect, data-loss defect or blocked core workflow. Minor known defects require Jeff's recorded acceptance and a follow-up card. Changed behaviour is retested; approval applies to the identified build, not an untested later rebuild.

### Sign-off record template

- Build version / commit / installer checksum:
- Test date and Windows environment:
- Tests executed and evidence links:
- Failures, corrections and retest results:
- Accepted limitations and follow-up cards:
- Decision: accepted / accepted with listed minor limitations / rejected:
- Jeff's name, confirmation and date:
- Greg's handover confirmation and date:

Leave these blank until testing occurs. Approval of the reduced scope is not UAT approval.

## 14. Windows deployment and maintenance

Use **electron-builder with the offline NSIS target**. Produce an installer such as `JJ-SupportDesk-Setup-1.0.0.exe`; installation creates the runnable desktop application. The setup file and installed application executable are different files.

Build on a Windows GitHub Actions runner. Start with Windows x64 if confirmed for Jeff's PC; do not add extra architectures without need. Bundle assets/runtime and rebuild/package SQLite correctly. Use a per-user installation without administrator rights where feasible; keep the app ID stable and store user data outside the installation folder.

NSIS is electron-builder's default Windows installer target [R2]. Use standard configuration rather than a custom installer script unless a proven requirement needs one. The full installer is selected instead of a web installer because offline installation is required.

Release procedure:

1. Identify candidate commit/version; run automated gates.
2. Build and smoke-test the candidate on Windows.
3. Sign with the company's approved signing arrangement if available; protect keys in the release process. Confirm availability/cost at kick-off.
4. Generate SHA-256 checksum and draft release notes; retain the tested artefact.
5. Complete UAT on that candidate and record the acceptance decision.
6. Copy the same approved installer to a USB drive and hand it to Jeff (the agreed distribution channel, D11).
7. Back up existing data, install/update, verify operation and record handover.

Unsigned internal builds may show Windows reputation warnings. Record actual behaviour; the agreed distribution to Jeff is by USB drive (D11). Do not instruct users to disable security protections. Signing does not guarantee the absence of all reputation warnings.

Use manual, versioned updates in release one. Automatic background updates are outside scope. Keep the previous installer and compatible data backup; an application downgrade may require restoring a matching database schema, not simply reinstalling an older executable.

Jeff becomes the operational owner after handover; agree who maintains dependencies and fixes defects. Include restore, uninstall/data-retention behaviour and known limitations in the user guide.

Include a short handover walkthrough for Jeff covering daily use, backup and restore, applying updates and where the documentation lives. Brief written notes from that session, the user guide and the recovery guide form the training evidence.

## 15. Documentation and assessor evidence

The strongest evidence is concise, accurate and verifiable against actual work. No document format guarantees an EPA result. Avoid producing documents solely to increase volume.

| File | Content and purpose |
|---|---|
| README.md | Purpose, setup, run/test/build commands, versions and ownership |
| docs/project-plan.md | This approved baseline, scope changes and schedule |
| AGILE_SDLC_STRATEGY.md | Working strategy: method choice and justification, estimation, cadence, roles, adopted/dropped Agile decisions and the day-by-day sprint plan |
| docs/requirements/ | Personas, use cases, user stories + acceptance criteria, F/NFR list, wireframes |
| docs/architecture.md | Process boundary diagram, components and security responsibilities |
| docs/database/ | ERD, schema, constraints, migration and JSON→SQLite mapping |
| docs/workflow.md | Section 7 workflow diagram, state rules, exceptions, input/output descriptions and the plain-language pseudocode |
| docs/security-privacy.md | Threats, controls, data flow, retention decisions and privacy/recovery procedures |
| docs/testing-strategy.md | Test levels, tooling, targets; risk-based scenarios, expected/actual results, defects and CI links recorded in `docs/uat/` and CI |
| docs/uat-signoff.md | Actual UAT and Jeff's dated acceptance |
| docs/deployment-handover.md | Packaging, installer, update, rollback, recovery and maintenance |
| docs/adr/ | Short Architecture Decision Records (ADRs) |
| docs/sprints.md | Four sprint goals, review outcomes, retrospectives and actions |
| docs/learning-log.md | Continuing professional development (CPD): learning, application and reflection |
| docs/portfolio-evidence/ | All 38 KSBs linked to genuine evidence and gaps via the numbered evidence documents |
| CHANGELOG.md | Version changes, fixes and known limitations |

Use Mermaid for architecture, lifecycle/workflow, database relationships and a small CI decision diagram only where it improves understanding. Keep diagrams aligned with implementation.

Evidence linkage example: **US03 -> Trello card -> PR/commit -> lifecycle test -> result -> UAT05 -> S4/S7/S12/S16**. Insert actual links later.

### Initial ADR backlog

| ADR | Decision to record | Alternatives/trade-offs |
|---|---|---|
| 001 | Reduced single-user scope | Wider product scope versus deliverable seven-week core |
| 002 | Electron/React/JavaScript and supported versions | Local browser application; learning/packaging footprint |
| 003 | SQLite and storage interface | JSON file, integrity, native packaging and maintenance |
| 004 | Narrow IPC and local-only assets | Convenience versus privileged access exposure |
| 005 | Explainable search/priority and manual links | Complex similarity/AI versus predictable scope |
| 006 | NSIS, controlled delivery and manual updates | Portable build/web installer/automatic updates |
| 007 | Backup, restore, USB-drive retention (D10) and privacy redaction | Availability, confidentiality and operational responsibilities |

ADR template: date; status (proposed/accepted/superseded); context; options; decision; reasons; consequences; security/testing implications; links; actual reviewer. Do not mark proposed ADRs accepted before discussion.

### Retrospective template for each sprint

Goal and actual outcome; completed/carried-over work; estimate versus actual hours; what helped; what hindered; one genuine defect/learning example; Jeff's actual feedback; one or two improvements with owner and next-sprint check.

Suggested reflection prompts: Sprint 1 packaging assumptions; Sprint 2 workflow clarity; Sprint 3 search/recovery reliability; Sprint 4 acceptance and handover. These are prompts, not invented results.

## 16. All 38 KSBs: planned evidence

Mapping uses the supplied S1-S17, K1-K12 and B1-B9 list. These are opportunities; each must be demonstrated. Pass/distinction judgements require the provider's assessment criteria and evidence quality, not a count of features.

- **Strong planned coverage for the project assessment (14 KSBs):** K2, K6, K9, K11; S1, S4, S6, S7, S10, S11, S12, S16; B2, B3. All have credible activities planned; if delivered and evidenced properly, these give Greg a sound basis for meeting the project assessment requirements.
- **Strong additional opportunities (19 KSBs):** K1, K3, K5, K7, K8, K12; S2, S3, S5, S8, S9, S13, S14, S17; B1, B5, B6, B8, B9. Supported by the planned development process, documentation, testing and working practices; they still require genuine evidence and demonstrated understanding.
- **Need particular attention (5 KSBs):** K4, K10, S15, B4, B7. These depend on sufficient database understanding or genuine communication and collaboration across appropriate audiences and roles.

| KSB | Planned project evidence |
|---|---|
| S1 | Separated interface, handlers, business modules and storage; readable reviewed code |
| S2 | Forms, themes, keyboard access and usability findings |
| S3 | Customer/product/item relationships and real SQLite operations |
| S4 | Unit-test failures analysed, corrected and rerun |
| S5 | Integration, system, UAT, performance, security and accessibility testing |
| S6 | Normal, boundary, invalid and failure scenarios derived from stories |
| S7 | Genuine defect investigation, hypothesis, root cause, fix and regression test |
| S8 | Architecture, data and workflow diagrams with implementation links |
| S9 | Personas, use cases, user stories and acceptance criteria |
| S10 | Reproducible Windows build, installer, installed verification and handover |
| S11 | Event-driven interface and pure business functions; justified paradigm choices |
| S12 | Traceability from agreed requirements/design to implemented behaviour |
| S13 | Vitest approach, fixtures, regression process and repeatable scripts |
| S14 | Agreed Git workflow, PR checks and GitHub Actions release evidence |
| S15 | Business demonstrations plus technical walkthroughs and written explanations |
| S16 | Search scoring, priority, sorting, state rules and report calculations |
| S17 | Implementation of design with validation, restricted IPC and maintainable structure |
| K1 | Inputs/outputs of each SDLC stage and iterative feedback |
| K2 | Explain developer, tester, user and approver responsibilities |
| K3 | Explain Greg's remit and Jeff's business decisions within JJ Confederation Ltd |
| K4 | Explain why a demo, meeting, message or technical document suited its audience |
| K5 | Compare iterative Scrumban with Waterfall, justify the chosen method and record adopted/dropped elements (section 9) |
| K6 | Shared prioritisation, code walkthroughs, review actions and coordinated handover |
| K7 | Storage abstraction, separation of concerns and state-machine design |
| K8 | Actual company arrangements for access, confidentiality, data and release approval |
| K9 | Explain arrays, maps/sets, search, sorting and transaction/race-condition considerations; discuss other structures where relevant |
| K10 | Practical relational design; explain principles and uses of relational and non-relational databases (section 6 explanation). A JSON file alone is not a non-relational database |
| K11 | Explain specifications, acceptance criteria and controlled design changes |
| K12 | Explain test levels, methods, tools and why particular tests were selected |
| B1 | Own plan, risk handling, sustained progress and honest escalation |
| B2 | Reasoned scope, priority, storage and design decisions |
| B3 | Organised, secure working environment, access controls and recoverable work |
| B4 | Genuine inclusive collaboration with people in different internal/external roles; wider evidence may be necessary |
| B5 | Confidentiality, honest evidence, appropriate personal-data handling and ownership |
| B6 | Independent investigation and problem solving within agreed authority |
| B7 | Actual technical and non-technical communication adapted to the audience |
| B8 | Business questions, observations, suggestions and measured improvements |
| B9 | Learning applied to the project and evaluated in CPD/reflection |

**Evidence limitations:** Jeff's several responsibilities do not by themselves demonstrate a wide range of people. A real non-technical reviewer (Jackie, confirmed by Jeff 11 Dec 2026, session w/c 25 Jan 2027) is planned for usability and collaboration evidence; tutor, assessor and other genuine workplace contact remains relevant for B4/B7. Fictional personas do not count as collaboration. An appendix describing database theory supports explanation but does not replace demonstrated understanding. Do not invent defects, feedback, meetings or results.

## 17. Risks, decisions and completion

| Risk | Response |
|---|---|
| Capacity exceeded | Track actual hours each sprint; use reserves; agree reductions before adding work |
| Native SQLite packaging fails late | Package and install in Sprint 1; document compatibility and rebuild process |
| Jeff's review time is limited | Short scheduled reviews, concise questions and asynchronous decision notes |
| Search targets become open-ended | Agree representative queries; limit algorithm; log unsupported examples |
| Import/privacy work grows | Constrain schema, use explicit procedures and synthetic fixtures; review remaining effort early |
| Pipeline or account limitations | Confirm minutes, permissions and signing arrangements; keep reproducible local scripts |
| Data loss | Transactions, consistent backups and demonstrated recovery |
| Visual polish consumes testing time | Use a small design system; essential accessibility first; no decorative feature expansion |
| Evidence gaps appear late | Update evidence docs and the KSB map at each review |

### Decisions Jeff is asked to confirm

Jeff's answers were received and recorded on 14 October 2026 and appear below each item; each settled decision is also recorded in the relevant ADR once written, and the ADRs themselves are drafted during Sprint 1 (section 15). The "why" under each item shows what the answer affects.

**Setup and schedule**

- D1: Working dates, weekly capacity and final handover date (sections 1 and 10). Set after project approval.
  - Why: sprints cannot be scheduled without agreed dates and Jeff's review availability; the handover must fit the apprenticeship timetable.
  - Jeff's decision (14 October 2026): OK to set after project approvals.
  - Update (10 December 2026): dates are now fixed by the revised schedule: Monday 14 December 2026 to Friday 5 February 2027, Monday–Friday only, 16 hours per active week; Christmas break 21–27 December 2026; no development Friday 1 January 2027. Jeff's review availability and the Week-7 UAT slot remain to be confirmed (Q1/Q4).
- D2: Windows architecture and the agreed test machine (sections 1 and 14).
  - Why: the installer is built for Jeff's PC; x64 is the assumed default and a real machine is needed for UAT.
  - Jeff's decision (14 October 2026): Yes to x64 and the agreed test machine.

**Rules and targets**

- D3: Priority constants, age cap and P1-P4 thresholds (section 6).
  - Why: a business rule Jeff owns; without an answer the proposed defaults stand.
  - Jeff's decision (14 October 2026): Fine, the proposed constants and thresholds stand; the age cap may need review.
- D4: Search weights and whether a synonym list is justified (section 6).
  - Why: an optional refinement; a "no" changes nothing and the defaults apply.
  - Jeff's decision (14 October 2026): OK, the proposed weights stand; a synonym list is added only if justified for acceptance examples.
- D5: Whether customer confirmation is required before closure (section 6 lifecycle rules).
  - Why: it shapes the lifecycle design; either answer works but must be recorded.
  - Jeff's decision (14 October 2026): Yes, with exemptions as suggested; closure requires recorded customer confirmation or a documented reason it is not applicable.
- D6: Performance targets for search and cold start (section 13). Revisit after Sprint 1 measurement.
  - Why: targets are proposed, not measured; either confirmed targets or measured actuals are recorded.
  - Jeff's decision (14 October 2026): OK, the proposed targets stand and will be revisited after Sprint 1 measurement.

**Accounts, data and privacy**

- D7: Repository and company account ownership, and the licence (section 11).
  - Why: a repository and account are needed to start work; the licence decides who owns the code.
  - Jeff's decision (14 October 2026): Agreed.
  - Update (10 December 2026): public GitHub repo and MIT licence confirmed by Jeff (Q8 in `docs/open-questions-jeff.md`).
  - Update (11 December 2026): public Release downloads confirmed by Jeff (Q8a): "Public installer download: yes, fine." Releases publish installer + checksum; USB handover still happens (D11).
- D8: Access and retention policy; device protections (section 12).
  - Why: mostly Jeff's own environment; defaults suffice but his answer improves real protection.
  - Jeff's decision (14 October 2026): OK, understood and agreed.
- D9: Processing purpose, lawful basis and retention before real customer data is entered (section 12).
  - Why: development runs on synthetic data; this only blocks entering real records.
  - Jeff's decision (14 October 2026): Agreed; compliance will be sought before any real customer data is recorded.
- D10: Backup location, retention and approved separate-device copy (section 12).
  - Why: the mechanism works regardless; agreeing a separate-device location protects against disk loss.
  - Jeff's decision (14 October 2026): OK, a system will be provided: an external USB drive.
  - Update (11 December 2026): arrangement agreed (Q2): "stick kept away from the PC, weekly copy, last 4 kept." Recorded in ADR-007 and the recovery guide.

**Release and acceptance**

- D11: Signing arrangement, any cost and the distribution channel (section 14).
  - Why: unsigned builds work but show Windows warnings; his answer decides whether signing is worth the cost.
  - Jeff's decision (14 October 2026): Signing is not required at present; unsigned builds and their Windows warnings are accepted for now. Distribution: Greg copies the approved installer to a USB drive and hands it to Jeff; the same drive may also hold Jeff's backups (D10).
- D12: UAT dates and the acceptance rule (section 13).
  - Why: Jeff's testing is the project's customer sign-off; without committed UAT there is no acceptance evidence.
  - Jeff's decision (14 October 2026): Understood; the acceptance rule is noted and UAT dates are to be scheduled once working dates are set.
  - Update (11 December 2026): UAT confirmed for Tue 2 Feb 2027, ~2 h, on Jeff's usual PC (Q4 in `docs/open-questions-jeff.md`).
- D13: Who owns maintenance after handover (section 14).
  - Why: the default is Jeff; confirming it removes ambiguity at handover.
  - Jeff's decision (14 October 2026): Jeff confirmed he owns maintenance after handover.
- D14: Acceptance of proposed ADRs 001-007 (section 15).
  - Why: the ADRs stand as documented decisions regardless; his acceptance adds independent review evidence.
  - Jeff's decision (14 October 2026): Accepted.
- D15: Acceptance of the final tested build (section 13 sign-off template). Due at UAT.
  - Why: his recorded sign-off on the tested build is the final acceptance evidence.
  - Jeff's decision (14 October 2026): Agreed; he will record acceptance of the final tested build at UAT.

Any later scope change also needs Jeff's recorded decision, including the reason and displaced work (section 9).

Completion requires the agreed core stories, passing release checks, tested recovery, an installed offline application, genuine UAT acceptance, current documentation and an honest evidence/gap map.

## 18. References and supplied sources

Official technical guidance checked while preparing this plan on 13 October 2026. Recheck release compatibility when implementation starts. References support tooling capabilities; sprint allocations and project policies are proposed design decisions.

- **R1:** [Electron security guidance](https://www.electronjs.org/docs/latest/tutorial/security)
- **R2:** [electron-builder stable v26 NSIS documentation](https://www.electron.build/v26/docs/nsis/)
- **R3:** [electron-vite getting started](https://electron-vite.org/guide/)
- **R4:** [Vitest getting started](https://vitest.dev/guide/)
- **R5:** [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use)
- **R6:** [Trello automation overview](https://support.atlassian.com/trello/docs/automation-overview/)
- **R7:** [Playwright Electron support](https://playwright.dev/docs/api/class-electron)
- **R8:** [ICO data minimisation guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/)
- **R9:** [ICO right to erasure guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/)
- **R10:** [better-sqlite3 API and backup documentation](https://github.com/WiseLibs/better-sqlite3/blob/master/docs/api.md)
- **R11:** [Node.js LTS release reference](https://nodejs.org/en/blog/release/v24.21.0)

Supplied planning sources: initiation.md; data-model.md; sample-data.json; JJ-SupportDesk_Project_Plan-chat.md; project-plan-devin.md; All-KSBs(3).pdf; Jeff's WhatsApp screenshot. The current reduction supersedes conflicting scope suggestions in those earlier drafts once the detailed baseline is confirmed.

## 19. Apprenticeship portfolio evidence coverage

This appendix maps the required portfolio headings to this plan and lists the evidence to capture during delivery. Review it at each sprint boundary so nothing is missed at the end.

**Context**

- Outline, objectives and background: covered in section 1, including the objectives and assumptions lists. Evidence: the approved plan and Jeff's scope confirmation.

**Planning**

- Timescales and cost: section 10, including the cost basis. Evidence: actual hours per sprint and any spend.
- Software methodology: section 9. Evidence: the agile strategy document, Trello board exports, sprint notes, review outcomes and the adopted/dropped element list.
- Key colleagues involved: header, sections 1 and 4; limits noted in section 16. Evidence: meeting notes and real reviewer involvement where arranged.
- User requirements: sections 4 and 5. Evidence: agreed stories, use cases and acceptance criteria.
- Functional requirements: section 2. Evidence: confirmed feature scope and change decisions.
- Non-functional requirements: sections 2.4, 8, 12 and 13. Evidence: measured results against targets.

**Design**

- Guidelines and assumptions: sections 1 (assumptions) and 8. Evidence: design decisions and ADRs.
- Prototyping and wireframes: Sprint 1 activities (section 10). Evidence: wireframes, spike outcomes and screenshots.
- User stories: section 5. Evidence: the final agreed story set with links to cards and UAT results.
- Data flow and logic diagrams: sections 6 and 7. Evidence: diagrams updated to match the implementation.

**Development**

- Version control: section 11. Evidence: pull requests, branch history and CI runs.
- Problems and resolutions: retrospective template (section 15). Evidence: genuine defects with root cause, fix and retest.
- Documentation: section 15. Evidence: the docs/ set, README and CHANGELOG.

**Testing**

- Test plan: section 13. Evidence: the executed plan.
- Results and documentation: section 13 templates. Evidence: results, defect log and UAT sign-off.

**Deployment**

- Methods: section 14. Evidence: installer, checksum, release notes and install evidence.
- Problems and resolutions: sections 11 and 14. Evidence: recorded deployment issues and fixes.
- Training and documentation: section 14, plus the user and recovery guides. Evidence: handover walkthrough notes and guides.

**Maintenance**

- Methods: sections 11 (Dependabot), 12 (backups) and 14. Evidence: agreed ownership and maintenance arrangement.
- Problems and resolutions: retrospective and defect process. Evidence: post-release issues and responses.

**Results**

- Example of final product: sections 13 and 14 acceptance evidence. Evidence: screenshots, the installed application and the UAT record.
- Feedback from customer/manager: sign-off template (section 13) and Jeff's review feedback (section 15). Evidence: Jeff's dated acceptance.

**Reflection**

- What went well, what could have gone better and what to do differently: retrospective template (section 15). Evidence: four sprint retrospectives and the final reflection.

Items not yet produced (wireframes, test results, the installed product and Jeff's feedback) are scheduled deliverables, not gaps. Remaining weaknesses to resolve as the project runs: confirming GitHub and Trello account limits; and the NFR targets, which remain proposed until measured. (Reviewer confirmed: Jackie, w/c 25 Jan 2027; USB arrangement agreed 11 Dec 2026.)

