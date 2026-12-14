# Personas — JJ SupportDesk

> Evidence integrity: these are **design personas** — realistic planning
> devices written in stakeholder-ready style, not records of interviews
> or research. Approval of scope does not make them interview evidence.

| ID | Persona | Role and needs | Design consequence |
|----|---------|----------------|--------------------|
| P01 | **Jeff** | Technical owner and support lead. Experienced solo developer switching between engineering and customer support. Needs quick capture, confidence in saved information, fast retrieval. | Few compulsory fields; visible priorities; concise history; offline operation |
| P02 | **Greg** | Developer and maintainer. Sole developer responsible for implementation, testing, handover and project documentation. Needs understandable code and repeatable releases. | Small modules; automated tests; ADRs; traceability |
| P03 | **Alex** | Engineering customer (fictional representative). Reports a software problem by email/phone; expects a useful response without repeating himself. Never uses the app directly. | Record symptoms + confirmed solution; minimise copied personal information |
| P04 | **Jackie** (confirmed by Jeff 11 Dec 2026; usability session w/c 25 Jan 2027) | Non-technical reviewer. Checks whether a basic task is understandable without developer terminology. | Plain-English labels; keyboard navigation; clear errors — provides usability and collaboration evidence once a real reviewer participates |

## How the personas drive the design

- **P01 → capture speed:** the issue form must allow a representative
  issue to be recorded in under ~60 s after familiarisation (US02).
- **P01 → trust:** "Saved" only displays after the write succeeds;
  history is append-only.
- **P02 → maintainability:** business logic as pure tested modules;
  ADRs for every structural choice.
- **P03 → data minimisation:** contacts hold only `{ name, email }`;
  don't paste whole email threads.
- **P04 → plain language:** status names, buttons and errors readable
  by a non-developer — verified in the usability session, not assumed.

## Traceability

Personas → use cases (`use-cases.md`, UC01–UC07) → user stories
(`user-stories.md`, US01–US13) → Trello cards → tests → UAT.
