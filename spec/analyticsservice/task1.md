# Task 1/26: `CountOrderProcessed`

> Rules: [`spec/rules.md`](../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `process` |
| File | `analyticsservice/src/internal/functions/analytics/count-order-processed.ts` |
| Test | `analyticsservice/test/functions/analytics/count-order-processed.test.ts` |
| Service | `Analytics Service` |


## Behaviour

Count successful and unsuccessful orders independently, then return the event unchanged.




## Stream types
- Input: `OrderProcessed` — `model_ts/src/types/order-processed.ts`
- Output: `OrderProcessed` — `model_ts/src/types/order-processed.ts`

## Checklist

- [x] Read [`spec/rules.md`](../rules.md), especially the `TypeScript` section
- [x] Open `analyticsservice/src/internal/functions/analytics/count-order-processed.ts` and preserve its generated contract
- [x] Inspect input type `OrderProcessed` in `model_ts/src/types/order-processed.ts`
- [x] Inspect output type `OrderProcessed` in `model_ts/src/types/order-processed.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `analyticsservice/test/functions/analytics/count-order-processed.test.ts`
- [x] Re-read this checklist
- [x] Append to `spec/progress.md`: `- [x] analyticsservice/task1.md — CountOrderProcessed — TypeScript — done`