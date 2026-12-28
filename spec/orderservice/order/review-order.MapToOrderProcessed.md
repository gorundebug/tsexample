# Review: MapToOrderProcessed

| Field | Value |
|-------|-------|
| Task | `task-order.MapToOrderProcessed.md` |
| Subject | `orderservice/src/internal/functions/order/map-to-order-processed.ts` |
| Identity | `orderservice/typescript/order/MapToOrderProcessed/operator` |

- [x] SA-MAKER-003 — ok — `orderservice/src/internal/functions/order/map-to-order-processed.ts:52` "export class MapToOrderProcessedDependencies {}" / `orderservice/src/internal/functions/order/map-to-order-processed.ts:55` "export function makeMapToOrderProcessed(" / `orderservice/src/internal/functions/order/map-to-order-processed.ts:62` "new MapToOrderProcessed(" — `subject:5bc00c4ef848 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `orderservice/src/internal/app/makers.generated.ts:73` ": makeMapToOrderProcessed(context, config, environment, undefined);" / `orderservice/src/internal/functions/order/map-to-order-processed.ts:55` "export function makeMapToOrderProcessed(" — `subject:5bc00c4ef848 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `orderservice/src/internal/functions/order/map-to-order-processed.ts:36` ".sort((a, b) => Buffer.compare" / `orderservice/src/internal/functions/order/map-to-order-processed.ts:47` "failureReason: value.status === \"CONFIRMED\" ? \"\" : value.status" — "Nothing described is missing: the event ID consists of the order ID, the kind and the sorted item IDs; status, time, counts and failure reason are filled." — `subject:a8a24b47a4ea rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `orderservice/test/functions/order/map-to-order-processed.test.ts:109` "assert.equal(event.eventId, \"7:order-17:timeout\");" — "map-to-order-processed.test.ts: updated, current; checks the event ID, replay, a timeout, counts and the failure reason." — `subject:b77287b15048 rule:0216d2d38799`
