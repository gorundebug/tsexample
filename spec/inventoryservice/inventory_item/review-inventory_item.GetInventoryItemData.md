# Review: GetInventoryItemData

| Field | Value |
|-------|-------|
| Task | `task-inventory_item.GetInventoryItemData.md` |
| Subject | `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-data.ts` |
| Identity | `inventoryservice/typescript/inventoryItem/GetInventoryItemData/operator` |

- [x] SA-MAKER-003 — ok — `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-data.ts:73` "export class GetInventoryItemDataDependencies {}" / `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-data.ts:76` "export function makeGetInventoryItemData(" / `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-data.ts:83` "new GetInventoryItemData(" — `subject:207ab703cf38 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `inventoryservice/src/internal/app/makers.generated.ts:46` ": makeGetInventoryItemData(context, config, environment, undefined);" / `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-data.ts:76` "export function makeGetInventoryItemData(" — `subject:207ab703cf38 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-data.ts:54` "this.#stock.set(value.sku, available - value.quantity);" / `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-data.ts:38` "\"SKU-003\": 25" — "Nothing described is missing: the reservation is atomic, both outcomes carry the described quantity and the initial stock matches. A shortage leaves through the error output and GetInventoryItemError turns it into the final result." — `subject:c8ca2c64c6c0 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `inventoryservice/test/functions/inventory-item/get-inventory-item-data.test.ts:142` "assert.equal(results.length, 25);" — "get-inventory-item-data.test.ts: updated, current; checks both outcomes, the initial stock and that concurrent orders do not overdraw it." — `subject:09d0cca6db2d rule:0216d2d38799`
