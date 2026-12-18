# Task 22/26: `KeyShipmentsForMultiJoin`

> Rules: [`spec/rules.md`](../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `keyBy` |
| File | `analyticsservice/src/internal/functions/multijoinanalytics/key-shipments-for-multi-join.ts` |
| Test | `analyticsservice/test/functions/multijoinanalytics/key-shipments-for-multi-join.test.ts` |
| Service | `Analytics Service` |


## Behaviour

Key the shipment analytics event for the multi-way join.




## Stream types
- Input: `AnalyticsEvent` — `analyticsservice/src/internal/types/analytics-event.ts`
- Output: `AnalyticsEvent` — `analyticsservice/src/internal/types/analytics-event.ts`

## Checklist

- [x] Read [`spec/rules.md`](../rules.md), especially the `TypeScript` section
- [x] Open `analyticsservice/src/internal/functions/multijoinanalytics/key-shipments-for-multi-join.ts` and preserve its generated contract
- [x] Inspect input type `AnalyticsEvent` in `analyticsservice/src/internal/types/analytics-event.ts`
- [x] Inspect output type `AnalyticsEvent` in `analyticsservice/src/internal/types/analytics-event.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `analyticsservice/test/functions/multijoinanalytics/key-shipments-for-multi-join.test.ts`
- [x] Re-read this checklist
- [x] Append to `spec/progress.md`: `- [x] analyticsservice/task22.md — KeyShipmentsForMultiJoin — TypeScript — done`