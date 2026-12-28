# Review: SubstreamAnalyticsInputSource

| Field | Value |
|-------|-------|
| Task | `task-endpoint.SubstreamAnalyticsInputSource.md` |
| Subject | `analyticsservice/src/internal/functions/endpoint/substream-analytics-input-source.ts` |
| Identity | `analyticsservice/typescript/endpoint/SubstreamAnalyticsInputSource/source` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/endpoint/substream-analytics-input-source.ts:96` "export class SubstreamAnalyticsInputSourceDependencies {}" / `analyticsservice/src/internal/functions/endpoint/substream-analytics-input-source.ts:98` "export function makeSubstreamAnalyticsInputSource(" / `analyticsservice/src/internal/functions/endpoint/substream-analytics-input-source.ts:105` "new SubstreamAnalyticsInputSource(" — `subject:73e9b0367562 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:259` ": makeSubstreamAnalyticsInputSource(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/endpoint/substream-analytics-input-source.ts:98` "export function makeSubstreamAnalyticsInputSource(" — `subject:73e9b0367562 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/endpoint/substream-analytics-input-source.ts:38` "key: \"substream\"," / `analyticsservice/src/internal/functions/endpoint/substream-analytics-input-source.ts:39` "value: 7," — "Nothing described is missing: one event with the described key and value." — `subject:68c0df9f8fa8 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/endpoint/substream-analytics-input-source.test.ts:18` "assert.deepEqual(produced, [" — "substream-analytics-input-source.test.ts: updated, current; checks the exact events produced, their collection before completion and the lifecycle." — `subject:409abbd1fafe rule:0216d2d38799`
