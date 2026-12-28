# Review: BuildSubstreamAnalyticsResult

| Field | Value |
|-------|-------|
| Task | `task-substreamanalytics.BuildSubstreamAnalyticsResult.md` |
| Subject | `analyticsservice/src/internal/functions/substreamanalytics/build-substream-analytics-result.ts` |
| Identity | `analyticsservice/typescript/substreamanalytics/BuildSubstreamAnalyticsResult/operator` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/substreamanalytics/build-substream-analytics-result.ts:35` "export class BuildSubstreamAnalyticsResultDependencies {}" / `analyticsservice/src/internal/functions/substreamanalytics/build-substream-analytics-result.ts:37` "export function makeBuildSubstreamAnalyticsResult(" / `analyticsservice/src/internal/functions/substreamanalytics/build-substream-analytics-result.ts:46` "new BuildSubstreamAnalyticsResult(" — `subject:21205b09fc6d rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:415` ": makeBuildSubstreamAnalyticsResult(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/substreamanalytics/build-substream-analytics-result.ts:37` "export function makeBuildSubstreamAnalyticsResult(" — `subject:21205b09fc6d rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/substreamanalytics/build-substream-analytics-result.ts:27` "key: value.key," / `analyticsservice/src/internal/functions/substreamanalytics/build-substream-analytics-result.ts:28` "total: value.value * 2," — "Nothing described is missing: the key is kept and the total is doubled." — `subject:263db03976a0 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/substreamanalytics/build-substream-analytics-result.test.ts:20` "assert.deepEqual(collected, [{ key: \"substream\", total: 14, kind: \"substream\" }]);" — "build-substream-analytics-result.test.ts: updated, current; checks the key, the doubled total and that the input is not modified." — `subject:bb01c527f359 rule:0216d2d38799`
