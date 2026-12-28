# Task: `MapOrderItemResultToOrderState`

> Rules: [`spec/rules.md`](../../rules.md)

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

- [x] Read `servicegen://semantics/operator-selection` for the `map` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `orderservice/src/internal/functions/order/map-order-item-result-to-order-state.ts` and preserve its generated contract
- [x] Inspect input type `OrderItemResult` in `model_ts/src/types/order-item-result.ts`
- [x] Inspect output type `OrderState` in `orderservice/src/internal/types/order-state.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Find the existing tests of this function and of the code you change; update those whose behaviour changed and delete those of removed behaviour
- [x] Implement meaningful assertions in `orderservice/test/functions/order/map-order-item-result-to-order-state.test.ts`; create another test file only when no existing one fits
- [x] If the function works with a database, broker, storage or another service, cover that with an integration test and run `make integration-test`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task orderservice/typescript/order/MapOrderItemResultToOrderState/operator"` and record answers through the checker (task ledger `review-order.MapOrderItemResultToOrderState.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] orderservice/order/task-order.MapOrderItemResultToOrderState.md — MapOrderItemResultToOrderState — TypeScript — done`