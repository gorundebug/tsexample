# Review: OrderProcessedEndpointSink

| Field | Value |
|-------|-------|
| Task | `task-endpoint.OrderProcessedEndpointSink.md` |
| Subject | `orderservice/src/internal/functions/endpoint/order-processed-endpoint-sink.ts` |
| Identity | `orderservice/typescript/endpoint/OrderProcessedEndpointSink/sink` |

- [x] SA-MAKER-003 — ok — `orderservice/src/internal/functions/endpoint/order-processed-endpoint-sink.ts:64` "export class OrderProcessedEndpointSinkDependencies {}" / `orderservice/src/internal/functions/endpoint/order-processed-endpoint-sink.ts:67` "export function makeOrderProcessedEndpointSink(" / `orderservice/src/internal/functions/endpoint/order-processed-endpoint-sink.ts:74` "new OrderProcessedEndpointSink(" — `subject:d13b69b9ede1 rule:fa40bcf4242b`
- [x] SA-MAKER-005 — ok — `orderservice/src/internal/app/makers.generated.ts:133` ": makeOrderProcessedEndpointSink(context, config, environment, undefined);" / `orderservice/src/internal/functions/endpoint/order-processed-endpoint-sink.ts:67` "export function makeOrderProcessedEndpointSink(" — `subject:d13b69b9ede1 rule:dbc8eaff63e2`
- [x] SA-TASK-006 — ok — `orderservice/src/internal/functions/endpoint/order-processed-endpoint-sink.ts:41` "message.key = Buffer.from(value.orderId);" / `orderservice/src/internal/functions/endpoint/order-processed-endpoint-sink.ts:45` "event_id: value.eventId," — "Nothing described is missing: the complete event is sent with the order ID as the key. Statements about consumers belong to the source. Not mentioned: a failed delivery becomes the error result of the sink." — `subject:3acd1e9dc7af rule:c2d8f85e0cd8`
- [x] SA-TEST-001 — ok — `orderservice/test/functions/endpoint/order-processed-endpoint-sink.test.ts:83` "assert.equal(results[0]?.message, \"broker unavailable\");" — "order-processed-endpoint-sink.test.ts: unchanged and current; checks the key, the complete payload and that a delivery failure is returned." — `subject:745d935f66a9 rule:0216d2d38799`
