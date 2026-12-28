# Review: GetInventoryItemError

| Field | Value |
|-------|-------|
| Task | `task-inventory_item.GetInventoryItemError.md` |
| Subject | `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-error.ts` |
| Identity | `inventoryservice/typescript/inventoryItem/GetInventoryItemError/operator` |

- [x] SA-MAKER-003 — ok — `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-error.ts:44` "export class GetInventoryItemErrorDependencies {}" / `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-error.ts:46` "export function makeGetInventoryItemError(" / `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-error.ts:55` "new GetInventoryItemError(" — `subject:6d9da7cefd0d rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `inventoryservice/src/internal/app/makers.generated.ts:58` ": makeGetInventoryItemError(context, config, environment, undefined);" / `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-error.ts:46` "export function makeGetInventoryItemError(" — `subject:6d9da7cefd0d rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-error.ts:36` "status: \"OUT_OF_STOCK\"," / `inventoryservice/src/internal/functions/inventory-item/get-inventory-item-error.ts:38` "error: \"inventory is out of stock\"" — "Nothing described is missing: identity, quantities, price, status and message are filled. The description promised to preserve a failure message that the input does not have; it was corrected in the model." — `subject:c5faadf4cbad rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `inventoryservice/test/functions/inventory-item/get-inventory-item-error.test.ts:23` "assert.deepEqual(collected, [" — "get-inventory-item-error.test.ts: updated, current; checks identity, quantities, price, status and message." — `subject:7e858d9df3e4 rule:0216d2d38799`
