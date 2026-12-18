# Task 2/3: `GetInventoryItemData`

> Rules: [`spec/rules.md`](../rules.md)

Paths and commands below are relative to the generated project root.

| Field | Value |
|-------|-------|
| Language | `TypeScript` |
| Kind | `process` |
| File | `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-data.ts` |
| Test | `inventoryservice/test/functions/inventory-item/get-inventory-item-data.test.ts` |
| Service | `Inventory Service` |


## Behaviour

Reserve the requested quantity without allowing concurrent orders to overdraw stock.
On success, return CONFIRMED with the requested quantity available. Otherwise return OUT_OF_STOCK with the current available quantity.
Preserve the order and item identity, requested quantity, and unit price.
The example starts with SKU-001: 100, SKU-002: 50, and SKU-003: 25.




## Stream types
- Input: `OrderItem` — `model_ts/src/types/order-item.ts`
- Output: `OrderItemResult` — `model_ts/src/types/order-item-result.ts`

## Checklist

- [x] Read [`spec/rules.md`](../rules.md), especially the `TypeScript` section
- [x] Open `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-data.ts` and preserve its generated contract
- [x] Inspect input type `OrderItem` in `model_ts/src/types/order-item.ts`
- [x] Inspect output type `OrderItemResult` in `model_ts/src/types/order-item-result.ts`
- [x] Implement the TypeScript function preserving its generated interface and maker contract
- [x] Preserve the supplied context and test the implementation
- [x] Run `make test`
- [x] Implement meaningful assertions in `inventoryservice/test/functions/inventory-item/get-inventory-item-data.test.ts`
- [x] Re-read this checklist
- [x] Append to `spec/progress.md`: `- [x] inventoryservice/task2.md — GetInventoryItemData — TypeScript — done`