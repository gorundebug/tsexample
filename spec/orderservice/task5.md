# Task 5/8: `MapToOrderProcessed`

> Rules: [`spec/rules.md`](../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `map` |
| File | `orderservice/src/internal/functions/order/map-to-order-processed.ts` |
| Test | `orderservice/test/functions/order/map-to-order-processed.test.ts` |
| Service | `Order Service` |


## Behaviour

Create an OrderProcessed event from the final order state.
Preserve the order ID, status, and processing time. Count all item results and reserved items; for unsuccessful orders use the final status as the failure reason.




## Stream types
- Input: `OrderState` — `orderservice/src/internal/types/order-state.ts`
- Output: `OrderProcessed` — `model_ts/src/types/order-processed.ts`

## Checklist

- [x] Read [`spec/rules.md`](../rules.md), especially the `TypeScript` section
- [x] Open `orderservice/src/internal/functions/order/map-to-order-processed.ts` and preserve its generated contract
- [x] Inspect input type `OrderState` in `orderservice/src/internal/types/order-state.ts`
- [x] Inspect output type `OrderProcessed` in `model_ts/src/types/order-processed.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `orderservice/test/functions/order/map-to-order-processed.test.ts`
- [x] Re-read this checklist
- [x] Append to `spec/progress.md`: `- [x] orderservice/task5.md — MapToOrderProcessed — TypeScript — done`