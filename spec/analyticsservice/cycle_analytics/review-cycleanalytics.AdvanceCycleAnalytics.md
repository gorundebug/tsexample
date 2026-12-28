# Review: AdvanceCycleAnalytics

| Field | Value |
|-------|-------|
| Task | `task-cycleanalytics.AdvanceCycleAnalytics.md` |
| Subject | `analyticsservice/src/internal/functions/cycleanalytics/advance-cycle-analytics.ts` |
| Identity | `analyticsservice/typescript/cycleanalytics/AdvanceCycleAnalytics/operator` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/cycleanalytics/advance-cycle-analytics.ts:28` "export class AdvanceCycleAnalyticsDependencies {}" / `analyticsservice/src/internal/functions/cycleanalytics/advance-cycle-analytics.ts:30` "export function makeAdvanceCycleAnalytics(" / `analyticsservice/src/internal/functions/cycleanalytics/advance-cycle-analytics.ts:39` "new AdvanceCycleAnalytics(" — `subject:d697c6dbf18c rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:187` ": makeAdvanceCycleAnalytics(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/cycleanalytics/advance-cycle-analytics.ts:30` "export function makeAdvanceCycleAnalytics(" — `subject:d697c6dbf18c rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/cycleanalytics/advance-cycle-analytics.ts:23` "{ key: value.key, value: value.value + 1, kind: value.kind }" — "Nothing described is missing: a copy keeps the key and kind, the input is not modified." — `subject:52f47951a002 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/cycleanalytics/advance-cycle-analytics.test.ts:21` "assert.equal(value.value, 1);" — "advance-cycle-analytics.test.ts: updated, current; checks the incremented copy and that the input is not modified." — `subject:b9859678ef70 rule:0216d2d38799`
