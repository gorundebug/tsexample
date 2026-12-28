# Task: `MultiJoinAnalyticsEvents`

> Rules: [`spec/rules.md`](../../rules.md)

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

- [x] Read `servicegen://semantics/operator-selection` for the `multiJoin` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `analyticsservice/src/internal/functions/multijoinanalytics/multi-join-analytics-events.ts` and preserve its generated contract
- [x] Inspect output type `AnalyticsResult` in `analyticsservice/src/internal/types/analytics-result.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Find the existing tests of this function and of the code you change; update those whose behaviour changed and delete those of removed behaviour
- [x] Implement meaningful assertions in `analyticsservice/test/functions/multijoinanalytics/multi-join-analytics-events.test.ts`; create another test file only when no existing one fits
- [x] If the function works with a database, broker, storage or another service, cover that with an integration test and run `make integration-test`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task analyticsservice/typescript/multijoinanalytics/MultiJoinAnalyticsEvents/operator"` and record answers through the checker (task ledger `review-multijoinanalytics.MultiJoinAnalyticsEvents.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] analyticsservice/multi_join_analytics/task-multijoinanalytics.MultiJoinAnalyticsEvents.md — MultiJoinAnalyticsEvents — TypeScript — done`