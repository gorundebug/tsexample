# Review: MapOrderItemResultToOrderState

| Field | Value |
|-------|-------|
| Task | `task-order.MapOrderItemResultToOrderState.md` |
| Subject | `orderservice/src/internal/functions/order/map-order-item-result-to-order-state.ts` |
| Identity | `orderservice/typescript/order/MapOrderItemResultToOrderState/operator` |

- [x] SA-MAKER-003 — ok — `orderservice/src/internal/functions/order/map-order-item-result-to-order-state.ts:37` "export class MapOrderItemResultToOrderStateDependencies {}" / `orderservice/src/internal/functions/order/map-order-item-result-to-order-state.ts:40` "export function makeMapOrderItemResultToOrderState(" / `orderservice/src/internal/functions/order/map-order-item-result-to-order-state.ts:47` "new MapOrderItemResultToOrderState(" — `subject:4b00b42506e3 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `orderservice/src/internal/app/makers.generated.ts:61` ": makeMapOrderItemResultToOrderState(context, config, environment, undefined);" / `orderservice/src/internal/functions/order/map-order-item-result-to-order-state.ts:40` "export function makeMapOrderItemResultToOrderState(" — `subject:4b00b42506e3 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `orderservice/src/internal/functions/order/map-order-item-result-to-order-state.ts:29` "status: value.reserved ? \"CONFIRMED\" : \"PARTIALLY_CONFIRMED\"," / `orderservice/src/internal/functions/order/map-order-item-result-to-order-state.ts:30` "confirmedItems: [value]," — "Nothing described is missing: one result, its order ID, the status by reservation and the time are set." — `subject:85373f481708 rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `orderservice/test/functions/order/map-order-item-result-to-order-state.test.ts:62` "assert.equal(rejected.status, \"PARTIALLY_CONFIRMED\");" — "map-order-item-result-to-order-state.test.ts: updated, current; checks both statuses, the item result and the time." — `subject:9e199e724ad3 rule:0216d2d38799`
