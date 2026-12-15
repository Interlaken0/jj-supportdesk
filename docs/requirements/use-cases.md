# Use Cases: JJ SupportDesk

> Final check completed 15 Dec 2026: UC01–UC07 current and consistent
> with `docs/workflow.md` and the lifecycle rules; no changes required.

| ID | Actor & trigger | Main flow | Alternative / error outcome |
|----|-----------------|-----------|------------------------------|
| UC01 | Jeff receives a report from a customer (Alex) | Select customer/product → enter symptoms → save → issue appears as **New** | Missing required data is explained; a failed save does not report success or clear the form |
| UC02 | Jeff starts a support session | Open queue → filter (customer/product/status) → inspect priority reasons → pick an issue | Override priority with a recorded reason; archived items stay out of the active queue |
| UC03 | Jeff recognises a repeated symptom | Search terms → inspect a prior solution → manually link the records | No matches → helpful empty state; the app never invents a suggested answer |
| UC04 | Jeff finds a workaround/fix | Record solution → Solution Found → confirmed working → Resolved → closure evidence → Closed | Failed solution returns to Investigating; exceptional closure requires a reason |
| UC05 | Jeff prepares for an update or recovery | Create/export backup → validate restore file → preview replacement → confirm | Invalid file rejected; failed restore leaves the original database usable |
| UC06 | Jeff handles a personal-information request | Review associated records → export where appropriate → redact/remove approved data | Retention exceptions and ambiguous matches are referred to Jeff; backups reviewed before declaring completion |
| UC07 | Greg delivers a release | Build → verify installer → UAT → record acceptance → hand over | Failed checks block release; failed acceptance returns relevant cards to development |

## Lifecycle reference (drives UC04)

```text
New            → Investigating | Solution Found | Closed (exceptional reason only)
Investigating  → Solution Found (requires solution summary) | Closed (reason)
Solution Found → Resolved (confirmed working) | Investigating (failed)
Resolved       → Closed (customer confirmation recorded, or documented N/A — D5)
Resolved/Closed→ Investigating (reopen; unarchives)
```

Every transition appends a timestamped history entry (actor + reason
where required). Normal operation never rewrites history. Controlled
privacy redaction is the only recorded exception.
