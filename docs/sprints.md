# Sprint Log: JJ SupportDesk

One row per boundary event; retros live in `docs/retrospectives/`.

Working rules: development Monday–Friday only · Christmas break
Mon 21 – Sun 27 Dec 2026 (0 h) · no development Fri 1 Jan 2027 ·
16 h per active working week, 112 h total incl. contingency.

## Key dates

| Milestone | Date |
|-----------|------|
| Development starts | Mon 14 Dec 2026 |
| Week 1 ends | Fri 18 Dec 2026 |
| Christmas break | Mon 21 – Sun 27 Dec 2026 |
| Development resumes | Mon 28 Dec 2026 |
| Sprint 1 ends | Thu 31 Dec 2026 |
| New Year's Day (no work) | Fri 1 Jan 2027 |
| Sprint 2 | Mon 4 – Fri 15 Jan 2027 |
| Sprint 3 | Mon 18 – Fri 29 Jan 2027 |
| Completion sprint | Mon 1 – Fri 5 Feb 2027 |
| Development, deployment & handover complete | Fri 5 Feb 2027 |

| Sprint | Dates | Goal | Planned h / Actual h | Review outcome (Jeff's decision) | Retro |
|--------|-------|------|----------------------|----------------------------------|-------|
| 1 | 14–18 Dec + 28–31 Dec 2026 | Foundations, requirements & design; app+SQLite+CI+installer foundations | 32 / 35 | _ | sprint-1.md |
| 2 | 4–15 Jan 2027 | Records + capture; lifecycle + transactional history + queue; solutions + links | 32 / _ | _ | sprint-2.md |
| 3 | 18–29 Jan 2027 | Search, reports, recovery, privacy, UAT prep; feature freeze | 32 / _ | _ | sprint-3.md |
| 4 (completion wk) | 1–5 Feb 2027 | Regression gates, UAT, release, handover | 16 / _ | _ | sprint-4.md |

## Hours log (actuals vs planned, per standing rule 5)

| Day | Date | Planned | Actual |
|-----|------|---------|--------|
| Day 1 | Mon 14 Dec 2026 | ~3 h | 3 h |
| Day 2 | Tue 15 Dec 2026 | ~3 h | 3 h |
| Day 3 | Wed 16 Dec 2026 | ~3 h | 3 h |
| Day 4 | Thu 17 Dec 2026 | ~3 h | 3.5 h (incl. diagram debugging carried over) |
| Day 5 | Fri 18 Dec 2026 | ~3 h | 3.5 h (incl. Trello backlog finalisation + weekly email) |
| **Week 1 total** | | ~15 h | **16 h** |
| Day 6 | Mon 28 Dec 2026 | ~4 h | 6 h (incl. environment debugging: Electron binary postinstall skip, ELECTRON_RUN_AS_NODE machine variable) |
| Day 7 | Tue 29 Dec 2026 | ~4 h | 4 h |
| Day 8 | Wed 30 Dec 2026 | ~4 h | 4 h |
| Day 9 | Thu 31 Dec 2026 | ~4 h | 5 h (incl. three CI runs to green plus the release dispatch fix and re-dispatch) |
| **Week 2 total** | | ~16 h | **19 h** |

Week 2 (28–31 Dec) rows added as the days complete; the sprint total
lands in the table above at the 31 Dec review.

## Change requests log

Record every scope change: date · request · reason · effort · displaced
work · Jeff's decision. (None yet.)

## Agreed times (confirmed by Jeff's email, 11 Dec 2026)

- Sprint planning: **Mon 14 Dec 2026, 9:30am** (30 min)
- Weekly review: **Fridays 10:00am** (15 min); Week 2's lands Thu 31 Dec
- Sprint reviews: **Thu 31 Dec 2026 · Fri 15 Jan · Fri 29 Jan ·
  Fri 5 Feb 2027** (30 min each)
- UAT: **Tue 2 Feb 2027**, ~2 h, on Jeff's usual PC
- Usability session: **Jackie, w/c 25 Jan 2027** (Jeff arranging, Q3)

## Meeting notes index

Short dated notes per planning/review session. Even three lines counts
as evidence. Link or inline below.

- _Milestone reports:_ `milestone-reports/sprint-1..4.md`, emailed to
  Jeff at each sprint boundary (Thu 31 Dec 2026 · Fri 15 Jan 2027 ·
  Fri 29 Jan 2027 · Fri 5 Feb 2027); weekly email updates per
  `milestone-reports/README.md`.
- _Sprint 1 planning (Mon 14 Dec 2026, 9:30am, ~30 min):_ Reviewed the
  sprint plan with Jeff; he agreed the Sprint-1 scope (Week 1:
  requirements and design; Week 2: app, database, theme, installer and
  CI foundations), the acceptance criteria and hour estimates on the
  cards pulled, and the full four-sprint schedule including all review
  dates. No changes requested, no blockers raised. All kick-off
  questions had already been settled in his email of 11 Dec 2026
  (recorded in `docs/open-questions-jeff.md`).
