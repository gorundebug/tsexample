# Review: MapToOrderState

| Field | Value |
|-------|-------|
| Task | `task-order.MapToOrderState.md` |
| Subject | `orderservice/src/internal/functions/order/map-to-order-state.ts` |
| Identity | `orderservice/typescript/order/MapToOrderState/operator` |

- [x] SA-MAKER-003 — ok — `orderservice/src/internal/functions/order/map-to-order-state.ts:37` "export class MapToOrderStateDependencies {}" / `orderservice/src/internal/functions/order/map-to-order-state.ts:40` "export function makeMapToOrderState(" / `orderservice/src/internal/functions/order/map-to-order-state.ts:47` "new MapToOrderState(" — `subject:7b5fedd4974f rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `orderservice/src/internal/app/makers.generated.ts:85` ": makeMapToOrderState(context, config, environment, undefined);" / `orderservice/src/internal/functions/order/map-to-order-state.ts:40` "export function makeMapToOrderState(" — `subject:7b5fedd4974f rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `orderservice/src/internal/functions/order/map-to-order-state.ts:29` "status: \"TIMED_OUT\"," / `orderservice/src/internal/functions/order/map-to-order-state.ts:31` "totalAmount: value.totalAmount," — "Nothing described is missing: the order ID, total and time are set and no item results are added." — `subject:60bf6e3d7d9f rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `orderservice/test/functions/order/map-to-order-state.test.ts:35` "assert.equal(state.totalAmount, 150);" — "map-to-order-state.test.ts: updated, current; checks the complete timeout result and its time." — `subject:6eac95825857 rule:0216d2d38799`
