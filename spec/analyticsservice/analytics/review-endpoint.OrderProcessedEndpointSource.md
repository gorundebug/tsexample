# Review: OrderProcessedEndpointSource

| Field | Value |
|-------|-------|
| Task | `task-endpoint.OrderProcessedEndpointSource.md` |
| Subject | `analyticsservice/src/internal/functions/endpoint/order-processed-endpoint-source.ts` |
| Identity | `analyticsservice/typescript/endpoint/OrderProcessedEndpointSource/source` |

- [x] SA-MAKER-003 — ok — `analyticsservice/src/internal/functions/endpoint/order-processed-endpoint-source.ts:152` "export class OrderProcessedEndpointSourceDependencies {}" / `analyticsservice/src/internal/functions/endpoint/order-processed-endpoint-source.ts:155` "export function makeOrderProcessedEndpointSource(" / `analyticsservice/src/internal/functions/endpoint/order-processed-endpoint-source.ts:162` "new OrderProcessedEndpointSource(" — `subject:505bbc0d651c rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `analyticsservice/src/internal/app/makers.generated.ts:115` ": makeOrderProcessedEndpointSource(context, config, environment, undefined);" / `analyticsservice/src/internal/functions/endpoint/order-processed-endpoint-source.ts:155` "export function makeOrderProcessedEndpointSource(" — `subject:505bbc0d651c rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `analyticsservice/src/internal/functions/endpoint/order-processed-endpoint-source.ts:78` "if (value.eventId.length === 0)" / `analyticsservice/src/internal/functions/endpoint/order-processed-endpoint-source.ts:82` "message.markMessage();" — "Nothing described is missing: the event is decoded and its message is marked in the result callback. Statements about producers belong to the sink. Not mentioned: an event without an ID is rejected." — `subject:aaf0ef51f86e rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `analyticsservice/test/functions/endpoint/order-processed-endpoint-source.test.ts:62` "assert.deepEqual(control.marked, []);" — "order-processed-endpoint-source.test.ts: updated, current; checks decoding, marking only after the result, malformed events, a missing event ID and the error output." — `subject:3a5d2e792d2d rule:0216d2d38799`
