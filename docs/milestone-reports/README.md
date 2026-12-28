# Milestone Reports: JJ SupportDesk

How to report progress to Jeff (employer, stakeholder, mentor, user).
One channel, two rhythms: **email keeps Jeff in the loop and creates
the dated artefact** your portfolio needs.

## The rhythm

| What | Channel | When | How much |
|------|---------|------|----------|
| Weekly update | Email | Last working day of each working week (Thu 31 Dec 2026 in the shortened Week 2; none during the Christmas break) | ~5 lines, one short email, no scrolling |
| Milestone report | Email (+ file saved here) | Same day as each sprint review (**4 total**) | Half a page to one page, ~300–400 words + screenshots |

Sprint boundaries fall at the end of Weeks 2, 4, 6 and 7: **Thu 31 Dec
2026, Fri 15 Jan 2027, Fri 29 Jan 2027 and Fri 5 Feb 2027**, so the
four milestone reports are **fortnightly for Sprints 1–3, then one week
later for the Sprint-4 completion report**. They are not weekly: the
weekly email update covers the in-between weeks, and a weekly formal report
would be noise Jeff stops reading.

## Weekly email update: how to do it

Send it on your last working day of the week. One short email:

```text
JJ SupportDesk — week N update
Done: <2–3 plain-English bullets>
Next: <1–2 bullets>
Q1: <question>?
Q2: <question>?
```

Rules:

- ~5 lines, plain English: he's your employer, not your examiner.
- **Number the questions.** Numbered questions get numbered answers.
- Max 2–3 questions per message; more and he answers none of them.
- Give a suggested default where possible ("Fridays 10am for reviews,
  OK?"), so he can reply "yes" or "no, do X" in seconds.
- Batch non-urgent questions into the weekly update; urgent blockers go
  immediately, don't wait for Friday.

### Example weekly update (Sprint 1, week 1; sent Fri 18 Dec 2026)

```text
JJ SupportDesk — week 1 update
Done: wireframes + design system finished, architecture and database
design confirmed, ADRs recorded, backlog ready for Week 2.
Next: app scaffold, SQLite data layer and the first installer test
after the break (Mon 28 Dec – Thu 31 Dec).
Q1: OK to confirm Jackie for one 30–45 min usability session w/c 25 Jan?
Q2: For UAT on Tue 2 Feb — your usual PC, ~2 h, still good?
```

### Questions to draw from

Take them straight from `docs/open-questions-jeff.md`. All kick-off
questions answered 11 Dec 2026; new questions arise during the sprints
(e.g. the in-sprint examples below).

In-sprint examples:

- "Queue ordering: priority band then oldest-first, OK to demo that way?"
- "Customer list: import your sample JSON or type real ones in?"
- "Reports: counts by customer AND product, or pick one for v1?"

## Milestone report: how to do it

One report per sprint, emailed **the same day as the sprint review**:

1. Hold the 30-min sprint review (demo; Jeff accepts or returns cards).
2. Fill in that sprint's file (`sprint-1.md` … `sprint-4.md`, already
   stubbed from `template.md`): every section, honestly. Carried work
   and slippage are evidence, not failure.
3. Email Jeff the report text with screenshots attached.
   Subject: `JJ SupportDesk — Sprint N milestone report`.
4. Flag anything needing his action in the subject line:
   `JJ SupportDesk — Sprint N milestone report (2 decisions needed)`.
5. Record his replies: **verbatim** answers + date into
   `docs/open-questions-jeff.md`, review outcome into `docs/sprints.md`,
   his actual feedback into `retrospectives/sprint-N.md`.

If Jeff can't make the review session, the emailed report **becomes**
the review; he replies "accept" / "return X" and you record that.

## Evidence rules

- Quote Jeff verbatim and date it; never paraphrase into something he
  didn't say.
- Email screenshots/saved copies for the portfolio: crop to the exchange,
  solid opaque block over anything personal (`security-privacy.md` §6).
  No real customer data, ever.
- These reports are linked from `portfolio-evidence/06-process-ci-releases.md`
  and `07-uat-handover.md` at the end of the project.
