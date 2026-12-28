# Task: `ProcessOrderItemSink`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `grpc-sink` |
| File | `orderservice/src/internal/functions/endpoint/process-order-item-sink.ts` |
| Test | `orderservice/test/functions/endpoint/process-order-item-sink.test.ts` |
| Service | `Order Service` |


## Behaviour

Reserve inventory for one order item using its order ID, item ID, SKU, and quantity.
Return the available quantity, reservation outcome, and status. The caller combines this response with the original identity, requested quantity, and unit price.
If the inventory call fails, the caller returns a non-reserved PROCESSING_ERROR result with the failure message.



## External contract

| Field | Value |
|-------|-------|
| Format | `proto` |
| Request | `InventoryServiceApiProcessOrderItemMessages.ProcessOrderItemRequest` |
| Response | `InventoryServiceApiProcessOrderItemMessages.ProcessOrderItemResponse` |


## Stream types
- Input: `OrderItem` — `model_ts/src/types/order-item.ts`
- Output: `OrderItemResult` — `model_ts/src/types/order-item-result.ts`

## Checklist

- [x] Read `servicegen://authoring/endpoint-handlers` for the `grpc-sink` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `orderservice/src/internal/functions/endpoint/process-order-item-sink.ts` and preserve its generated contract
- [x] Inspect input type `OrderItem` in `model_ts/src/types/order-item.ts`
- [x] Inspect output type `OrderItemResult` in `model_ts/src/types/order-item-result.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Find the existing tests of this function and of the code you change; update those whose behaviour changed and delete those of removed behaviour
- [x] Implement meaningful assertions in `orderservice/test/functions/endpoint/process-order-item-sink.test.ts`; create another test file only when no existing one fits
- [x] If the function works with a database, broker, storage or another service, cover that with an integration test and run `make integration-test`
- [x] Verify the endpoint/result lifecycle, including completion and error paths
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task orderservice/typescript/endpoint/ProcessOrderItemSink/sink"` and record answers through the checker (task ledger `review-endpoint.ProcessOrderItemSink.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] orderservice/order/task-endpoint.ProcessOrderItemSink.md — ProcessOrderItemSink — TypeScript — done`