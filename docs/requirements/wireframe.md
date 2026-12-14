# Wireframes — JJ SupportDesk

Three primary views + a reports panel + settings. Restrained neutral
surfaces, one accent colour, consistent spacing, readable type; icons
support labels. System theme default with light/dark override.

> Replace the ASCII sketches with drawn wireframes (or annotated
> mock screenshots) during Sprint 1; keep this file in sync with what
> actually gets built — the final image goes to
> `docs/portfolio-evidence/screenshots/wireframe-diagram.png`.

## 1. Work queue (home)

```text
┌──────────────────────────────────────────────────────────────────┐
│ JJ SupportDesk                    [Queue] [Search] [Reports] [⚙] │
├──────────────────────────────────────────────────────────────────┤
│ Filters: Customer ▾  Product ▾  Status ▾        [ New issue + ]  │
│┌────────────────────────────────────────────────────────────────┐│
││ P1  ITM-0042  Generated DLL not found on 64-bit hosts           ││
││     Acme Tools · Flow Bridge · Investigating · 12d open          ││
││     Why P1: category critical +40, open 12 days +4               ││
││----------------------------------------------------------------││
││ P2  ITM-0041  Export button disabled after upgrade …            ││
││ ...                                                            ││
│└────────────────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────────┘
```

- Rows show band badge (text + colour), ID, title, customer, product,
  status, age, and the **priority explanation** (US04).
- Overridden priorities show `Manual: <reason>`.

## 2. Issue detail

```text
┌──────────────────────────────────────────────────────────────────┐
│ ← Queue        ITM-0042  ·  Status: Investigating  [Move ▾]      │
├──────────────────────────────────────────────────────────────────┤
│ Title …………………………………………………………………………………………………………………  │
│ Customer [Acme Tools ▾]  Contact [Sam Example ▾]  Product [… ▾]  │
│ Type [problem ▾]  Category [critical ▾]  Tags [dll, 64-bit]      │
│ Symptoms ┌──────────────────────────────────────────────────┐    │
│          │ …                                                │    │
│          └──────────────────────────────────────────────────┘    │
│ Solution (required at Solution Found) ┌──────────────────────┐   │
│          │ summary …                                      │   │
│          └──────────────────────────────────────────────────┘   │
│ Links: [related-to ITM-0004 ✕]  [+ Link issue by ID]            │
│ History                                                        │
│  22 Sep 10:05  → new            "Received by email"             │
│  22 Sep 14:20  new → investigating                              │
│                                    [Save]  [Revert]            │
└──────────────────────────────────────────────────────────────────┘
```

- Move ▾ only offers **legal** transitions; illegal ones explain why.
- Unsaved-change warning on navigation; ID always visible.

## 3. Search / solutions

```text
┌──────────────────────────────────────────────────────────────────┐
│ Search  [ dll 64-bit load error            ]  Product ▾ Category▾│
├──────────────────────────────────────────────────────────────────┤
│ 92  ITM-0007  Generated DLL not found when host is 64-bit        │
│     matched: tags "64-bit" +4 · title "dll" +3 · solution +2     │
│     Solution: Use the 64-bit library name for 64-bit hosts …     │
│------------------------------------------------------------------│
│ 61  ITM-0031  Connector fails to load device library …           │
└──────────────────────────────────────────────────────────────────┘
```

- Every hit shows its **score and match reasons** (US06) — the app
  never invents an answer; an empty result is a designed empty state.

## 4. Reports panel & settings

- Reports: open count, counts by customer/product for a chosen period,
  average time-to-first-resolution; figures carry their definitions;
  **[Download CSV]** exports exactly what's on screen (US08).
- Settings: customer/product maintenance · appearance (system/light/
  dark) · data operations (export, validated restore, backups, privacy
  actions) · about/version.

## Accessibility wireframe rules

Visible focus ring · logical tab order · labelled fields · error summary
region · status badges use text **and** colour · consistent buttons,
forms, tables and dialogue boxes · usable at 200% zoom and on a small
laptop window · sensible window-resizing behaviour · respect
reduced-motion.
