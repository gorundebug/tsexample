# Task: `GetInventoryItemError`

> Rules: [`spec/rules.md`](../../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `map` |
| File | `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-error.ts` |
| Test | `inventoryservice/test/functions/inventory-item/get-inventory-item-error.test.ts` |
| Service | `Inventory Service` |


## Behaviour

When inventory processing fails, return an OUT_OF_STOCK result with the available quantity reported by the inventory check.
Preserve the order and item identity, requested quantity and unit price, and add the message that inventory is out of stock.




## Stream types
- Input: `InventoryFailure` — `inventoryservice/src/internal/types/inventory-failure.ts`
- Output: `OrderItemResult` — `model_ts/src/types/order-item-result.ts`

## Checklist

- [x] Read `servicegen://semantics/operator-selection` for the `map` task before implementation
- [x] Read [`spec/rules.md`](../../rules.md), especially the `TypeScript` section
- [x] Open `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-error.ts` and preserve its generated contract
- [x] Inspect input type `InventoryFailure` in `inventoryservice/src/internal/types/inventory-failure.ts`
- [x] Inspect output type `OrderItemResult` in `model_ts/src/types/order-item-result.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Find the existing tests of this function and of the code you change; update those whose behaviour changed and delete those of removed behaviour
- [x] Implement meaningful assertions in `inventoryservice/test/functions/inventory-item/get-inventory-item-error.test.ts`; create another test file only when no existing one fits
- [x] If the function works with a database, broker, storage or another service, cover that with an integration test and run `make integration-test`
- [x] Re-read this checklist
- [x] Answer the current review units via `make architecture-check ARCHITECTURE_CHECK_ARGS="--review-queue --task inventoryservice/typescript/inventoryItem/GetInventoryItemError/operator"` and record answers through the checker (task ledger `review-inventory_item.GetInventoryItemError.md`, model ledgers per subject)
- [x] Append to `spec/progress.md`: `- [x] inventoryservice/inventory_item/task-inventory_item.GetInventoryItemError.md — GetInventoryItemError — TypeScript — done`