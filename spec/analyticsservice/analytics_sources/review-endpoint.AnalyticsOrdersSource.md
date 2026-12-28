# Review: AnalyticsOrdersSource

| Field | Value |
|-------|-------|
| Task | `task-endpoint.AnalyticsOrdersSource.md` |
| Subject | `analyticsservice/src/internal/functions/endpoint/analytics-orders-source.ts` |
| Identity | `analyticsservice/typescript/endpoint/AnalyticsOrdersSource/source` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/endpoint/analytics-orders-source.ts:90` "export class AnalyticsOrdersSourceDependencies {}" / `analyticsservice/src/internal/functions/endpoint/analytics-orders-source.ts:92` "export function makeAnalyticsOrdersSource(" / `analyticsservice/src/internal/functions/endpoint/analytics-orders-source.ts:99` "new AnalyticsOrdersSource(" — `subject:7172311b7f46 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:151` ": makeAnalyticsOrdersSource(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/endpoint/analytics-orders-source.ts:92` "export function makeAnalyticsOrdersSource(" — `subject:7172311b7f46 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/endpoint/analytics-orders-source.ts:37` "{ key: \"high-value\", value: 10," / `analyticsservice/src/internal/functions/endpoint/analytics-orders-source.ts:38` "{ key: \"standard\", value: 1," — "Nothing described is missing: both events have the described keys and values." — `subject:936a7052ab66 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/endpoint/analytics-orders-source.test.ts:18` "assert.deepEqual(produced, [" — "analytics-orders-source.test.ts: updated, current; checks the exact events produced, their collection before completion and the lifecycle." — `subject:2b4ff1abcb8a rule:0216d2d38799`
