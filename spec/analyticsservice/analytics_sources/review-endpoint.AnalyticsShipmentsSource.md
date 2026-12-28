# Review: AnalyticsShipmentsSource

| Field | Value |
|-------|-------|
| Task | `task-endpoint.AnalyticsShipmentsSource.md` |
| Subject | `analyticsservice/src/internal/functions/endpoint/analytics-shipments-source.ts` |
| Identity | `analyticsservice/typescript/endpoint/AnalyticsShipmentsSource/source` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/endpoint/analytics-shipments-source.ts:90` "export class AnalyticsShipmentsSourceDependencies {}" / `analyticsservice/src/internal/functions/endpoint/analytics-shipments-source.ts:92` "export function makeAnalyticsShipmentsSource(" / `analyticsservice/src/internal/functions/endpoint/analytics-shipments-source.ts:99` "new AnalyticsShipmentsSource(" — `subject:877f34a7c4cb rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:175` ": makeAnalyticsShipmentsSource(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/endpoint/analytics-shipments-source.ts:92` "export function makeAnalyticsShipmentsSource(" — `subject:877f34a7c4cb rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/endpoint/analytics-shipments-source.ts:37` "{ key: \"high-value\", value: 30," / `analyticsservice/src/internal/functions/endpoint/analytics-shipments-source.ts:38` "{ key: \"standard\", value: 3," — "Nothing described is missing: both events have the described keys and values." — `subject:c7551bdc78ae rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/endpoint/analytics-shipments-source.test.ts:18` "assert.deepEqual(produced, [" — "analytics-shipments-source.test.ts: updated, current; checks the exact events produced, their collection before completion and the lifecycle." — `subject:07a01369d76b rule:0216d2d38799`
