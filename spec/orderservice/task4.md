# Task 4/8: `MapOrderItemResultToOrderState`

> Rules: [`spec/rules.md`](../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `map` |
| File | `orderservice/src/internal/functions/order/map-order-item-result-to-order-state.ts` |
| Test | `orderservice/test/functions/order/map-order-item-result-to-order-state.test.ts` |
| Service | `Order Service` |


## Behaviour

Produce an order result containing one inventory result and preserving its order ID.
Mark it CONFIRMED when the item was reserved; otherwise mark it PARTIALLY_CONFIRMED.
Record the time when this result is produced.




## Stream types
- Input: `OrderItemResult` — `model_ts/src/types/order-item-result.ts`
- Output: `OrderState` — `orderservice/src/internal/types/order-state.ts`

## Checklist

- [x] Read [`spec/rules.md`](../rules.md), especially the `TypeScript` section
- [x] Open `orderservice/src/internal/functions/order/map-order-item-result-to-order-state.ts` and preserve its generated contract
- [x] Inspect input type `OrderItemResult` in `model_ts/src/types/order-item-result.ts`
- [x] Inspect output type `OrderState` in `orderservice/src/internal/types/order-state.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `orderservice/test/functions/order/map-order-item-result-to-order-state.test.ts`
- [x] Re-read this checklist
- [x] Append to `spec/progress.md`: `- [x] orderservice/task4.md — MapOrderItemResultToOrderState — TypeScript — done`