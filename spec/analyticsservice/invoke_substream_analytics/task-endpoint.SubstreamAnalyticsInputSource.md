# Task: `SubstreamAnalyticsInputSource`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `custom-source` |
| File | `analyticsservice/src/internal/functions/endpoint/substream-analytics-input-source.ts` |
| Test | `analyticsservice/test/functions/endpoint/substream-analytics-input-source.test.ts` |
| Service | `Analytics Service` |


## Behaviour

Produce one analytics event with key substream and value 7 for the service-local SubStream example.




## Stream types
- Emits into graph: `AnalyticsEvent` — `analyticsservice/src/internal/types/analytics-event.ts`
- Receives graph result: `AnalyticsEvent` — `analyticsservice/src/internal/types/analytics-event.ts`

## Checklist

- [x] Read `servicegen://authoring/endpoint-handlers` for the `custom-source` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `analyticsservice/src/internal/functions/endpoint/substream-analytics-input-source.ts` and preserve its generated contract
- [x] Inspect emitted message type `AnalyticsEvent` in `analyticsservice/src/internal/types/analytics-event.ts`
- [x] Inspect graph result type `AnalyticsEvent` in `analyticsservice/src/internal/types/analytics-event.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Find the existing tests of this function and of the code you change; update those whose behaviour changed and delete those of removed behaviour
- [x] Implement meaningful assertions in `analyticsservice/test/functions/endpoint/substream-analytics-input-source.test.ts`; create another test file only when no existing one fits
- [x] If the function works with a database, broker, storage or another service, cover that with an integration test and run `make integration-test`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task analyticsservice/typescript/endpoint/SubstreamAnalyticsInputSource/source"` and record answers through the checker (task ledger `review-endpoint.SubstreamAnalyticsInputSource.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] analyticsservice/invoke_substream_analytics/task-endpoint.SubstreamAnalyticsInputSource.md — SubstreamAnalyticsInputSource — TypeScript — done`