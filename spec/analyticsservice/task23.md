# Task 23/26: `MultiJoinAnalyticsEvents`

> Rules: [`spec/rules.md`](../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `multiJoin` |
| File | `analyticsservice/src/internal/functions/multijoinanalytics/multi-join-analytics-events.ts` |
| Test | `analyticsservice/test/functions/multijoinanalytics/multi-join-analytics-events.test.ts` |
| Service | `Analytics Service` |


## Behaviour

Combine matching order, payment, and shipment analytics events.




## Stream types
- Output: `AnalyticsResult` — `analyticsservice/src/internal/types/analytics-result.ts`

## Checklist

- [x] Read [`spec/rules.md`](../rules.md), especially the `TypeScript` section
- [x] Open `analyticsservice/src/internal/functions/multijoinanalytics/multi-join-analytics-events.ts` and preserve its generated contract
- [x] Inspect output type `AnalyticsResult` in `analyticsservice/src/internal/types/analytics-result.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `analyticsservice/test/functions/multijoinanalytics/multi-join-analytics-events.test.ts`
- [x] Re-read this checklist
- [x] Append to `spec/progress.md`: `- [x] analyticsservice/task23.md — MultiJoinAnalyticsEvents — TypeScript — done`