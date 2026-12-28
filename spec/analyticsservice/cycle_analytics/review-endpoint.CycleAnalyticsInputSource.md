# Review: CycleAnalyticsInputSource

| Field | Value |
|-------|-------|
| Task | `task-endpoint.CycleAnalyticsInputSource.md` |
| Subject | `analyticsservice/src/internal/functions/endpoint/cycle-analytics-input-source.ts` |
| Identity | `analyticsservice/typescript/endpoint/CycleAnalyticsInputSource/source` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/endpoint/cycle-analytics-input-source.ts:89` "export class CycleAnalyticsInputSourceDependencies {}" / `analyticsservice/src/internal/functions/endpoint/cycle-analytics-input-source.ts:91` "export function makeCycleAnalyticsInputSource(" / `analyticsservice/src/internal/functions/endpoint/cycle-analytics-input-source.ts:98` "new CycleAnalyticsInputSource(" — `subject:e742de893c49 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:223` ": makeCycleAnalyticsInputSource(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/endpoint/cycle-analytics-input-source.ts:91` "export function makeCycleAnalyticsInputSource(" — `subject:e742de893c49 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/endpoint/cycle-analytics-input-source.ts:34` "key: \"cycle\"," / `analyticsservice/src/internal/functions/endpoint/cycle-analytics-input-source.ts:35` "value: 0," — "Nothing described is missing: one event with the described key and value." — `subject:a7e2ad44578b rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/endpoint/cycle-analytics-input-source.test.ts:18` "assert.deepEqual(produced, [" — "cycle-analytics-input-source.test.ts: updated, current; checks the exact events produced, their collection before completion and the lifecycle." — `subject:93d8c26fce0c rule:0216d2d38799`
