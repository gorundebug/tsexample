# Task 16/26: `SubstreamAnalyticsResultSink`

> Rules: [`spec/rules.md`](../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `custom-sink` |
| File | `analyticsservice/src/internal/functions/endpoint/substream-analytics-result-sink.ts` |
| Test | `analyticsservice/test/functions/endpoint/substream-analytics-result-sink.test.ts` |
| Service | `Analytics Service` |


## Behaviour

Validate the result returned by the service-local SubStream example.




## Stream types
- Input: `AnalyticsResult` — `analyticsservice/src/internal/types/analytics-result.ts`
- Output: `AnalyticsResult` — `analyticsservice/src/internal/types/analytics-result.ts`

## Checklist

- [x] Read [`spec/rules.md`](../rules.md), especially the `TypeScript` section
- [x] Open `analyticsservice/src/internal/functions/endpoint/substream-analytics-result-sink.ts` and preserve its generated contract
- [x] Inspect input type `AnalyticsResult` in `analyticsservice/src/internal/types/analytics-result.ts`
- [x] Inspect output type `AnalyticsResult` in `analyticsservice/src/internal/types/analytics-result.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `analyticsservice/test/functions/endpoint/substream-analytics-result-sink.test.ts`
- [x] Re-read this checklist
- [x] Append to `spec/progress.md`: `- [x] analyticsservice/task16.md — SubstreamAnalyticsResultSink — TypeScript — done`