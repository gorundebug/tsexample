# Review: AnalyticsPaymentsSource

| Field | Value |
|-------|-------|
| Task | `task-endpoint.AnalyticsPaymentsSource.md` |
| Subject | `analyticsservice/src/internal/functions/endpoint/analytics-payments-source.ts` |
| Identity | `analyticsservice/typescript/endpoint/AnalyticsPaymentsSource/source` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/endpoint/analytics-payments-source.ts:90` "export class AnalyticsPaymentsSourceDependencies {}" / `analyticsservice/src/internal/functions/endpoint/analytics-payments-source.ts:92` "export function makeAnalyticsPaymentsSource(" / `analyticsservice/src/internal/functions/endpoint/analytics-payments-source.ts:99` "new AnalyticsPaymentsSource(" — `subject:3ea04e669cf3 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:163` ": makeAnalyticsPaymentsSource(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/endpoint/analytics-payments-source.ts:92` "export function makeAnalyticsPaymentsSource(" — `subject:3ea04e669cf3 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/endpoint/analytics-payments-source.ts:37` "{ key: \"high-value\", value: 20," / `analyticsservice/src/internal/functions/endpoint/analytics-payments-source.ts:38` "{ key: \"standard\", value: 2," — "Nothing described is missing: both events have the described keys and values." — `subject:f96d10ff8e02 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/endpoint/analytics-payments-source.test.ts:18` "assert.deepEqual(produced, [" — "analytics-payments-source.test.ts: updated, current; checks the exact events produced, their collection before completion and the lifecycle." — `subject:78eea155f47f rule:0216d2d38799`
