# Task: `ProcessOrderItems`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `flatMap` |
| File | `orderservice/src/internal/functions/order/process-order-items.ts` |
| Test | `orderservice/test/functions/order/process-order-items.test.ts` |
| Service | `Order Service` |


## Behaviour

Emit every order item independently for inventory processing.
Preserve each item's data and assign the parent order ID.




## Stream types
- Input: `Order` — `orderservice/src/internal/types/order.ts`
- Output: `OrderItem` — `model_ts/src/types/order-item.ts`

## Checklist

- [x] Read `servicegen://semantics/operator-selection` for the `flatMap` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `orderservice/src/internal/functions/order/process-order-items.ts` and preserve its generated contract
- [x] Inspect input type `Order` in `orderservice/src/internal/types/order.ts`
- [x] Inspect output type `OrderItem` in `model_ts/src/types/order-item.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `orderservice/test/functions/order/process-order-items.test.ts`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task orderservice/typescript/order/ProcessOrderItems/operator"` and record answers through the checker (task ledger `review-order.ProcessOrderItems.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] orderservice/order/task-order.ProcessOrderItems.md — ProcessOrderItems — TypeScript — done`